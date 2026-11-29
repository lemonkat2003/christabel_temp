# Christabel — Gothic RPG

## Play

Open `index.html` in Chrome, Safari, or Firefox. Everything needed for the game is in this folder; internet access is optional (only the decorative Google fonts use the internet, with local font fallbacks).

Click the dialogue panel or use Space/Enter/Right Arrow to advance. Click a choice or press 1/2. After either ending, choose **Revisit a Decision** to jump to a decision already reached and replay the branch. The **Decisions** menu is also accessible during gameplay. The game resumes your last progress on reload via browser local storage.

## Assets

- `background/` contains the eight original `.gif` files **unchanged** from the uploaded ZIP. The game references GIFs directly; they are never converted to static images.
- `characters/` contains the transparent PNG placeholders from the ZIP. Swap each one with a new portrait using the exact same filename to replace it in the game.
- `story.js` is the editable narrative graph, generated from the provided four-page storyline script. Edit dialogue, story locations, and branch destinations here.
- `game.js` contains the dialogue engine, save/replay functions, keyboard controls, and optional synthesized ambient tones.
- `style.css` contains the layout, colors, and mobile styles.

## Story notes

The game follows the script's explicit binary decisions and two endings. The original spoken lines and narrations are largely retained, with whitespace normalized and some passages recombined into single dialogue cards. A few scene/ending UI titles and choice prompts were added solely for navigability. The mother's exorcism-like line appears as Geraldine's speech, as labeled in the script. The script's non-dialogue stage directions are represented through background changes and occasional narrator cards. The Bracy dream includes the green snake as a placeholder portrait; the dove is a named PNG available to use in a future overlay. The current audio is synthesized atmospheric sound rather than licensed music; provide music files later if desired.

## Hosting

Upload the entire **Christabel_RPG** folder to a static hosting service, retaining folder names and filename capitalization. No build tools are needed. GIFs are comparatively large (the supplied files alone are >70 MB), so loading may take longer on slower mobile connections.


## Version 2: Original music
Three original instrumental loops are stored in `audio/` as MP3 files:
- `forest.mp3`: eerie woodland wind, dark drones, distant bell tones.
- `castle_chamber.mp3`: gentle, original classical-style chamber melody for all castle locations.
- `gothic_dream.mp3`: dissonant gothic organ and unsettling bells for Bracy's dream.
The soundtrack starts after you click **Enter the Woods** (browser audio permission), changes automatically by location, and crossfades between themes. Use **♫ Music on/off** and the **Volume** slider in the top-right corner. No external music service is needed. Animated backgrounds remain GIFs.

### Music controls (hover edition)
Hover over the music button to show the currently playing track and volume slider. Move the cursor away to hide the panel. Keyboard users can focus the music button and tab to the volume slider; on touch devices, tap the button to bring focus to the controls.


## Character cutaways update
- The opening screen no longer includes the gameplay-description paragraph or the credits footnote.
- The original Geraldine abduction speech is divided across three consecutive screens, preserving every word while showing all five warrior PNGs enclosing Geraldine.
- The mother's spectral portrait appears at reduced opacity when invoked.
- The mastiff appears at the castle gate with an original synthesized barking sound; Bracy's dream shows the dove and snake with a synthesized hiss. Sound effects follow the music toggle and volume.
- Supporting figures are shown where mentioned (Bard Bracy, Lord Roland, and the porter).
- All original background .gif files are unchanged.


## Character artwork update

- `characters/Warrior_1.png` through `Warrior_5.png` are the new five different rogue/outlaw cutouts (static, transparent PNG).
- `characters/Old_Mastiff_Barking.gif` has two frames with mouth closed/open.
- `characters/Green_Snake_Tongue.gif` has two frames with tongue in/out.
- `characters/Dove_Flapping.gif` has four wing-flapping frames.
- The animal GIFs have their large unused transparent borders trimmed for correct on-screen sizing. No artwork was redrawn. All eight scenery backgrounds remain `.gif` files.
- To change a character later, replace the corresponding file in `characters/`.

## Version 6 — updated group script (27 November)
The new forest and mastiff choices reconverge. The gown refusal and sofa/concealment routes reach Deliverance. The forced-bedroom route reaches The Spell as explicitly marked in the group script. The voluntary bedroom route retains the gown decision. Save storage uses a new key so old decisions cannot bypass the new script. Existing artwork and audio are retained.
