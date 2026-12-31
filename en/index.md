# Show Stager: a Mac app for cue sheets and live shows

Attach cues to lines of a script or lyrics. Press GO to play the audio, video and captions in a cue. The PD and crew see the current and next cue on their phones.

[Download for Mac](https://github.com/ze9um/showstager-download/releases/latest/download/showstager-mac-arm64.dmg) [How to install](https://ze9um.github.io/showstager-download/en/#install)

Free. macOS 15 or later, Apple silicon (M1 or later). Before 1.0, screens and features may change. macOS blocks it the first time. [How to open it](https://ze9um.github.io/showstager-download/en/#install)

![Output screen. A lyric caption over a video of blue traffic lights](https://ze9um.github.io/showstager-download/en/img/hero-out.webp)

![Cue sheet on the console PC. Cue 8, outlined in red, is running and cue 9, outlined in green, is next](https://ze9um.github.io/showstager-download/en/img/hero-pc.webp)

![PD app. Cue 8 is running, cue 9 is on standby, and a GO 9 button is at the bottom](https://ze9um.github.io/showstager-download/en/img/hero-pd.webp)

![Crew app of the lighting operator. Cue 9 is on standby, with one task for lighting and one for light sticks](https://ze9um.github.io/showstager-download/en/img/hero-staff.webp)

One concert at one moment. Red is the cue now running and green is the next one. The console PC and phones are screenshots of the app. The output screen is a picture made from that cue’s video and caption.

## Screens and who uses them

Audio and video play from the console PC. You can run a show without any phones. Connect them and standby calls and replies go over the screen instead of by voice.

| Screen | Used by | What it does | What you need |
| --- | --- | --- | --- |
| Console PC | Whoever runs the cues | Build the cue sheet, press GO, play audio, video and captions | Mac with Apple silicon, macOS 15 or later |
| Output screen | Audience | Video and captions on monitors, projectors and LED walls | Displays connected to the console PC, up to 8 |
| PD app | PD, director | GO, undo a cue, page the crew, edit the cue sheet | Browser on a phone or tablet |
| Crew app | Lighting, sound, stage, cameras, performers | See your own cues and tasks, answer Ready, page the PD | Browser on a phone. Everyone scans the same QR code |
| Backstage screen | Everyone backstage | See the current cue, next cue and time | A monitor connected to the console PC |

The PD app and Crew app need no installation. On the same Wi-Fi as the console PC, scan a QR code and enter your name and a six-digit key. No internet needed.

## Show types

See how the screens and connections differ for each type, and how a single cue plays out.

### Theatre

Attach cues to lines of dialogue. Entrances and set moves go in the same cue and show up on the phones of the actors and stage crew.

- **Script**: Keep dialogue and stage directions as a document and attach cues to its lines.
- **Blocking**: Note in each cue who enters or exits, and from which side.
- **Backstage screen**: Show the current cue, next cue and time on a monitor behind the stage.

![Console PC. Cue sheet in Table view. Cue 13 is running and cue 14, “Manseok enters”, is on standby](https://ze9um.github.io/showstager-download/en/img/stage-pc.webp)

![Crew app of the actor playing Manseok. Cue 13 is running and cue 14, Manseok enters, is on standby](https://ze9um.github.io/showstager-download/en/img/stage-phone.webp)

#### How cue 14 plays out

Connection diagram for Theatre. Connected to the console PC: Crew app, Actor (Manseok) (Enter from stage left); Crew app, Stage crew (Open stage left door); Crew app, Lighting (Flashlight only). At cue 14, Manseok enters, it sends to: Speakers (Night insects); Projector (Scene title caption); QLC+ 5.3 (Lighting cue number); Backstage monitor (Now 14, next 15).

1. **Standby** The phones of the actor, stage crew and lighting fill with green. Pressing Ready shows on the console PC.
2. **GO** As the music fades, press Space on the console PC.
3. **On air** The night sounds and the caption play, and QLC+ receives its cue number.
4. **Next** The backstage monitor and the phones move on to cue 15.

### Concerts

Attach caption, lighting and camera cues to lyrics. Enter the time you must finish and the app works out how far under or over you are.

- **Hard out**: Enter the time your venue booking or noise limit ends.
- **Adjust time**: If you are running long, pick songs to shorten or reserve cues to drop.
- **Captions**: Send lyric lines out as captions.

![Console PC. Cue 11, “Last chorus”, is running. The top bar shows how far over the show is](https://ze9um.github.io/showstager-download/en/img/concert-pc.webp)

![PD app. Cue 11, Last chorus, is running, cue 12, Intro, is next, and the expected end is just over 2 minutes late](https://ze9um.github.io/showstager-download/en/img/concert-phone.webp)

#### How cue 12 plays out

Connection diagram for Concerts. Connected to the console PC: PD app, Director (GO from the house); Crew app, Cameras (Camera 1 full shot); Crew app, Light sticks (Scene 6, pink). At cue 12, “Crosswalk” intro, it sends to: LED wall (Crosswalk video); Speakers (Backing track); QLab 5 (Cue number); X32 mixer (beta) (Scene for the song).

1. **Standby** The next shot and scene appear on the phones of the camera and light stick crew.
2. **GO** Two beats after the last note, the director presses GO in the PD app.
3. **On air** The backing track and LED video start together. QLab and the mixer receive their numbers.
4. **Next** The expected end is worked out again and shown as under or over.

### Ceremonies

Lay out the program as cues. Mark items that wait for a guest, and write the running order for rain in advance.

- **Wait for arrival**: Turn it on for cues that can’t start until someone arrives.
- **Rain plan**: If it rains at an outdoor event, press “Switch to the rain plan”.
- **Adjust time**: Shorten later items by as much as a speech ran over.

![Console PC. Cue 9, the anniversary address, is running and cue 10 is on standby](https://ze9um.github.io/showstager-download/en/img/event-pc.webp)

![Crew app of the protocol officer. Cue 10, Congratulatory address 1, is next, with the task Guide the alumni president](https://ze9um.github.io/showstager-download/en/img/event-phone.webp)

#### How cue 10 plays out

Connection diagram for Ceremonies. Connected to the console PC: Crew app, Protocol (Guide the guest); Crew app, Sound (Lectern mic). At cue 10, Congratulatory address, it sends to: Projector (Speaker’s name caption); OBS Studio (Scene change); Backstage monitor (Now 10, next 11).

1. **Arrival** With “Page PD”, the protocol officer tells the PD that the alumni president is here.
2. **GO** When the applause ends, press GO on the console PC.
3. **On air** The name caption goes to the projector and the OBS scene changes.
4. **Next** If the address runs long, pick later items to shorten.

### Worship

Lay song lyrics over background video. When you create the show in the app, choose “Ceremonies and events” as its type.

- **Sets**: Paste lyrics and each blank line starts a caption cue. Save songs and use them again next week.
- **Video layers**: Each monitor has 3 video layers with captions on top.
- **Send to OBS**: Sends video and captions as one picture. Add sound in OBS separately.

![Console PC. The words of cue 4, verse 1, are on screen and cue 5, the chorus, is on standby](https://ze9um.github.io/showstager-download/en/img/worship-pc.webp)

![Crew app of the screens and captions crew. Cue 5, the chorus, is next, with its words and background video](https://ze9um.github.io/showstager-download/en/img/worship-phone.webp)

#### How cue 5 plays out

Connection diagram for Worship. Connected to the console PC: Crew app, Screens, captions (Check chorus words); Crew app, Sound (All mics). At cue 5, Chorus, it sends to: Main projector (Lyrics over video); Lobby TV (Same picture); OBS Studio (Online service); X18 mixer (beta) (Worship snapshot).

1. **Standby** The chorus words appear first on the phone of the screens crew.
2. **GO** When the drums come in, press GO on the console PC.
3. **On air** The background video carries on and only the words change.
4. **Next** To sing it again, select the chorus cue and press GO.

### Awards

List the nominees in advance and pick the winner at the moment of the announcement. The name goes into the next caption.

- **Nominees and winners**: List nominees one per line. For a shared award, only one name can be picked.
- **Speaking limit**: Set a time limit for acceptance speeches.
- **Jingle board**: Keep fanfares and drum rolls on the number keys.

![Console PC. Cue 8, the announcement, is running. GO is amber because no winner has been picked](https://ze9um.github.io/showstager-download/en/img/award-pc.webp)

![PD app. Cue 8, Announcement, is running, cue 9, Winner, is next, and GO says no winner has been picked](https://ze9um.github.io/showstager-download/en/img/award-phone.webp)

#### How cue 9 plays out

Connection diagram for Awards. Connected to the console PC: PD app, Director (Pick winner and GO); Crew app, Trophy escort (Hand over trophy); Crew app, Lighting (Full stage bright). At cue 9, Winner, it sends to: Stage screen (Winner’s name caption); Speakers (Applause); Streaming computer (Same as stage screen).

1. **Pick** When the envelope opens, the director picks one of three nominees in the PD app.
2. **GO** Until then, GO says that no winner has been picked.
3. **On air** The caption with the winner’s name plays together with applause.
4. **Next** The acceptance speech cue counts down its time.

### Sports

Keep moments you can’t predict as reserve cues and start them when they happen. Buzzers and crowd sounds play from the number keys.

- **Start at once**: Turn it on for time-outs and video challenges.
- **Jingle board**: Up to 100 per show. The first 10 play from the number keys.
- **Video input**: Put cameras and NDI sources on the scoreboard. Picture only.

![Console PC. Cue 16, “Set 2 begins”, is running. Reserve cues 17 and 18 are skipped, so cue 19 is next](https://ze9um.github.io/showstager-download/en/img/sport-pc.webp)

![Crew app of the arena announcer. Cue 16, Set 2 begins, is running, cue 19, End of set 2, is next, with the task Announce set score](https://ze9um.github.io/showstager-download/en/img/sport-phone.webp)

#### How cue 17 plays out

Connection diagram for Sports. Connected to the console PC: Jingle board, Number key 3 (Game buzzer); Camera, Video input (Net close-up); Crew app, Arena announcer (Announce challenge). At cue 17, Video challenge, it sends to: Scoreboard screen (Camera and caption); Speakers (Clock, buzzer).

1. **Reserve** The challenge cue is in reserve, so GO normally skips it.
2. **Start at once** When the referee draws a box, press “Start at once”.
3. **On air** The caption goes over the camera picture with a ticking clock, and the announcer’s phone shows what to say.
4. **Next** After the challenge, the show returns to where it was.

### Broadcast

Set a time limit for each speaker and watch the time left until your slot ends.

- **Speaking limit**: Counts down each speaker’s time. A person cuts the microphone.
- **Slot end**: See how far under or over your slot you are.
- **Switcher (beta)**: Change ATEM inputs from a cue. Of real devices, only the ATEM Mini Extreme has been checked.

![Console PC. Cue 7, question 1, is running. The top bar shows the expected end and the time to spare](https://ze9um.github.io/showstager-download/en/img/live-pc.webp)

![Crew app of the camera operator. Cue 7, Question 1, is running, cue 8, The bookshelf, is next, with the task Camera 3 shelf close-up](https://ze9um.github.io/showstager-download/en/img/live-phone.webp)

#### How cue 8 plays out

Connection diagram for Broadcast. Connected to the console PC: Crew app, Cameras (Camera 3, shelf); Crew app, Studio crew (Clear the shelf). At cue 8, The bookshelf, it sends to: Speakers (Bookshop music); Caption computer (Shelf caption); ATEM switcher (beta) (Switch to input 3). Three cameras are wired straight to the ATEM switcher.

1. **Standby** “Camera 3 shelf close-up” appears on the camera operator’s phone.
2. **GO** Press GO when the host says “That shelf”.
3. **On air** The caption and music play, and the ATEM changes input.
4. **Next** Question 2 starts a new speaking time.

## Features

### Prepare

![Script view around cue 8, with two lines of lyrics](https://ze9um.github.io/showstager-download/en/img/script.webp)

#### Script

Keep the script or lyrics as a document and attach cues to its lines. “Convert script with AI” brings in Word files and photos of a script.

![List of sets: entrance, opening, first song, second song](https://ze9um.github.io/showstager-download/en/img/sets.webp)

#### Sets

Save a song or a regular part of the program and add it to other shows.

![Timetable for the day, with sound check at 14:00 and cast arrival at 15:00](https://ze9um.github.io/showstager-download/en/img/day.webp)

#### Schedule

Enter performances, rehearsals and the timetable for the day, and turn them into a message for each person.

![Cue sheet as a table. Cue 13 is red and cue 14 has a green outline](https://ze9um.github.io/showstager-download/en/img/table.webp)

#### Cue sheet

View it as a grid that runs left to right or as a table. Paste a table from a spreadsheet, and drag audio and video files onto cues.

### Rehearse

![Preshow check. No phone has been chosen to take over from the console PC](https://ze9um.github.io/showstager-download/en/img/check.webp)

#### Preshow check

Lists missing files, displays and audio devices, and equipment that is not connected, with cue numbers.

#### Timed lengths

Run it with GO and the app records how long each cue took. Choose which times to keep as cue lengths.

#### Start anywhere

Select a cue and press Space to start there. Audio and video carried over from earlier cues play too.

### Run the show

![Bottom of the console PC screen with time left in cue 8, the next cue, jingle board, undo and a large GO button](https://ze9um.github.io/showstager-download/en/img/strip.webp)

The buttons you use during a show sit at the bottom of the screen and never move

#### GO and undo

Space moves on. ⇧ Space goes back to the previous cue and brings back its audio and video.

#### Jingle board

Play sound effects from the number keys without moving to the next cue.

#### Audio off, Video off

Separate buttons. Esc stops the show only when you press it twice.

#### Lock editing

Prevents changes to the cue sheet. Play and stop still work.

### When something goes wrong

![People connected. The phones of the camera and caption crew have dropped off](https://ze9um.github.io/showstager-download/en/img/lost.webp)

#### A phone drops off

The console PC shows who lost connection. The phone keeps showing the last cues it had.

#### The app quits

Open it again and carry on from the same cue. Audio and video that were playing keep going meanwhile.

#### The console PC goes down

One phone chosen in advance can keep moving through the cues. Audio and video come from the console PC, so they stop.

## Specs

### Download

|  |  |
| --- | --- |
| Version | [See the latest version](https://github.com/ze9um/showstager-download/releases/latest). [Release notes](https://github.com/ze9um/showstager-download/releases) |
| Installer | [showstager-mac-arm64.dmg](https://github.com/ze9um/showstager-download/releases/latest/download/showstager-mac-arm64.dmg) |
| Version file | [showstager.json](https://github.com/ze9um/showstager-download/releases/latest/download/showstager.json). Latest version number and date |
| Computer | Mac with Apple silicon (M1 or later), macOS 15 or later. Not for Intel Macs. Windows version in progress |
| Phones | Browser on iPhone or Android, on the same Wi-Fi as the console PC |
| Price | Free until version 1.0. No account |
| Languages | English, Korean |
| License | The app’s source is not published. The bundled mpv and FFmpeg are under GPL version 3 or later. [Source of the bundle](https://github.com/ze9um/showstager-download/releases/tag/mpv-0.42.0-source) |

### Output

|  |  |
| --- | --- |
| Monitors | Up to 8, each with 3 video layers and captions |
| Audio devices | Up to 8, each playing up to 128 sounds at once |
| Videos at once | No dropped frames with 16 at 1920×1080 60 fps, 8 at 4K 30 fps, or 1 at 4K 60 fps. Measured in 1920×1080 windows on a MacBook Pro (M3 Pro, 36 GB) |
| Video input | Up to 8 in total: cameras and NDI® sources. Picture only. NDI is installed separately (free) |
| Send to apps | To OBS on the same Mac over Syphon, to other computers over NDI®. Video and captions as one picture. No sound |
| Jingle board | Up to 100 per show. Number keys play the first 10 |
| Cues | Up to 1,000 per show |

### Files and data

|  |  |
| --- | --- |
| Video | H.264, HEVC, ProRes (with alpha), DNxHR, VP9, AV1 and more. Heavy files can be converted in the app |
| Images | PNG, JPG, WebP, TIFF and more |
| Audio | WAV, MP3, AAC, FLAC, AIFF, Opus and more |
| Show files | Stored on this Mac. Export as a password-protected file |
| Data sent out | Scripts you convert with AI and bug reports you send |

### Equipment

|  |  |
| --- | --- |
| QLab 5, QLC+ 5.3 | Receives cue numbers |
| OBS Studio 28 or later | Scene changes, receiving the output |
| X32, M32, X18, XR18 | Beta. Recalls scenes and snapshots. Not yet checked on real devices |
| ATEM | Beta. Input changes. Checked on the ATEM Mini Extreme only |

[NDI®](https://ndi.video/) is a registered trademark of Vizrt NDI AB.

## Install

The app is not registered with Apple yet, so macOS blocks it the first time. Allow it once as shown here, and it opens normally from then on.

[Download for Mac](https://github.com/ze9um/showstager-download/releases/latest/download/showstager-mac-arm64.dmg)

### 1. Put it in Applications

Open the downloaded file and drag Show Stager onto Applications.

### 2. Open it once, then press Done

Open Show Stager from your Applications folder. When this window appears, press Done. Don’t press Move to Trash.

### 3. Press Open Anyway in System Settings

In System Settings > Privacy & Security, scroll to the bottom. Press Open Anyway and enter your Mac password. If macOS asks once more, press Open Anyway again.

Open security settings

Neither that window nor the right-click menu has a button to open the app. Open Anyway appears only in System Settings, for about an hour after step 2.

**If Open Anyway is missing or doesn’t work**

Try again from step 2. If that doesn’t help, paste this line into the Terminal app and press Enter. It downloads the app, checks its signature, puts it in Applications and opens it.

```sh
curl -fsSL https://ze9um.github.io/showstager-download/install.sh | bash
```

On a Mac managed by a company or school, an administrator may have turned this off.

### Connect phones

Open a show and press “Phones” in the top bar. Show the QR code to the crew. The PD’s code works for one phone only. If macOS asks about incoming connections the first time, allow them.

Before 1.0, screens and features may change. Bring a paper cue sheet to a real show.

## FAQ

### Does it run on Windows or Intel Macs?

No. It needs a Mac with Apple silicon and macOS 15 or later. A Windows version is in progress. The PD app and Crew app work on both iPhone and Android.

### Can I use it in a venue without internet?

Running a show needs no internet. To connect phones, the console PC and phones must be on the same Wi-Fi router. You need internet to download or update the app, install NDI, convert a script with AI and send bug reports.

### Does the crew have to install an app or sign up?

No. They scan a QR code with the phone camera and their cues open in the browser. They enter a name and a six-digit key of their choice.

### Can I use it with QLab?

Yes. Enter a QLab cue number for each cue and GO sends it to QLab 5.

### What happens if the app quits during a show?

Audio and video that were playing keep going. Open the app again to carry on from the same cue. If you don’t, output stops 10 seconds after it finishes, or after 10 minutes for looped video and images.

### Do my scripts or videos leave my Mac?

Show files are stored only on this Mac. The only things sent out are scripts you convert with AI and bug reports you send. Don’t use the conversion for scripts that must stay private.

### Where do I report a bug?

Use “Report a bug or suggest an idea” in the app’s top bar. Show names and content are not attached, and the window lists exactly what will be sent.
