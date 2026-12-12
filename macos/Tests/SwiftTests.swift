import Foundation

// Unit tests for the Swift front end. Run with `scripts/test_swift.sh`: it
// compiles these together with the app's sources (without the app's entry
// point) and the Rust core, then runs them. A tiny runner instead of XCTest,
// because the app is built with swiftc rather than an Xcode project.

@MainActor
var failures = 0
@MainActor
var checks = 0

@MainActor
func expect(_ condition: @autoclosure () -> Bool, _ message: String, file: StaticString = #fileID, line: UInt = #line) {
    checks += 1
    if !condition() {
        failures += 1
        print("  FAIL \(file):\(line): \(message)")
    }
}

@MainActor
func test(_ name: String, _ body: () throws -> Void) {
    let before = failures
    do { try body() } catch {
        failures += 1
        print("  FAIL: threw \(error)")
    }
    print(failures == before ? "ok   \(name)" : "FAIL \(name)")
}

/// The core sends JSON with snake_case keys; the app decodes it like this.
func decode<T: Decodable>(_ type: T.Type, _ json: String) throws -> T {
    let d = JSONDecoder()
    d.keyDecodingStrategy = .convertFromSnakeCase
    return try d.decode(T.self, from: Data(json.utf8))
}

func sound(_ id: UInt64, _ name: String, duration: Double? = nil, added: Double? = nil, status: String = "ready") -> Sound {
    Sound(id: id, name: name, path: "/sounds/\(name).mp3", hotkey: nil, hotkeyLabel: nil, status: status,
          duration: duration, error: nil, added: added)
}

@main
enum SwiftTests {
    @MainActor
    static func main() {
        test("version comparison is numeric") {
            expect(Updater.compare("0.10.0", "0.9.9") == .orderedDescending, "0.10.0 > 0.9.9")
            expect(Updater.compare("0.3.2", "0.3.2") == .orderedSame, "equal versions")
            expect(Updater.compare("0.3", "0.3.0") == .orderedSame, "missing part counts as 0")
            expect(Updater.compare("1.0.0", "1.0.1") == .orderedAscending, "1.0.0 < 1.0.1")
        }

        test("update feed decodes") {
            let info = try JSONDecoder().decode(UpdateInfo.self, from: Data("""
                {"version":"0.3.2","url":"https://example.com/Soundpad-0.3.2.zip","signature":"abc",
                 "notes":"Notes","minimumSystemVersion":"26.0"}
                """.utf8))
            expect(info.version == "0.3.2", "version")
            expect(info.url.lastPathComponent == "Soundpad-0.3.2.zip", "url")
            expect(info.minimumSystemVersion == "26.0", "minimum system")
        }

        test("sounds decode, including the missing state") {
            let s = try decode(Sound.self, """
                {"id":7,"name":"Airhorn","path":"/x/Airhorn.mp3","hotkey":"alt+Digit1","hotkey_label":"⌥1",
                 "added":1700000000,"status":"ready","duration":3.5}
                """)
            expect(s.isReady && !s.isMissing, "ready")
            expect(s.hotkeyLabel == "⌥1", "hotkey label")
            expect(s.addedDate == Date(timeIntervalSince1970: 1_700_000_000), "date added")
            expect(s.tooltip == "/x/Airhorn.mp3", "tooltip is the path")

            let m = try decode(Sound.self, #"{"id":8,"name":"Gone","path":"/x/Gone.mp3","status":"missing"}"#)
            expect(m.isMissing && !m.isReady, "missing")
            expect(m.addedDate == nil && m.duration == nil, "no date or length")
            expect(m.tooltip.contains("/x/Gone.mp3"), "tooltip names the old path")

            let f = try decode(Sound.self, #"{"id":9,"name":"Bad","path":"/x/Bad.mp3","status":"failed","error":"nope"}"#)
            expect(f.isFailed && f.tooltip == "nope", "failed shows the error")
        }

        test("settings decode with the mic boost flag") {
            let s = try decode(CoreSettings.self, """
                {"speaker_device":null,"mic_device":"vm","input_device":null,"speakers_enabled":true,
                 "mic_enabled":false,"speaker_volume":0.8,"mic_volume":1.25,"passthrough_volume":1,
                 "mic_boost":true,"overlap":false,"stop_hotkey":null,"pause_hotkey":null,"playback_mode":"loop"}
                """)
            expect(s.micBoost, "mic boost on")
            expect(s.micVolume == 1.25, "mic volume above 100%")
            expect(!s.micEnabled, "mic muted")
            expect(s.playbackMode == .loop, "playback mode")
        }

        let sounds = [
            sound(1, "bravo", duration: 30, added: 300),
            sound(2, "Alpha", duration: 5, added: 100),
            sound(3, "charlie", duration: nil, added: nil, status: "loading"),
            sound(4, "delta", duration: 70, added: 200),
        ]

        test("manual order keeps the library order") {
            expect(SoundSort.manual.apply(sounds, reversed: false).map(\.id) == [1, 2, 3, 4], "as is")
            expect(SoundSort.manual.apply(sounds, reversed: true).map(\.id) == [4, 3, 2, 1], "reversed")
        }

        test("sort by name ignores case") {
            expect(SoundSort.name.apply(sounds, reversed: false).map(\.id) == [2, 1, 3, 4], "A–Z")
            expect(SoundSort.name.apply(sounds, reversed: true).map(\.id) == [4, 3, 1, 2], "Z–A")
        }

        test("sort by length puts unknown lengths last") {
            expect(SoundSort.length.apply(sounds, reversed: false).map(\.id) == [2, 1, 4, 3], "shortest first")
            expect(SoundSort.length.apply(sounds, reversed: true).map(\.id) == [4, 1, 2, 3], "longest first, unknown last")
        }

        test("sort by date added puts undated sounds last") {
            expect(SoundSort.added.apply(sounds, reversed: false).map(\.id) == [2, 4, 1, 3], "oldest first")
            expect(SoundSort.added.apply(sounds, reversed: true).map(\.id) == [1, 4, 2, 3], "newest first")
        }

        test("sorting is stable for equal values") {
            let same = [sound(1, "a", duration: 3), sound(2, "b", duration: 3), sound(3, "c", duration: 3)]
            expect(SoundSort.length.apply(same, reversed: false).map(\.id) == [1, 2, 3], "keeps order")
            expect(SoundSort.length.apply(same, reversed: true).map(\.id) == [1, 2, 3], "keeps order reversed")
        }

        test("length filter") {
            expect(LengthFilter.any.matches(nil), "any includes unknown")
            expect(LengthFilter.short.matches(9.9) && !LengthFilter.short.matches(10), "under 10 s")
            expect(LengthFilter.medium.matches(10) && LengthFilter.medium.matches(60), "10 s to 1 min, inclusive")
            expect(!LengthFilter.medium.matches(60.1) && LengthFilter.long.matches(60.1), "over 1 min")
            expect(!LengthFilter.long.matches(nil), "unknown length is filtered out")
        }

        test("date added filter") {
            let now = Date()
            let day: TimeInterval = 86_400
            expect(AddedFilter.any.matches(nil, now: now), "any includes undated")
            expect(AddedFilter.today.matches(now, now: now), "today")
            expect(!AddedFilter.today.matches(now - 2 * day, now: now), "two days ago is not today")
            expect(AddedFilter.week.matches(now - 6 * day, now: now), "6 days ago is in the past week")
            expect(!AddedFilter.week.matches(now - 8 * day, now: now), "8 days ago is not")
            expect(AddedFilter.month.matches(now - 29 * day, now: now), "29 days ago is in the past month")
            expect(!AddedFilter.month.matches(nil, now: now), "undated is filtered out")
        }

        test("core messages pass through or fill their template") {
            expect(localizeCoreMessage("Something new") == "Something new", "unknown message unchanged")
            expect(localizeCoreMessage("2 sound file(s) are missing") == "2 sound file(s) are missing", "template round-trip")
            expect(localizeCoreMessage("“Airhorn” is missing. Was it moved or deleted?")
                == "“Airhorn” is missing. Was it moved or deleted?", "quoted template round-trip")
            expect(localizeCoreMessage("No audio files in “Party Pack”") == "No audio files in “Party Pack”",
                   "empty-folder message round-trip")
        }

        test("level meter rises at once and falls smoothly") {
            var m = PlaybackModel.meterStep(peak: 1, level: 0, hold: 0, holdLeft: 0)
            expect(m.level == 1 && m.hold == 1, "full scale jumps straight to the top")
            expect(m.holdLeft == PlaybackModel.peakHoldTicks, "peak mark starts holding")
            let half = PlaybackModel.meterStep(peak: 0.001, level: 0, hold: 0, holdLeft: 0) // -60 dB
            expect(half.level == 0, "-60 dB is the bottom of the scale")
            let mid = PlaybackModel.meterStep(peak: 0.0316, level: 0, hold: 0, holdLeft: 0) // ~-30 dB
            expect(abs(mid.level - 0.5) < 0.01, "-30 dB is the middle")

            m = PlaybackModel.meterStep(peak: 0, level: m.level, hold: m.hold, holdLeft: m.holdLeft)
            expect(abs(m.level - (1 - PlaybackModel.meterFallPerTick)) < 0.006, "silence: falls by one step")
            expect(m.hold == 1, "peak mark stays up while holding")
        }

        test("peak mark holds about a second, then falls") {
            var m = PlaybackModel.meterStep(peak: 1, level: 0, hold: 0, holdLeft: 0)
            for _ in 0..<PlaybackModel.peakHoldTicks {
                m = PlaybackModel.meterStep(peak: 0, level: m.level, hold: m.hold, holdLeft: m.holdLeft)
            }
            expect(m.hold == 1 && m.holdLeft == 0, "still at the peak after the hold time")
            let fell = PlaybackModel.meterStep(peak: 0, level: m.level, hold: m.hold, holdLeft: m.holdLeft)
            expect(fell.hold < 1, "then it falls")
            for _ in 0..<200 {
                m = PlaybackModel.meterStep(peak: 0, level: m.level, hold: m.hold, holdLeft: m.holdLeft)
            }
            expect(m.level == 0 && m.hold == 0, "silence ends at zero")
            expect(m.hold >= m.level, "the mark never sits below the bar")
        }

        test("time and length labels") {
            expect(formatTime(0) == "0:00", "zero")
            expect(formatTime(65) == "1:05", "minutes")
            expect(formatTime(3725) == "1:02:05", "hours")
            expect(formatTime(-3) == "0:00", "never negative")
            expect(formatLength(3.04) == "3.0s", "short sounds in seconds")
            expect(formatLength(95) == "1:35", "long sounds as m:ss")
        }

        let grid: [UInt64] = [1, 2, 3, 4, 5, 6, 7, 8]

        test("icon view: click, ⌘-click and ⇧-click like Finder") {
            var g = GridSelection()
            var sel = g.select(3)
            expect(sel == [3], "click selects only that sound")
            sel = g.extend(to: 6, in: grid, selection: sel)
            expect(sel == [3, 4, 5, 6], "⇧-click selects the range from the anchor")
            sel = g.extend(to: 1, in: grid, selection: sel)
            expect(sel == [1, 2, 3], "⇧-click the other way replaces the range, anchor stays")
            sel = g.toggle(8, in: sel)
            expect(sel == [1, 2, 3, 8], "⌘-click adds")
            sel = g.extend(to: 6, in: grid, selection: sel)
            expect(sel == [1, 2, 3, 6, 7, 8], "⇧-click after ⌘-click ranges from the new anchor and keeps the rest")
            sel = g.toggle(2, in: sel)
            expect(sel == [1, 3, 6, 7, 8], "⌘-click removes")
            sel = g.select(5)
            expect(sel == [5], "a plain click starts over")
        }

        test("icon view: ⇧-arrows grow and shrink the range") {
            var g = GridSelection()
            var sel = g.select(2)
            for _ in 0..<2 {
                let next = g.target(moving: 1, in: grid, selection: sel)!
                sel = g.extend(to: next, in: grid, selection: sel)
            }
            expect(sel == [2, 3, 4], "⇧→ twice includes the sounds in between")
            let back = g.target(moving: -1, in: grid, selection: sel)!
            sel = g.extend(to: back, in: grid, selection: sel)
            expect(sel == [2, 3], "⇧← shrinks it again")
            let down = g.target(moving: 4, in: grid, selection: sel)!   // one row of 4 columns
            sel = g.extend(to: down, in: grid, selection: sel)
            expect(sel == [2, 3, 4, 5, 6, 7], "⇧↓ selects through the next row")
            expect(g.target(moving: 4, in: grid, selection: sel) == nil, "stops at the edge")
            let plain = g.target(moving: -1, in: grid, selection: sel)!
            sel = g.select(plain)
            expect(sel == [6], "an arrow without ⇧ moves a single selection")
        }

        test("icon view: arrows with nothing selected, and a stale anchor") {
            let g = GridSelection()
            expect(g.target(moving: 1, in: grid, selection: []) == 1, "→ starts at the first sound")
            expect(g.target(moving: -1, in: grid, selection: []) == 8, "← starts at the last sound")
            var stale = GridSelection(anchor: 99, focus: 99)
            expect(stale.extend(to: 4, in: grid, selection: [99]) == [4], "a deleted anchor falls back to a plain select")
        }

        test("link downloads: which links are supported") {
            let site = MediaDownloader.site(for:)
            expect(site("https://www.youtube.com/watch?v=dQw4w9WgXcQ") == .youtube, "youtube.com")
            expect(site("https://youtu.be/dQw4w9WgXcQ?si=x") == .youtube, "youtu.be")
            expect(site("https://m.youtube.com/watch?v=abc") == .youtube, "mobile")
            expect(site("https://music.youtube.com/watch?v=abc") == .youtubeMusic, "YouTube Music")
            expect(site("https://soundcloud.com/artist/track") == .soundcloud, "SoundCloud")
            expect(site("https://on.soundcloud.com/abc") == .soundcloud, "SoundCloud short link")
            expect(site("https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC") == .spotify, "Spotify")
            expect(site("  https://spotify.link/abc \n") == .spotify, "Spotify short link, trimmed")
            expect(site("https://notyoutube.com/watch") == nil, "look-alike domain")
            expect(site("https://example.com/youtube.com") == nil, "domain only in the path")
            expect(site("ftp://youtube.com/x") == nil, "not http(s)")
            expect(site("youtube") == nil, "not a link")
        }

        test("link downloads: yt-dlp output and errors") {
            expect(MediaDownloader.parse("SP-TITLE Never Gonna Give You Up").title == "Never Gonna Give You Up", "title")
            expect(MediaDownloader.parse("SP-PROGRESS  42.5% NA/NA").progress == 0.425, "progress")
            expect(MediaDownloader.parse("SP-PROGRESS 100.0% NA/NA").progress == 1, "done")
            expect(MediaDownloader.parse("SP-PROGRESS   0.4% 1/5").progress == 0.2, "fragments win over a jumpy estimate")
            expect(MediaDownloader.parse("SP-PROGRESS N/A NA/NA").progress == nil, "unknown progress")
            expect(MediaDownloader.parse("[download] Destination: x").title == nil, "other lines ignored")
            expect(MediaDownloader.errorMessage("WARNING: x\nERROR: [youtube] abc123: Video unavailable\n") == "Video unavailable",
                   "last error without prefixes")
            expect(MediaDownloader.errorMessage("ERROR: Unsupported URL: https://x") == "Unsupported URL: https://x", "plain error")
            let args = MediaDownloader.arguments(for: "https://youtu.be/x", into: URL(fileURLWithPath: "/tmp/w"))
            expect(args.contains("--no-playlist") && args.last == "https://youtu.be/x", "one item, link last")
            expect(args.contains("--progress"), "progress stays on although --print makes yt-dlp quiet")
            expect(MediaDownloader.formats.contains("audio_channels<=?2"), "stereo only: the decoder can't play 5.1 AAC")
            expect(args[args.firstIndex(of: "--")! + 1] == "https://youtu.be/x", "a link starting with - can't become an option")

            let env = MediaDownloader.toolEnvironment(base: ["PATH": "/usr/bin:/opt/homebrew/bin:/bin"], home: "/Users/test")
            let pathEntries = (env["PATH"] ?? "").split(separator: ":").map(String.init)
            expect(pathEntries.first == "/opt/homebrew/bin", "Homebrew bin prepended to PATH")
            expect(pathEntries.contains("/Users/test/.deno/bin"), "deno bin in PATH")
            expect(pathEntries.contains("/Users/test/.bun/bin"), "bun bin in PATH")
            expect(pathEntries.contains("/Users/test/.local/share/mise/shims"), "mise shims in PATH")
            expect(pathEntries.filter { $0 == "/opt/homebrew/bin" }.count == 1, "PATH entries deduplicated")

            let fakeBin = FileManager.default.temporaryDirectory.appending(path: "sp-jsrt-\(UUID().uuidString)")
            try FileManager.default.createDirectory(at: fakeBin, withIntermediateDirectories: true)
            defer { try? FileManager.default.removeItem(at: fakeBin) }
            let fakeNode = fakeBin.appending(path: "node")
            FileManager.default.createFile(atPath: fakeNode.path, contents: Data("#!/bin/sh\n".utf8))
            try FileManager.default.setAttributes([.posixPermissions: 0o755], ofItemAtPath: fakeNode.path)
            expect(MediaDownloader.jsRuntimes(in: [fakeBin.path]) == ["node:\(fakeNode.path)"], "finds executable JS runtime")
            expect(MediaDownloader.supportsJsRuntimes("2026.12.06"), "modern yt-dlp supports --js-runtimes")
            expect(!MediaDownloader.supportsJsRuntimes("2025.09.26"), "older yt-dlp skips --js-runtimes")

            let retryArgs = MediaDownloader.arguments(
                for: "https://youtu.be/x",
                into: URL(fileURLWithPath: "/tmp/w"),
                jsRuntimes: ["deno:/opt/homebrew/bin/deno"],
                playerClient: MediaDownloader.youtubeFallbackClients
            )
            expect(retryArgs.contains("--js-runtimes") && retryArgs.contains("deno:/opt/homebrew/bin/deno"), "passes --js-runtimes")
            expect(retryArgs.contains("--extractor-args") && retryArgs.contains("youtube:player_client=\(MediaDownloader.youtubeFallbackClients)"), "passes fallback player_client")
            expect(retryArgs.firstIndex(of: "--extractor-args")! < retryArgs.firstIndex(of: "--")!, "options stay before -- target")

            expect(MediaDownloader.isYouTubeBotError("ERROR: [youtube] x: Sign in to confirm you\u{2019}re not a bot. Use --cookies"), "matches curly apostrophe bot error")
            expect(MediaDownloader.isYouTubeBotError("ERROR: [youtube] x: Sign in to confirm you're not a bot."), "matches straight apostrophe bot error")
            expect(!MediaDownloader.isYouTubeBotError("ERROR: [youtube] x: Video unavailable"), "ignores unrelated errors")
        }

        test("link downloads: file names never overwrite") {
            expect(MediaDownloader.fileName(for: "AC/DC: Thunderstruck") == "AC-DC - Thunderstruck", "slashes and colons")
            expect(MediaDownloader.fileName(for: "  ...  ") == "Download", "empty after cleaning")
            expect(MediaDownloader.fileName(for: String(repeating: "a", count: 300)).count == 120, "length limit")
            let dir = FileManager.default.temporaryDirectory.appending(path: "sp-names-\(UUID().uuidString)")
            try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
            defer { try? FileManager.default.removeItem(at: dir) }
            expect(MediaDownloader.uniqueURL(in: dir, base: "Song", ext: "m4a").lastPathComponent == "Song.m4a", "free name")
            FileManager.default.createFile(atPath: dir.appending(path: "Song.mp3").path, contents: Data())
            expect(MediaDownloader.uniqueURL(in: dir, base: "Song", ext: "m4a").lastPathComponent == "Song 2.m4a",
                   "taken by another format, so covers don't mix")
            FileManager.default.createFile(atPath: dir.appending(path: "Song 2.webp").path, contents: Data())
            expect(MediaDownloader.uniqueURL(in: dir, base: "Song", ext: "m4a").lastPathComponent == "Song 3.m4a", "taken by a cover")
        }

        test("link downloads: Spotify song from the page") {
            let page = """
                <head><meta property="og:title" content="Never Gonna Give You Up"/>
                <meta property="og:description" content="Rick Astley · Song · 1987"/></head>
                """
            let song = MediaDownloader.parseSpotifyPage(page)
            expect(song?.title == "Never Gonna Give You Up" && song?.artist == "Rick Astley", "title and artist")
            expect(song?.search == "Rick Astley - Never Gonna Give You Up", "search text")
            let amp = MediaDownloader.parseSpotifyPage(#"<meta property="og:title" content="Rock &amp; Roll"/>"#)
            expect(amp?.title == "Rock & Roll" && amp?.search == "Rock & Roll", "entities, no artist")
            expect(amp?.display == "Rock & Roll", "display without artist")
            expect(song?.display == "Rick Astley – Never Gonna Give You Up", "display with artist")
            expect(MediaDownloader.parseSpotifyPage("<html></html>") == nil, "no song")
            expect(MediaDownloader.Site.youtube.name == "YouTube", "YouTube site name")
            expect(MediaDownloader.Site.youtubeMusic.name == "YouTube Music", "YouTube Music site name")
            expect(MediaDownloader.Site.soundcloud.name == "SoundCloud", "SoundCloud site name")
            expect(MediaDownloader.Site.spotify.name == "Spotify", "Spotify site name")
            expect(DownloadError.message("oops").errorDescription == "oops", "DownloadError message")
        }

        test("playback modes, hotkey targets and full AppState decoding") {
            expect(PlaybackMode.allCases.count == 3, "three playback modes")
            for mode in PlaybackMode.allCases {
                expect(!mode.id.isEmpty && !mode.title.isEmpty && !mode.detail.isEmpty && !mode.icon.isEmpty, "mode metadata")
            }
            expect(HotkeyTarget.sound(42).id == "sound-42", "sound target id")
            expect(HotkeyTarget.stop.id == "stop" && HotkeyTarget.pause.id == "pause", "stop/pause target ids")
            expect((HotkeyTarget.sound(42).json as? [String: UInt64])?["sound"] == 42, "sound target json")
            expect((HotkeyTarget.stop.json as? String) == "stop", "stop target json")
            expect((HotkeyTarget.pause.json as? String) == "pause", "pause target json")

            let state = try decode(AppState.self, """
                {
                  "sounds": [{"id":1,"name":"Beep","path":"/tmp/beep.wav","status":"ready","duration":1.2}],
                  "playlists": [{"id":10,"name":"Favorites","sounds":[1]}],
                  "active_playlist": 10,
                  "settings": {
                    "speaker_device": null, "mic_device": "coreaudio:Soundpad Virtual Mic_2_UID",
                    "input_device": "", "speakers_enabled": true, "mic_enabled": true,
                    "speaker_volume": 0.8, "mic_volume": 0.9, "passthrough_volume": 1.0,
                    "mic_boost": false, "overlap": true, "stop_hotkey": null, "pause_hotkey": null,
                    "playback_mode": "playlist"
                  },
                  "stop_hotkey_label": null,
                  "pause_hotkey_label": "F5",
                  "outputs": [{"id":"coreaudio:Soundpad Virtual Mic_2_UID","name":"Soundpad Virtual Mic","is_virtual":true,"is_soundpad":true}],
                  "inputs": [{"id":"coreaudio:BuiltInMicrophoneDevice","name":"MacBook Pro Microphone","is_virtual":false,"is_soundpad":false}],
                  "default_input_name": "MacBook Pro Microphone",
                  "other_loopback": null,
                  "speaker_device_name": "MacBook Pro Speakers",
                  "speaker_is_virtual": false,
                  "driver": {"bundled":true,"installed":true,"update_available":false,"busy":false,"selected":true},
                  "diagnostics": [{"output":"mic","device":"Soundpad Virtual Mic Feed","sample_rate":48000,"channels":2,"buffer_frames":256,"dsp_load_percent":1.2,"dsp_peak_percent":2.5,"mic_underruns":0}],
                  "input_device_name": null,
                  "config_path": "/tmp/soundpad.json",
                  "messages": ["Skipped 1 unsupported file(s)"]
                }
                """)
            expect(state.sounds.count == 1 && state.playlists.count == 1, "sounds and playlists decoded")
            expect(state.activePlaylist == 10 && state.driver.selected, "active playlist and driver state")
            expect(state.diagnostics.first?.sampleRate == 48_000, "diagnostics decoded")
            expect(state.defaultInputName == "MacBook Pro Microphone", "default input name")
            expect(state.inputDeviceName == nil, "paused mic passthrough shows nil inputDeviceName")
        }

        test("core message templates with multiple and nested placeholders") {
            expect(localizeCoreMessage("Can't play “Airhorn”: decode error") == "Can't play “Airhorn”: decode error",
                   "two-argument template")
            expect(localizeCoreMessage("Hotkey ⌥1 failed: conflict (already used by another app?)")
                == "Hotkey ⌥1 failed: conflict (already used by another app?)", "nested template")
            expect(UpdateError.http(404).text.contains("404"), "UpdateError HTTP text")
            expect(UpdateError.message("bad sig").text == "bad sig", "UpdateError message text")
            let updater = Updater()
            expect(updater.availableUpdate == nil && updater.readyUpdate == nil, "fresh updater has no pending update")
        }

        test("icon view: Finder-style responsive spacing shrinks to minSpacing before wrapping") {
            let iconSize: Double = 143 // tileWidth = 163
            // 4 columns exact minimum width: 2*20 + 4*163 + 3*12 = 728
            expect(SoundGridLayout.columns(for: 728, iconSize: iconSize) == 4, "4 columns fit at exact minimum width")
            expect(abs(SoundGridLayout.effectiveSpacing(for: 728, iconSize: iconSize) - 12) < 0.01, "gap hits minSpacing right at breakpoint")

            // Widening stretches spacing smoothly before 5th column fits (903)
            let gapWide = SoundGridLayout.effectiveSpacing(for: 840, iconSize: iconSize)
            let gapMid = SoundGridLayout.effectiveSpacing(for: 780, iconSize: iconSize)
            expect(SoundGridLayout.columns(for: 840, iconSize: iconSize) == 4, "still 4 columns below 5-col threshold")
            expect(gapWide > gapMid && gapMid > 12, "spacing stretches as window widens and shrinks as it narrows")

            // Narrowing 1pt below 728 wraps to 3 columns and redistributes extra space
            expect(SoundGridLayout.columns(for: 727, iconSize: iconSize) == 3, "wraps to 3 columns once gap cannot shrink below minSpacing")
            expect(SoundGridLayout.effectiveSpacing(for: 727, iconSize: iconSize) > 50, "remaining 3 columns spread evenly across row")

            // Very narrow or zero width never crashes or returns 0 columns
            expect(SoundGridLayout.columns(for: 0, iconSize: iconSize) == 1, "zero width clamps to 1 column")
            expect(SoundGridLayout.columns(for: 100, iconSize: iconSize) == 1, "narrow width clamps to 1 column")
        }

        print("\n\(checks) checks, \(failures) failed")
        exit(failures == 0 ? 0 : 1)
    }
}
