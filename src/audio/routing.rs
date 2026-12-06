//! CoreAudio input-client inspection and microphone passthrough routing.
//!
//! When "Mix in my microphone" is enabled, Soundpad mixes the user's physical
//! microphone into the virtual mic output so chat apps receive both voice and
//! soundboard clips. Opening the physical microphone unconditionally causes
//! two problems when the user talks in Discord/Zoom via their regular
//! microphone:
//!
//! 1. Soundpad captures the physical microphone 24/7 even though no app is
//!    recording from the virtual mic (changing hardware buffer size, holding
//!    the mic active, and pumping a delayed copy of the user's voice into
//!    BlackHole / Soundpad Virtual Mic).
//! 2. If an app records from *both* the virtual mic and the physical mic
//!    (directly, via a macOS Aggregate / VoiceProcessingIO device, or across
//!    helper processes of the same app), mixing the physical mic into the
//!    virtual mic duplicates the user's voice for listeners.
//!
//! This module inspects active CoreAudio input clients (excluding Soundpad's
//! own PID), expands Aggregate devices to their input sub-devices, and decides
//! whether live microphone passthrough should be active.

use crate::audio::engine::{self, DeviceInfo};
use crate::virtual_mic;

/// A process currently recording from one or more CoreAudio input devices.
#[derive(Clone, Debug, PartialEq, Eq)]
pub struct InputClient {
    pub pid: i32,
    pub bundle_id: Option<String>,
    /// CoreAudio device UIDs this process is recording from (with aggregate
    /// devices expanded to their active input sub-devices).
    pub input_device_uids: Vec<String>,
}

/// Whether Soundpad should currently capture the physical microphone and mix
/// it into the virtual mic output.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum PassthroughDecision {
    /// At least one other app is recording from the virtual mic, and none of
    /// those apps is also recording directly from the physical mic.
    Active,
    /// No other app is currently recording from the virtual mic.
    NoListener,
    /// An app recording from the virtual mic (or another process in the same
    /// bundle family, or an aggregate device it uses) is also recording from
    /// the physical mic — passing the mic through would duplicate the voice.
    DuplicateRisk,
    /// The chosen input is virtual or identical to the virtual mic output,
    /// which would create a feedback loop.
    BlockedFeedback,
    /// The selected virtual-mic output has no recording side (e.g. speakers).
    NoRecordingSide,
}

/// Strip cpal's `"coreaudio:"` prefix to get the raw CoreAudio device UID.
pub fn device_uid_from_id(id: &str) -> &str {
    id.strip_prefix("coreaudio:").unwrap_or(id)
}

/// Normalize helper/renderer sub-bundles (e.g. `com.hnc.Discord.helper.Audio`
/// → `com.hnc.discord`) so processes of the same app can be recognized.
fn canonical_bundle_root(bundle_id: &str) -> String {
    let lower = bundle_id.trim().to_ascii_lowercase();
    if let Some(pos) = lower.find(".helper") {
        let rest = &lower[pos + ".helper".len()..];
        if rest.is_empty() || rest.starts_with('.') || rest.starts_with('-') || rest.starts_with(' ') {
            return lower[..pos].to_string();
        }
    }
    lower
}

fn is_dot_prefix(prefix: &str, full: &str) -> bool {
    prefix.contains('.') && full.starts_with(prefix) && full.as_bytes().get(prefix.len()) == Some(&b'.')
}

/// True when two bundle IDs belong to the same application (including Electron
/// / Chromium `.helper` and sub-bundle processes).
pub fn bundle_family_matches(a: Option<&str>, b: Option<&str>) -> bool {
    let (Some(a), Some(b)) = (a, b) else { return false };
    let ra = canonical_bundle_root(a);
    let rb = canonical_bundle_root(b);
    if ra.is_empty() || rb.is_empty() {
        return false;
    }
    ra == rb || is_dot_prefix(&ra, &rb) || is_dot_prefix(&rb, &ra)
}

/// Find the CoreAudio UID of the recording side corresponding to `output`.
///
/// - For `Soundpad Virtual Mic Feed` (play-only), returns the UID of
///   `Soundpad Virtual Mic` (record-only).
/// - For two-way loopbacks (e.g. `BlackHole 2ch` or older two-way drivers),
///   returns the device's own UID if it has an input side.
/// - For play-only physical outputs (e.g. Speakers), returns `None`.
pub fn recording_side_uid(output: &DeviceInfo, inputs: &[DeviceInfo]) -> Option<String> {
    let out_uid = device_uid_from_id(&output.id);
    if output.name == virtual_mic::FEED_NAME {
        if let Some(dev) = inputs.iter().find(|d| d.name == virtual_mic::DEVICE_NAME) {
            return Some(device_uid_from_id(&dev.id).to_string());
        }
        // Fallback when `inputs` hasn't been refreshed yet: our Feed UID is
        // `<prefix>_2_UID` and its paired recording device is `<prefix>_UID`.
        if let Some(prefix) = out_uid.strip_suffix("_2_UID") {
            return Some(format!("{prefix}_UID"));
        }
        return None;
    }
    if inputs.iter().any(|d| device_uid_from_id(&d.id) == out_uid) {
        return Some(out_uid.to_string());
    }
    if device_has_input_streams(out_uid) {
        return Some(out_uid.to_string());
    }
    None
}

/// Decide whether live microphone passthrough should run given the virtual mic's
/// recording-side UID, the resolved physical mic UID, and the active input
/// clients (other than Soundpad itself).
pub fn should_passthrough_mic(
    virtual_mic_uid: &str,
    physical_mic_uid: &str,
    clients: &[InputClient],
) -> PassthroughDecision {
    if virtual_mic_uid.is_empty() || physical_mic_uid.is_empty() {
        return PassthroughDecision::NoRecordingSide;
    }
    if virtual_mic_uid == physical_mic_uid {
        return PassthroughDecision::BlockedFeedback;
    }

    let listeners: Vec<&InputClient> =
        clients.iter().filter(|c| c.input_device_uids.iter().any(|u| u == virtual_mic_uid)).collect();
    if listeners.is_empty() {
        return PassthroughDecision::NoListener;
    }

    for listener in &listeners {
        // Same process recording both the virtual mic and the physical mic
        // (e.g. via an Aggregate / VoiceProcessingIO device or two streams).
        if listener.input_device_uids.iter().any(|u| u == physical_mic_uid) {
            return PassthroughDecision::DuplicateRisk;
        }
        // Another process of the same app recording directly from the physical mic.
        let sibling_uses_physical = clients.iter().any(|other| {
            other.input_device_uids.iter().any(|u| u == physical_mic_uid)
                && (other.pid == listener.pid
                    || bundle_family_matches(listener.bundle_id.as_deref(), other.bundle_id.as_deref()))
        });
        if sibling_uses_physical {
            return PassthroughDecision::DuplicateRisk;
        }
    }

    PassthroughDecision::Active
}

/// Full pure routing evaluation used by `Core::sync_mic_passthrough`.
///
/// Returns `(decision, Some(resolved_input_device_id))` when passthrough should
/// be active, or `(decision, None)` when the physical microphone should stay
/// closed.
pub fn evaluate_passthrough(
    mic_out: Option<&DeviceInfo>,
    input_setting: Option<&str>,
    default_input_id: Option<&str>,
    inputs: &[DeviceInfo],
    clients: Result<&[InputClient], ()>,
    running_somewhere_fallback: Option<bool>,
) -> (PassthroughDecision, Option<String>) {
    let (Some(mic_out), Some(setting)) = (mic_out, input_setting) else {
        return (PassthroughDecision::NoListener, None);
    };

    let Some(rec_uid) = recording_side_uid(mic_out, inputs) else {
        return (PassthroughDecision::NoRecordingSide, None);
    };

    let resolved_id = if setting.is_empty() {
        engine::pick_default_input(default_input_id, inputs)
    } else {
        Some(setting.to_string())
    };
    let Some(phys_id) = resolved_id else {
        return (PassthroughDecision::NoListener, None);
    };

    let phys_uid = device_uid_from_id(&phys_id);
    let out_uid = device_uid_from_id(&mic_out.id);
    let phys_info = inputs.iter().find(|d| d.id == phys_id);
    if phys_uid == rec_uid
        || phys_uid == out_uid
        || phys_info.is_some_and(|d| d.looks_virtual())
        || device_is_virtual_transport(phys_uid)
    {
        return (PassthroughDecision::BlockedFeedback, None);
    }

    let decision = match clients {
        Ok(list) => should_passthrough_mic(&rec_uid, phys_uid, list),
        Err(()) => match running_somewhere_fallback {
            Some(false) => PassthroughDecision::NoListener,
            Some(true) | None => PassthroughDecision::Active,
        },
    };

    if decision == PassthroughDecision::Active { (decision, Some(phys_id)) } else { (decision, None) }
}

/// True if the CoreAudio device with `uid` uses a virtual or aggregate
/// transport type (`'virt'` / `'grup'`).
#[cfg(target_os = "macos")]
pub fn device_is_virtual_transport(uid: &str) -> bool {
    macos::device_id_for_uid(uid).is_some_and(macos::is_virtual_or_aggregate)
}

#[cfg(not(target_os = "macos"))]
pub fn device_is_virtual_transport(_uid: &str) -> bool {
    false
}

/// True if the CoreAudio device with `uid` exposes at least one input stream.
#[cfg(target_os = "macos")]
pub fn device_has_input_streams(uid: &str) -> bool {
    macos::device_id_for_uid(uid).is_some_and(macos::has_input_streams)
}

#[cfg(not(target_os = "macos"))]
pub fn device_has_input_streams(_uid: &str) -> bool {
    false
}

/// Fallback check: whether any process is running I/O on the CoreAudio device
/// identified by `uid`.
#[cfg(target_os = "macos")]
pub fn device_is_running_somewhere(uid: &str) -> Option<bool> {
    macos::device_id_for_uid(uid).and_then(macos::is_running_somewhere)
}

#[cfg(not(target_os = "macos"))]
pub fn device_is_running_somewhere(_uid: &str) -> Option<bool> {
    None
}

/// Query CoreAudio for all *other* processes currently recording audio, with
/// aggregate devices expanded to their active input sub-devices.
#[cfg(target_os = "macos")]
pub fn active_input_clients() -> Result<Vec<InputClient>, String> {
    macos::active_input_clients()
}

#[cfg(not(target_os = "macos"))]
pub fn active_input_clients() -> Result<Vec<InputClient>, String> {
    Err("process audio inspection is only supported on macOS".into())
}

#[cfg(target_os = "macos")]
mod macos {
    use std::ffi::{CStr, c_char, c_void};
    use std::mem::size_of;
    use std::ptr;

    use super::InputClient;

    type AudioObjectID = u32;
    type AudioObjectPropertySelector = u32;
    type AudioObjectPropertyScope = u32;
    type AudioObjectPropertyElement = u32;
    type OSStatus = i32;
    type CFTypeRef = *const c_void;
    type CFStringRef = *const c_void;
    type CFIndex = isize;
    type CFStringEncoding = u32;

    const K_AUDIO_OBJECT_UNKNOWN: AudioObjectID = 0;
    const K_AUDIO_OBJECT_SYSTEM_OBJECT: AudioObjectID = 1;
    const K_AUDIO_OBJECT_PROPERTY_SCOPE_GLOBAL: AudioObjectPropertyScope = u32::from_be_bytes(*b"glob");
    const K_AUDIO_OBJECT_PROPERTY_SCOPE_INPUT: AudioObjectPropertyScope = u32::from_be_bytes(*b"inpt");
    const K_AUDIO_OBJECT_PROPERTY_ELEMENT_MAIN: AudioObjectPropertyElement = 0;

    const K_AUDIO_HARDWARE_PROPERTY_TRANSLATE_UID_TO_DEVICE: AudioObjectPropertySelector = u32::from_be_bytes(*b"uidd");
    const K_AUDIO_HARDWARE_PROPERTY_PROCESS_OBJECT_LIST: AudioObjectPropertySelector = u32::from_be_bytes(*b"prs#");
    const K_AUDIO_PROCESS_PROPERTY_PID: AudioObjectPropertySelector = u32::from_be_bytes(*b"ppid");
    const K_AUDIO_PROCESS_PROPERTY_BUNDLE_ID: AudioObjectPropertySelector = u32::from_be_bytes(*b"pbid");
    const K_AUDIO_PROCESS_PROPERTY_DEVICES: AudioObjectPropertySelector = u32::from_be_bytes(*b"pdv#");
    const K_AUDIO_PROCESS_PROPERTY_IS_RUNNING_INPUT: AudioObjectPropertySelector = u32::from_be_bytes(*b"piri");

    const K_AUDIO_DEVICE_PROPERTY_DEVICE_UID: AudioObjectPropertySelector = u32::from_be_bytes(*b"uid ");
    const K_AUDIO_DEVICE_PROPERTY_TRANSPORT_TYPE: AudioObjectPropertySelector = u32::from_be_bytes(*b"tran");
    const K_AUDIO_DEVICE_PROPERTY_STREAMS: AudioObjectPropertySelector = u32::from_be_bytes(*b"stm#");
    const K_AUDIO_DEVICE_PROPERTY_DEVICE_IS_RUNNING_SOMEWHERE: AudioObjectPropertySelector =
        u32::from_be_bytes(*b"gone");
    const K_AUDIO_AGGREGATE_DEVICE_PROPERTY_ACTIVE_SUB_DEVICE_LIST: AudioObjectPropertySelector =
        u32::from_be_bytes(*b"agrp");

    const K_AUDIO_DEVICE_TRANSPORT_TYPE_AGGREGATE: u32 = u32::from_be_bytes(*b"grup");
    const K_AUDIO_DEVICE_TRANSPORT_TYPE_VIRTUAL: u32 = u32::from_be_bytes(*b"virt");

    const K_CF_STRING_ENCODING_UTF8: CFStringEncoding = 0x0800_0100;

    #[repr(C)]
    struct AudioObjectPropertyAddress {
        selector: AudioObjectPropertySelector,
        scope: AudioObjectPropertyScope,
        element: AudioObjectPropertyElement,
    }

    #[link(name = "CoreAudio", kind = "framework")]
    unsafe extern "C" {
        fn AudioObjectGetPropertyDataSize(
            object_id: AudioObjectID,
            address: *const AudioObjectPropertyAddress,
            qualifier_data_size: u32,
            qualifier_data: *const c_void,
            out_data_size: *mut u32,
        ) -> OSStatus;

        fn AudioObjectGetPropertyData(
            object_id: AudioObjectID,
            address: *const AudioObjectPropertyAddress,
            qualifier_data_size: u32,
            qualifier_data: *const c_void,
            io_data_size: *mut u32,
            out_data: *mut c_void,
        ) -> OSStatus;
    }

    #[link(name = "CoreFoundation", kind = "framework")]
    unsafe extern "C" {
        fn CFRelease(cf: CFTypeRef);
        fn CFStringCreateWithBytes(
            alloc: *const c_void,
            bytes: *const u8,
            num_bytes: CFIndex,
            encoding: CFStringEncoding,
            is_external_representation: u8,
        ) -> CFStringRef;
        fn CFStringGetLength(the_string: CFStringRef) -> CFIndex;
        fn CFStringGetMaximumSizeForEncoding(length: CFIndex, encoding: CFStringEncoding) -> CFIndex;
        fn CFStringGetCString(
            the_string: CFStringRef,
            buffer: *mut c_char,
            buffer_size: CFIndex,
            encoding: CFStringEncoding,
        ) -> u8;
    }

    fn addr(selector: AudioObjectPropertySelector, scope: AudioObjectPropertyScope) -> AudioObjectPropertyAddress {
        AudioObjectPropertyAddress { selector, scope, element: K_AUDIO_OBJECT_PROPERTY_ELEMENT_MAIN }
    }

    fn cf_string_to_rust(cf: CFStringRef) -> Option<String> {
        if cf.is_null() {
            return None;
        }
        unsafe {
            let len = CFStringGetLength(cf);
            let max = CFStringGetMaximumSizeForEncoding(len, K_CF_STRING_ENCODING_UTF8) + 1;
            if max <= 0 {
                return None;
            }
            let mut buf = vec![0u8; max as usize];
            let ok = CFStringGetCString(cf, buf.as_mut_ptr().cast::<c_char>(), max, K_CF_STRING_ENCODING_UTF8);
            if ok == 0 {
                return None;
            }
            let s = CStr::from_ptr(buf.as_ptr().cast::<c_char>()).to_string_lossy().into_owned();
            Some(s)
        }
    }

    fn get_u32(
        obj: AudioObjectID,
        selector: AudioObjectPropertySelector,
        scope: AudioObjectPropertyScope,
    ) -> Option<u32> {
        let a = addr(selector, scope);
        let mut val: u32 = 0;
        let mut size = size_of::<u32>() as u32;
        let status =
            unsafe { AudioObjectGetPropertyData(obj, &a, 0, ptr::null(), &mut size, (&mut val as *mut u32).cast()) };
        (status == 0).then_some(val)
    }

    fn get_i32(
        obj: AudioObjectID,
        selector: AudioObjectPropertySelector,
        scope: AudioObjectPropertyScope,
    ) -> Option<i32> {
        let a = addr(selector, scope);
        let mut val: i32 = 0;
        let mut size = size_of::<i32>() as u32;
        let status =
            unsafe { AudioObjectGetPropertyData(obj, &a, 0, ptr::null(), &mut size, (&mut val as *mut i32).cast()) };
        (status == 0).then_some(val)
    }

    fn get_cf_string(
        obj: AudioObjectID,
        selector: AudioObjectPropertySelector,
        scope: AudioObjectPropertyScope,
    ) -> Option<String> {
        let a = addr(selector, scope);
        let mut cf: CFStringRef = ptr::null();
        let mut size = size_of::<CFStringRef>() as u32;
        let status = unsafe {
            AudioObjectGetPropertyData(obj, &a, 0, ptr::null(), &mut size, (&mut cf as *mut CFStringRef).cast())
        };
        if status != 0 || cf.is_null() {
            return None;
        }
        let s = cf_string_to_rust(cf);
        unsafe { CFRelease(cf) };
        s
    }

    fn get_object_list(
        obj: AudioObjectID,
        selector: AudioObjectPropertySelector,
        scope: AudioObjectPropertyScope,
    ) -> Result<Vec<AudioObjectID>, OSStatus> {
        let a = addr(selector, scope);
        let mut size: u32 = 0;
        let status = unsafe { AudioObjectGetPropertyDataSize(obj, &a, 0, ptr::null(), &mut size) };
        if status != 0 {
            return Err(status);
        }
        let count = size as usize / size_of::<AudioObjectID>();
        if count == 0 {
            return Ok(Vec::new());
        }
        let mut list = vec![0 as AudioObjectID; count];
        let mut actual_size = size;
        let status =
            unsafe { AudioObjectGetPropertyData(obj, &a, 0, ptr::null(), &mut actual_size, list.as_mut_ptr().cast()) };
        if status != 0 {
            return Err(status);
        }
        list.truncate(actual_size as usize / size_of::<AudioObjectID>());
        Ok(list)
    }

    pub fn device_id_for_uid(uid: &str) -> Option<AudioObjectID> {
        if uid.is_empty() {
            return None;
        }
        let cf = unsafe {
            CFStringCreateWithBytes(ptr::null(), uid.as_ptr(), uid.len() as CFIndex, K_CF_STRING_ENCODING_UTF8, 0)
        };
        if cf.is_null() {
            return None;
        }
        let a = addr(K_AUDIO_HARDWARE_PROPERTY_TRANSLATE_UID_TO_DEVICE, K_AUDIO_OBJECT_PROPERTY_SCOPE_GLOBAL);
        let mut dev_id: AudioObjectID = K_AUDIO_OBJECT_UNKNOWN;
        let mut out_size = size_of::<AudioObjectID>() as u32;
        let status = unsafe {
            AudioObjectGetPropertyData(
                K_AUDIO_OBJECT_SYSTEM_OBJECT,
                &a,
                size_of::<CFStringRef>() as u32,
                (&cf as *const CFStringRef).cast(),
                &mut out_size,
                (&mut dev_id as *mut AudioObjectID).cast(),
            )
        };
        unsafe { CFRelease(cf) };
        (status == 0 && dev_id != K_AUDIO_OBJECT_UNKNOWN).then_some(dev_id)
    }

    pub fn transport_type(dev: AudioObjectID) -> Option<u32> {
        get_u32(dev, K_AUDIO_DEVICE_PROPERTY_TRANSPORT_TYPE, K_AUDIO_OBJECT_PROPERTY_SCOPE_GLOBAL)
    }

    pub fn is_virtual_or_aggregate(dev: AudioObjectID) -> bool {
        matches!(
            transport_type(dev),
            Some(K_AUDIO_DEVICE_TRANSPORT_TYPE_VIRTUAL | K_AUDIO_DEVICE_TRANSPORT_TYPE_AGGREGATE)
        )
    }

    pub fn has_input_streams(dev: AudioObjectID) -> bool {
        let a = addr(K_AUDIO_DEVICE_PROPERTY_STREAMS, K_AUDIO_OBJECT_PROPERTY_SCOPE_INPUT);
        let mut size: u32 = 0;
        let status = unsafe { AudioObjectGetPropertyDataSize(dev, &a, 0, ptr::null(), &mut size) };
        status == 0 && size > 0
    }

    pub fn is_running_somewhere(dev: AudioObjectID) -> Option<bool> {
        get_u32(dev, K_AUDIO_DEVICE_PROPERTY_DEVICE_IS_RUNNING_SOMEWHERE, K_AUDIO_OBJECT_PROPERTY_SCOPE_GLOBAL)
            .map(|v| v != 0)
    }

    fn device_uid(dev: AudioObjectID) -> Option<String> {
        get_cf_string(dev, K_AUDIO_DEVICE_PROPERTY_DEVICE_UID, K_AUDIO_OBJECT_PROPERTY_SCOPE_GLOBAL)
    }

    /// Collect the device UID and — if it is an aggregate device — the UIDs of
    /// its active input sub-devices (one level deep, bounded to avoid cycles).
    fn expand_input_device_uids(dev: AudioObjectID, out: &mut Vec<String>, depth: u8) {
        if let Some(uid) = device_uid(dev)
            && !out.contains(&uid)
        {
            out.push(uid);
        }
        if depth == 0 || transport_type(dev) != Some(K_AUDIO_DEVICE_TRANSPORT_TYPE_AGGREGATE) {
            return;
        }
        if let Ok(subs) = get_object_list(
            dev,
            K_AUDIO_AGGREGATE_DEVICE_PROPERTY_ACTIVE_SUB_DEVICE_LIST,
            K_AUDIO_OBJECT_PROPERTY_SCOPE_GLOBAL,
        ) {
            for sub in subs {
                if has_input_streams(sub) {
                    expand_input_device_uids(sub, out, depth - 1);
                }
            }
        }
    }

    pub fn active_input_clients() -> Result<Vec<InputClient>, String> {
        let self_pid = std::process::id() as i32;
        let procs = get_object_list(
            K_AUDIO_OBJECT_SYSTEM_OBJECT,
            K_AUDIO_HARDWARE_PROPERTY_PROCESS_OBJECT_LIST,
            K_AUDIO_OBJECT_PROPERTY_SCOPE_GLOBAL,
        )
        .map_err(|s| format!("CoreAudio process list error ({s})"))?;

        let mut clients = Vec::new();
        for proc_obj in procs {
            let Some(pid) = get_i32(proc_obj, K_AUDIO_PROCESS_PROPERTY_PID, K_AUDIO_OBJECT_PROPERTY_SCOPE_GLOBAL)
            else {
                continue;
            };
            if pid == self_pid {
                continue;
            }
            let running_input =
                get_u32(proc_obj, K_AUDIO_PROCESS_PROPERTY_IS_RUNNING_INPUT, K_AUDIO_OBJECT_PROPERTY_SCOPE_GLOBAL)
                    .unwrap_or(0);
            if running_input == 0 {
                continue;
            }
            let Ok(devs) =
                get_object_list(proc_obj, K_AUDIO_PROCESS_PROPERTY_DEVICES, K_AUDIO_OBJECT_PROPERTY_SCOPE_INPUT)
            else {
                continue;
            };
            if devs.is_empty() {
                continue;
            }
            let mut uids = Vec::new();
            for dev in devs {
                expand_input_device_uids(dev, &mut uids, 2);
            }
            if uids.is_empty() {
                continue;
            }
            let bundle_id =
                get_cf_string(proc_obj, K_AUDIO_PROCESS_PROPERTY_BUNDLE_ID, K_AUDIO_OBJECT_PROPERTY_SCOPE_GLOBAL)
                    .filter(|s| !s.is_empty());
            clients.push(InputClient { pid, bundle_id, input_device_uids: uids });
        }
        Ok(clients)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn dev(id: &str, name: &str) -> DeviceInfo {
        DeviceInfo { id: id.into(), name: name.into() }
    }

    fn client(pid: i32, bundle: Option<&str>, uids: &[&str]) -> InputClient {
        InputClient {
            pid,
            bundle_id: bundle.map(str::to_string),
            input_device_uids: uids.iter().map(|s| (*s).to_string()).collect(),
        }
    }

    #[test]
    fn strips_coreaudio_uid_prefix() {
        assert_eq!(device_uid_from_id("coreaudio:Soundpad Virtual Mic_UID"), "Soundpad Virtual Mic_UID");
        assert_eq!(device_uid_from_id("BlackHole2ch_UID"), "BlackHole2ch_UID");
    }

    #[test]
    fn bundle_family_matches_electron_and_sub_bundles() {
        assert!(bundle_family_matches(Some("com.hnc.Discord"), Some("com.hnc.Discord")));
        assert!(bundle_family_matches(Some("com.hnc.Discord"), Some("com.hnc.Discord.helper")));
        assert!(bundle_family_matches(Some("com.hnc.Discord.helper.Audio"), Some("com.hnc.Discord.helper.Renderer")));
        assert!(bundle_family_matches(Some("COM.HNC.DISCORD"), Some("com.hnc.discord.helper")));
        assert!(!bundle_family_matches(Some("com.hnc.Discord"), Some("com.obsproject.obs-studio")));
        assert!(!bundle_family_matches(Some("com.hnc.Discord"), None));
        assert!(!bundle_family_matches(None, None));
        assert!(!bundle_family_matches(Some(""), Some("")));
    }

    #[test]
    fn recording_side_uid_maps_feed_loopback_and_speakers() {
        let feed = dev("coreaudio:Soundpad Virtual Mic_2_UID", virtual_mic::FEED_NAME);
        let vm_in = dev("coreaudio:Soundpad Virtual Mic_UID", virtual_mic::DEVICE_NAME);
        let bh = dev("coreaudio:BlackHole2ch_UID", "BlackHole 2ch");
        let spk = dev("coreaudio:BuiltInSpeakerDevice", "MacBook Pro Speakers");
        let mic = dev("coreaudio:BuiltInMicrophoneDevice", "MacBook Pro Microphone");

        let inputs = [vm_in.clone(), bh.clone(), mic.clone()];
        assert_eq!(recording_side_uid(&feed, &inputs).as_deref(), Some("Soundpad Virtual Mic_UID"));
        // Even if `inputs` is empty, the `_2_UID` fallback resolves Soundpad Virtual Mic's recording UID.
        assert_eq!(recording_side_uid(&feed, &[]).as_deref(), Some("Soundpad Virtual Mic_UID"));
        assert_eq!(recording_side_uid(&bh, &inputs).as_deref(), Some("BlackHole2ch_UID"));
        assert_eq!(recording_side_uid(&spk, &inputs), None, "speakers have no recording side");
    }

    #[test]
    fn discord_on_regular_mic_suspends_passthrough_no_echo() {
        // User's exact scenario: Discord records from the regular microphone while
        // Soundpad has Soundpad Virtual Mic (or BlackHole) + Mix in my mic enabled.
        let clients = [client(420, Some("com.hnc.Discord.helper"), &["BuiltInMicrophoneDevice"])];
        assert_eq!(
            should_passthrough_mic("Soundpad Virtual Mic_UID", "BuiltInMicrophoneDevice", &clients),
            PassthroughDecision::NoListener
        );
        assert_eq!(
            should_passthrough_mic("BlackHole2ch_UID", "BuiltInMicrophoneDevice", &clients),
            PassthroughDecision::NoListener
        );
    }

    #[test]
    fn discord_on_virtual_mic_activates_passthrough() {
        let clients = [client(420, Some("com.hnc.Discord.helper"), &["Soundpad Virtual Mic_UID"])];
        assert_eq!(
            should_passthrough_mic("Soundpad Virtual Mic_UID", "BuiltInMicrophoneDevice", &clients),
            PassthroughDecision::Active
        );
    }

    #[test]
    fn aggregate_or_dual_capture_prevents_voice_duplication() {
        // Same process recording an Aggregate device containing both mics.
        let agg = [client(
            420,
            Some("com.hnc.Discord.helper"),
            &["Aggregate_UID", "BuiltInMicrophoneDevice", "BlackHole2ch_UID"],
        )];
        assert_eq!(
            should_passthrough_mic("BlackHole2ch_UID", "BuiltInMicrophoneDevice", &agg),
            PassthroughDecision::DuplicateRisk
        );

        // Same app split across two processes: main + helper.
        let split = [
            client(420, Some("com.hnc.Discord"), &["BuiltInMicrophoneDevice"]),
            client(421, Some("com.hnc.Discord.helper.Audio"), &["Soundpad Virtual Mic_UID"]),
        ];
        assert_eq!(
            should_passthrough_mic("Soundpad Virtual Mic_UID", "BuiltInMicrophoneDevice", &split),
            PassthroughDecision::DuplicateRisk
        );

        // Unsigned process without bundle ID capturing both devices in one PID.
        let no_bundle = [client(999, None, &["BuiltInMicrophoneDevice", "Soundpad Virtual Mic_UID"])];
        assert_eq!(
            should_passthrough_mic("Soundpad Virtual Mic_UID", "BuiltInMicrophoneDevice", &no_bundle),
            PassthroughDecision::DuplicateRisk
        );
    }

    #[test]
    fn unrelated_apps_on_separate_mics_still_allow_passthrough() {
        // Discord uses regular mic; OBS records Soundpad Virtual Mic -> no duplication in Discord.
        let clients = [
            client(420, Some("com.hnc.Discord.helper"), &["BuiltInMicrophoneDevice"]),
            client(800, Some("com.obsproject.obs-studio"), &["Soundpad Virtual Mic_UID"]),
        ];
        assert_eq!(
            should_passthrough_mic("Soundpad Virtual Mic_UID", "BuiltInMicrophoneDevice", &clients),
            PassthroughDecision::Active
        );
    }

    #[test]
    fn feedback_loop_and_empty_uids_are_blocked() {
        let clients = [client(420, Some("com.hnc.Discord"), &["BlackHole2ch_UID"])];
        assert_eq!(
            should_passthrough_mic("BlackHole2ch_UID", "BlackHole2ch_UID", &clients),
            PassthroughDecision::BlockedFeedback
        );
        assert_eq!(
            should_passthrough_mic("", "BuiltInMicrophoneDevice", &clients),
            PassthroughDecision::NoRecordingSide
        );
        assert_eq!(should_passthrough_mic("BlackHole2ch_UID", "", &clients), PassthroughDecision::NoRecordingSide);
    }

    #[test]
    fn evaluate_passthrough_covers_settings_and_fallbacks() {
        let feed = dev("coreaudio:Soundpad Virtual Mic_2_UID", virtual_mic::FEED_NAME);
        let vm_in = dev("coreaudio:Soundpad Virtual Mic_UID", virtual_mic::DEVICE_NAME);
        let bh = dev("coreaudio:BlackHole2ch_UID", "BlackHole 2ch");
        let spk = dev("coreaudio:BuiltInSpeakerDevice", "MacBook Pro Speakers");
        let mic = dev("coreaudio:BuiltInMicrophoneDevice", "MacBook Pro Microphone");
        let inputs = [vm_in, bh, mic.clone()];

        // Off when either setting is None.
        assert_eq!(
            evaluate_passthrough(None, Some(""), Some(&mic.id), &inputs, Ok(&[]), None),
            (PassthroughDecision::NoListener, None)
        );
        assert_eq!(
            evaluate_passthrough(Some(&feed), None, Some(&mic.id), &inputs, Ok(&[]), None),
            (PassthroughDecision::NoListener, None)
        );

        // Play-only speakers as virtual mic -> never pass mic into speakers.
        assert_eq!(
            evaluate_passthrough(Some(&spk), Some(""), Some(&mic.id), &inputs, Ok(&[]), None),
            (PassthroughDecision::NoRecordingSide, None)
        );

        // Explicit virtual device as physical input -> blocked feedback.
        let discord_vm = [client(10, Some("com.hnc.Discord"), &["Soundpad Virtual Mic_UID"])];
        assert_eq!(
            evaluate_passthrough(
                Some(&feed),
                Some("coreaudio:BlackHole2ch_UID"),
                Some(&mic.id),
                &inputs,
                Ok(&discord_vm),
                None
            ),
            (PassthroughDecision::BlockedFeedback, None)
        );

        // System default "" resolves to real mic when Discord listens to Virtual Mic.
        assert_eq!(
            evaluate_passthrough(Some(&feed), Some(""), Some(&mic.id), &inputs, Ok(&discord_vm), None),
            (PassthroughDecision::Active, Some(mic.id.clone()))
        );

        // Fallback when process list query fails uses running_somewhere.
        assert_eq!(
            evaluate_passthrough(Some(&feed), Some(""), Some(&mic.id), &inputs, Err(()), Some(false)),
            (PassthroughDecision::NoListener, None)
        );
        assert_eq!(
            evaluate_passthrough(Some(&feed), Some(""), Some(&mic.id), &inputs, Err(()), Some(true)),
            (PassthroughDecision::Active, Some(mic.id))
        );
    }

    #[cfg(target_os = "macos")]
    #[test]
    fn macos_coreaudio_queries_work_and_exclude_self() {
        let clients = active_input_clients().expect("CoreAudio process object list should succeed on macOS");
        let self_pid = std::process::id() as i32;
        assert!(clients.iter().all(|c| c.pid != self_pid), "own PID must never appear as an external input client");
        assert!(!device_is_virtual_transport(""));
        assert!(!device_is_virtual_transport("nonexistent-device-uid-soundpad-test"));
        assert!(!device_has_input_streams("nonexistent-device-uid-soundpad-test"));
        assert_eq!(device_is_running_somewhere("nonexistent-device-uid-soundpad-test"), None);
    }
}
