# Reference DNA — 2D Stickman Characters in High-Detail 3D Worlds (10-Video Master Analysis)

> **Source Corpus:** All 10 unique reference videos from Google Drive folder `1FUbezTUDDymlEDkLisAu0g2hlX5cpiGQ` (`Reference video`).
> **Verification Method:** Full `ffprobe` metadata inspection, `ffmpeg` scene-cut detection (`0.25` & `0.15` thresholds), audio `volumedetect`/`silencedetect`, 20-frame contact sheets for all 10 videos (200 frames visually reviewed), 5 frame-by-frame motion strips (50 frames), full-res `720×1280` keyframe inspection, pixel-level subtitle bounding measurement, and quantized color-palette extraction.
> **Purpose:** Zero-upload style lock for Claude + GitHub Remotion (`my-video/`). Once loaded via this plugin, the creator only supplies a **script + MP3 voiceover**; no reference video re-upload is needed.

---

## 1. Corpus Metadata (All 10 Videos Verified)

| ID | Filename | Duration | Size | Frames | Resolution | FPS | Video Codec / Bitrate | Audio Codec / SR / Bitrate | Mean / Peak dB | Silence Gaps (>0.3s @ -35dB) | Cuts (`0.25` / `0.15`) |
|----|----------|----------|------|--------|------------|-----|-----------------------|----------------------------|----------------|------------------------------|------------------------|
| **V01** | `4_5879580189775635171.mp4` | 65.50s | 9.81 MB | 1965 | 720×1280 | 30.0 | H.264 / 1119.6 kbps | AAC 44.1 kHz 2ch / 128.0 kbps | -16.8 / -2.2 dB | 0 | 0 / 0 |
| **V02** | `4_5832405402867736666.mp4` | 66.67s | 12.36 MB | 2000 | 720×1280 | 30.0 | H.264 / 1418.4 kbps | AAC 44.1 kHz 2ch / 128.0 kbps | -16.6 / -2.4 dB | 0 | 3 / 6 |
| **V03** | `7382628919012783920292.mp4` | 63.55s | 11.17 MB | 1905 | 720×1280 | 30.0 | H.264 / 1343.9 kbps | AAC 44.1 kHz 2ch / 128.1 kbps | -16.8 / -2.0 dB | 0 | 2 / 4 |
| **V04** | `4_5881991221206852260.mp4` | 62.23s | 12.77 MB | 1867 | 720×1280 | 30.0 | H.264 / 1585.0 kbps | AAC 44.1 kHz 2ch / 128.1 kbps | -16.9 / -2.2 dB | 0 | 7 / 8 |
| **V05** | `4_5850573586976220869.mp4` | 60.17s | 11.44 MB | 1805 | 720×1280 | 30.0 | H.264 / 1457.9 kbps | AAC 44.1 kHz 2ch / 128.1 kbps | -16.8 / -2.2 dB | 0 | 4 / 7 |
| **V06** | `4_5870894902614696980.mp4` | 63.47s | 11.44 MB | 1904 | 720×1280 | 30.0 | H.264 / 1375.8 kbps | AAC 44.1 kHz 2ch / 128.0 kbps | -16.8 / -3.0 dB | 0 | 2 / 8 |
| **V07** | `4_6048881315183338051.mp4` | 61.07s | 10.56 MB | 1832 | 720×1280 | 30.0 | H.264 / 1313.5 kbps | AAC 44.1 kHz 2ch / 128.1 kbps | -16.7 / -1.8 dB | 0 | 16 / 18 |
| **V08** | `4_5814587408917734608.mp4` | 64.57s | 11.33 MB | 1937 | 720×1280 | 30.0 | H.264 / 1335.3 kbps | AAC 44.1 kHz 2ch / 128.0 kbps | -16.9 / -2.6 dB | 0 | 0 / 6 |
| **V09** | `727272728229374829202.mp4` | 65.17s | 13.32 MB | 1955 | 720×1280 | 30.0 | H.264 / 1577.8 kbps | AAC 44.1 kHz 2ch / 128.0 kbps | -16.8 / -2.3 dB | 0 | 2 / 3 |
| **V10** | `4_5879822275607273348.mp4` | 39.07s | 5.37 MB | 1172 | 720×1280 | 30.0 | H.264 / 1017.4 kbps | AAC 44.1 kHz 2ch / 128.1 kbps | -17.2 / -1.7 dB | 0 | 0 / 1 |

**Key Quantitative Discoveries:**
- **Aspect & Delivery:** 100% vertical `9:16` (`720×1280` reference; author cleanly at `1080×1920` or `720×1280` scalable), `30 fps`, H.264 + AAC stereo 44.1 kHz.
- **Length Target:** Standard story format is `60–67 s` (9 of 10 videos); punchy shorter explainer is `~39 s` (V10).
- **Audio Consistency:** Mean `-16.6` to `-17.2 dB`, peak `-1.7` to `-3.0 dB`, **0 silence gaps** across all 611+ seconds of video. A continuous ambience/music bed + tight SFX layer runs underneath crisp narration with zero dead air.
- **Low Hard-Cut Count ≠ Slow Pacing:** V01 (`cuts25=0`), V08 (`cuts25=0`), and V10 (`cuts25=0`) visually contain **12–18+ distinct camera setups/beats**. Pacing is driven primarily by **continuous 3D camera choreography** (whip-pans, dolly push-ins, crane pull-backs, orbit sweeps, match-zooms, vertical elevator/depth tracks) rather than flat hard cuts.

---

## 2. Per-Video Scene & Shot Maps (All 10 Analyzed)

### V01 — Town Button Mystery (`65.50s`)
- **Theme / World:** Concentric circular town plaza enclosed inside a towering giant bowl/stadium ring of pastel houses, wooden attic interior, bronze button pedestal with analog rolling counter (`0047 -> 0048`) and glass dome.
- **Palette (Measured):** `#c6bda3` (plaza stone), `#5e588d` (dusk blue-violet), `#985352` (red shirt/warm accent), `#4a9c31` (lawn grass), `#50576a` (wall slate), `#294091` (night sky).
- **Scene Map:**
  - `00:00–00:03` Medium 2-shot: cop + smiling red-shirt boy beside glowing red button pedestal (`"of town"`).
  - `00:03–00:09` High crane aerial pullback revealing concentric radial plaza rings, lampposts, ring of houses inside giant curved wall (`"around it"`, `"sits"`).
  - `00:09–00:13` Medium tracking: cop drinking coffee/cup on plaza, furrowed skeptical brow.
  - `00:13–00:16` Low vertical tilt: boy climbing tall ladder up the giant curving outer blue-panel wall with binoculars.
  - `00:16–00:19` Abstract graphic cutaway: glowing orange-violet eclipse portal ring on deep indigo field.
  - `00:19–00:22` Warm wooden attic interior: slanted wood-plank ceiling, blue sky window, concentric woven rug, framed diagram.
  - `00:22–00:26` Macro prop insert: brass button deck with scratch tally marks (`||||/`), glass dome reflection, rolling analog odometer (`0047`).
  - `00:26–00:29` Low-angle monument shot: bronze/gold metallic stickman founders statue pedestal.
  - `00:29–00:32` Medium reaction shot: boy + skeptical older woman with glasses standing before statues.
  - `00:32–00:36` Dusk/night shift: glowing warm windows, amber streetlamps, boy holding ticket/pass with bike-helmet kid (`"At 30"`).
  - `00:36–00:40` Night stairway/flashlight sweep down houses -> whip back to button pedestal.
  - `00:39–00:42` Hero action shot (**verified frame-by-frame strip**): boy lifts glass dome with **curved white motion smear arc** + instant face swap (`dot -> grin -> clenched teeth -> O-gasp`) + sweat drop.
  - `00:42–00:45` Extreme macro glass reflection + tally marks on brass plate.
  - `00:45–00:49` Golden sunset shift: glowing giant sun dome behind green siding house & white picket fence.
  - `00:49–00:58` Crowd reveal: wide low-angle ring of 50+ unique stickman townsfolk -> dramatic top-down aerial -> medium crowd reaction.
  - `00:58–01:02` Macro button press (**verified strip**): black radial impact lines + rolling odometer `0047 -> 0048` + floating popping `48` label.
  - `01:02–01:05.5` Medium resolution: boy reaching out to mom in teal sweater-vest holding hand near button.

### V02 — WWI Fake Observation Tree (`66.67s`)
- **Theme / World:** Muddy trench battlefield with sky-reflective puddles, woven burlap sandbags, barbed wire, wooden ladder trenches, hollow armored fake tree, corrugated-metal bunker interior with map table, blimp sky.
- **Palette (Measured):** `#a1acd1` (cold dawn sky), `#966042` (mud/timber), `#6d4b3c` (trench dirt), `#fffdfa` (backlight sky glow), `#ad9579` (burlap sandbags), `#211f36` (shadow trench).
- **Scene Map:**
  - `00:00–00:03` Establishing sky: golden blimp lowering fake tree tower over muddy artillery crater battlefield.
  - `00:03–00:07` Low trench-line establishing shot: puddles reflecting cloudy sky, lonely jagged tree stump across no-man's-land.
  - `00:07–00:12` Medium 2-shot (**full-res verified**): soldiers in Brodie helmets behind burlap sandbags; one holds a **3D painted decoy dummy head on a stick** contrasting with crisp 2D flat soldiers; sniper muzzle flash on decoy.
  - `00:12–00:16` Dusk artillery battery with hanging amber trench lantern.
  - `00:16–00:20` Night flashlight beam illuminating tall gnarled fake tree trunk + three stunned soldiers.
  - `00:20–00:23` Dynamic flying cut-log/debris shot -> close reaction trio behind sandbags (one with cracked/bandaged goggles).
  - `00:26–00:30` Cross-section underground cutaway looking along flat desert horizon with artillery smoke plumes.
  - `00:30–00:36` Warm bunker interior: German general in spiked Pickelhaube helmet over tactical map table -> wide shot with corrugated metal ceiling, bare hanging bulb, two soldiers flanking.
  - `00:36–00:40` Daytime trench side-view of tree -> **sudden extreme anime-style sparkling eye zoom** peeking through white cloth/mask slit.
  - `00:43–00:50` Golden-hour tree construction: explosions, dust, soldiers hunkering behind sandbags.
  - `00:50–00:55` **Exploded 3D engineering cutaway**: tree bark shell sliding open to reveal armored steel observation cylinder + underground bunker ladder!
  - `00:56–01:02` Inside hollow tree: soldier peering with binoculars -> **circular magnifying-lens PiP insert** showing crisp distant enemy horizon!
  - `01:02–01:06.7` Ending silhouette action: two soldiers wheeling vintage spoked field cannon across backlit golden ridge.

### V03 — "Hot Shot" Pirate/Fortress Cannons (`63.55s`)
- **Theme / World:** Turquoise stylized sea with towering floating sea-arch islands + waterfalls, richly planked wooden sailing ships with rigging & ropes, red-brick coastal furnace (`HOT SHOT`), molten lava grate, stone fort with pulley crane.
- **Palette (Measured):** `#b68458` (deck wood), `#36221f` (dark hull), `#475665` (iron cannon), `#ccad88` (sandstone cliffs), `#0f6a85`–`#178ca3`–`#59b3d6` (layered ocean blues).
- **Scene Map:**
  - `00:00–00:05` Over-the-cannon fire shot + puffy orange cel muzzle fireball toward distant frigate; deck establishing with barrels & rigging.
  - `00:05–00:10` **Frame-by-frame verified broadside + whip pullback**: smoke bank -> cannonballs -> camera whips across ocean onto wooden deck -> flying splinter shards around startled pirate crew!
  - `00:10–00:18` Deck comedy: pirates in striped shirts/bandanas loading cannon; barrel labeled `GARBAGE`.
  - `00:19–00:24` Shore masonry furnace (`HOT SHOT`) + glowing grate tunnel with red-hot cannonballs rolling toward lava pit.
  - `00:25–00:30` Macro cannon barrel darkness -> **anthropomorphic scared `POWDER` sack with cartoon eyes & sweat drop**!
  - `00:31–00:36` Dusk lighting flip: calm sailing ship transforms into **blazing glowing fire-lit ship** like a floating lantern.
  - `00:38–00:46` Close-up pirate captain holding iron bomb -> twin `> <` squinting pirates carrying hot tar kettle -> sunset broadside pull-back.
  - `00:47–00:53` Cross-section hull pass -> sea-level shot of ironclad turret with two tiny startled sailors.
  - `00:54–01:03.5` Stone fort US flag + wooden A-frame pulley crane lowering heavy iron shot (`"1000 lbs"`) -> huge stylized billowing explosion cloud + flying wooden planks!

### V04 — Highway Brake-Check Insurance Scam (`62.23s`)
- **Theme / World:** Multi-lane asphalt highway (rough sparkly grain + cat's-eye road reflectors), glossy cel-outlined 3D cars (red sedan, white SUV, green SUV, dark pickup, wood-panel wagon), lush suburban lawn & vinyl house, corporate high-rise office, rainy storm highway + dashcam HUD.
- **Palette (Measured):** `#8b8793` (asphalt), `#482746` (dusk purple), `#a3a0ac` (overcast), `#192032` (night navy), `#020c7a` / `#1c87e3` / `#6b57c4` (day→sunset→night sky shifts).
- **Scene Map:**
  - `00:00–00:05` Low chase cam on red sedan on bright sunny highway -> tight bumper impact cam as white SUV slams rear bumper (sparks/paint chips).
  - `00:06–00:12` Post-crash argument on shoulder (angry/crying stickmen) -> suburban lawn house driveway -> injured guy in hospital bed being handed pizza box!
  - `00:15–00:27` Montage escalation: daytime red sedan driver smirk -> **magenta sunset multi-lane highway** with headlight bloom (`full-res verified`) -> green SUV crash -> black pickup crash.
  - `00:28–00:30` Night suburban yard: scammer sneaking/buying behind illuminated hedge.
  - `00:31–00:36` High-rise insurance office interior: mahogany desk, skyscraper skyline outside window, desk flip-calendar `DAYS SINCE... 2 -> 0` as furious boss shouts.
  - `00:37–00:42` Garage reveal: bright lime supercar stacked beside towering piles of cash + deadpan detective in wide-brim hat.
  - `00:43–01:02.2` Rainy storm finale: wood-panel station wagon interior with rain streaks on glass, gauges, rear-view mirror, **2D driver strapped in 3D seat**, windshield-mounted dual dashcam -> **diegetic dashcam HUD** (`● REC 11/07/2026 06:41:52 AM | 54 MPH | FRONT 1080P`) -> dramatic rear-mirror shot as car swerves ahead!

### V05 — Steering-Wheel Spike Police Chief (`60.17s`)
- **Theme / World:** Bustling US city grid (red/turquoise/tan brick apartment buildings with white window trim, flat rooftops with AC units, concrete sidewalk joints, crosswalks, yellow checkered taxis, stacked STOP signs, traffic lights, municipal building with mechanical flip marquee).
- **Palette (Measured):** `#27222d` (ink/asphalt shadow), `#a99d97` (concrete), `#bda296` (warm brick), `#fdfaf4` (white trim/heads), `#27c4a2` (turquoise brick facade), `#25b660` (neon safety vest).
- **Scene Map:**
  - `00:00–00:03` Inside car POV: panicked driver with sweat drop behind steering wheel.
  - `00:03–00:06` High aerial establishing over brick city & colorful dealership parking lot (`"See you soon!"` billboard).
  - `00:06–00:12` Low street view of absurd stacked `STOP` signs + neon-vest chief -> interior taxi driver confrontation -> broken wheel hub on asphalt next to taxi `2207`.
  - `00:15–00:20` Wide street taxi pile-up -> night pawn-shop / shoe-repair facade with amber streetlight.
  - `00:21–00:26` Macro steering-wheel insert: razor-sharp chrome spike emerging from horn pad with white star-glint -> chief cheerfully driving with spike aimed at chest!
  - `00:27–00:30` **Full-res verified TV interview**: `CH 6 NEWS` van, angry man waving fist + skeptical brown-bob reporter holding mic (`"Are you insane?"`), crisp ground cast shadows on concrete slabs!
  - `00:30–00:38` Municipal green brick facade: crowd of stickman backs staring up at giant `"DAYS SINCE LAST CRASH [0]"` mechanical flip-drum marquee.
  - `00:39–00:44` Anxious commuter driving -> **ghosted double-exposure reflection** through windshield!
  - `00:45–00:57` Yellow taxi street pass -> interior dashboard close-up (`[30]` flip sign through windshield) -> crosswalk overhead yellow light -> **smartphone screen insert** (`5:47` lockscreen with stacked texts) -> side-window pull-away.

### V06 — Deep-Sea Saturation Divers (`63.47s`)
- **Theme / World:** Hyper-detailed riveted decompression chambers (pressure gauges, hex bolts, red valve wheel, `OPEN` stencil), yellow diving bell with caged floodlights, wooden ship deck, deep-ocean blue gradient with whale & depth markers (`100`, `300`, `600 FEET`), red bloodstream/bubble microscopic cutaway.
- **Palette (Measured):** `#0e56c1` / `#166abe` / `#599bd1` / `#60a4e0` (deep-to-surface ocean blues), `#cd874b` / `#c88343` (teak wood deck), `#949593` (steel flanges), `#e7d8c6` (cream hatch).
- **Scene Map:**
  - `00:00–00:09` Circular hatch framing 4 divers around table -> pull out to teak deck -> interior bunk & supplies -> deck hatch wheel (`UNDER PRESSURE`) with white hard-hat tech.
  - `00:12–00:19` Cozy bunk bed close-up -> morning coffee over circular floor hatch -> **vertical architectural cross-section** of multi-deck chamber + suspended yellow bell!
  - `00:22–00:28` Deep ocean descent with floating depth markers (`100`, `300`, `600 FEET`) & massive whale silhouette -> pitch-dark pitch-blue silhouette gag (`> <` panicked eyes glowing in dark!) -> underwater seabed exit hatch.
  - `00:31–00:39` Diving support ship exterior -> subsea oil pipeline work with glowing diver helmet lamp + rising bubbles.
  - `00:41–00:46` **Scientific microscopic cutaway**: glossy red blood cells + shimmering nitrogen bubbles popping inside bloodstream!
  - `00:47–01:03.5` Chamber interior soda-can gag (`Plunk COLA` fizzing!) -> **full-res verified high-detail 3D hatch/bell flange macro** -> gas hose hookup -> plastic water bottle crushing under pressure -> `DDC 1` hatch window foaming bubbles!

### V07 — Salted Gold Mine Scam (`61.07s`)
- **Theme / World:** Sculpted sandstone mine tunnels with hanging oil lanterns, timber support beams, minecart tracks on gravel ballast, dusty western mountain canyon with conifer trees & vintage brass-radiator touring car, wooden saloon bar, gold pan & dynamite stick (`TIMBERLINE`).
- **Palette (Measured):** `#958065` / `#af8f73` / `#bf9c7a` (sandstone rock), `#77563f` / `#85532c` / `#5f3521` (mine timber), `#301911` (deep shadow).
- **Scene Map (`16 hard cuts`, fastest ASL `3.59s`!):**
  - `00:00–00:09` Close shotgun muzzle barrel -> miner watching excitedly in cave -> candle crates -> miner firing gold dust down tunnel along tracks.
  - `00:12–00:20` Exterior minecart tracks & wooden cliff town -> saloon counter with gold dust pile -> **full-res verified vintage white/gold touring car** driving past pine-covered valley with rich top-hat investors & bystanders!
  - `00:21–00:28` `SURE THING MINE` entrance sign -> suspicious prospector with candle & rock wall -> panning macro close-up revealing glittering gold flakes in water pan.
  - `00:30–00:42` Shotgun firing close-up -> stunned bowler-hat investor -> wealthy top-hat villain smiling with rose lapel -> timber office negotiation -> cash suitcase flying bills!
  - `00:45–01:01` Villain fanning cigars/dynamite -> smiling top-hat close-up puffing huge cigar -> floor macro `TIMBERLINE` firecracker sputtering sparks -> glowing vertical **real gold vein** exposed down the shaft with yellow measuring tape!

### V08 — "Storm Oil" Pirate Cooking Hack (`64.57s`)
- **Theme / World:** Wooden sailing ship deck (honey-oak planks with dark caulk seams), bright sunny sea vs raging dark-indigo storm ocean with towering curved tsunami wave & lightning spotlights, wooden galley interior with porthole window & cooking pot (`STORM OIL` tin).
- **Palette (Measured):** `#fee855` (golden oil/yellow glow), `#fab150` (warm wood), `#b32014` (crimson hull/coat), `#3c3cc8` / `#3b4dcd` (storm ocean blues), `#ffffc6` (spotlight highlight).
- **Scene Map:**
  - `00:00–00:05` High deck pour into bright sea -> giant grinning sea-monster/shark-mouth sail laughing behind tiny crew!
  - `00:06–00:18` **Full-res verified 2-shot**: short round navy captain (glossy blue tunic, gold epaulettes, bushy mustache) beside tall deadpan chef (pleated white toque, apron) holding glowing yellow-green oil pot -> side-by-side deadpan glare -> captain laughing -> chef staring out deck railing.
  - `00:19–00:25` Wide stern view -> captain + parrot-hat first mate scoffing (`"Why waste"`).
  - `00:25–00:35` **Dramatic weather shift**: sudden rainstorm dark blue ocean -> top-angle deck action -> chef heroically pouring golden oil overboard -> menacing dark pirate ship chasing through foamy waves.
  - `00:38–00:48` Far horizon duel with glowing lantern ship eyes -> warm galley kitchen interior (porthole, simmering pot, `STORM OIL` vintage can) -> top-down macro glowing golden oil slick circle.
  - `00:51–01:04.6` Storm climax: glowing golden aura calming waves around ship -> massive towering translucent blue curled wave lit by volumetric god-rays!

### V09 — Railroad Thermal Expansion (`65.17s`)
- **Theme / World:** Red-rock stratified desert canyon, gravel ballast pebbles & bolted timber sleepers, steel rail tracks with purple/white thermal glow, massive riveted steel arch canyon bridge, ornate train station plaza, plush red velvet train interior, deckchair with striped beach umbrella on tracks.
- **Palette (Measured):** `#b5c7ea` (sky blue), `#661223` (crimson train velvet), `#7e4b39` / `#a66d66` / `#a27d70` (canyon sandstone), `#223875` (deep chasm indigo), `#cf612b` (terracotta cliff stripe).
- **Scene Map:**
  - `00:00–00:07` Low rail shot with railroad engineer waving as steam train approaches -> dizzying vertical bridge drop & suspension perspective -> tiny engineer atop canyon cliff post.
  - `00:09–00:16` Banner plaza (`FIRST LINE IN GETS IT ALL!`) with smug robber-baron holding money bags -> angry bowler-hat boss glaring at tiny rail gap (**verified frame-by-frame orbit strip**!) -> **signature face-color gag: face turns solid PURPLE `#6a2eb0` with twin cartoon white steam clouds blasting out both ears!**
  - `00:19–00:30` Track inspection -> mechanical caliper/gap close-up -> cozy red velvet train car interior -> nervous inspector peering out wooden carriage window.
  - `00:32–00:46` Grand brick terminal with newspaper cutaway prop -> heat wave shimmers + caliper measuring expansion gap (`"in May"`) -> boss towering over sweating engineer with cane.
  - `00:48–01:05.2` Glowing purple-white buckling steel rail macro -> smug baron relaxing in striped deckchair under beach umbrella -> blinding sunset steel-arch bridge silhouette with billowing steam train plume!

### V10 — Edison's Hypnagogia Sleep Trick (`39.07s`)
- **Theme / World:** Dark moody Victorian wood-paneled parlor/laboratory, bare warm hanging tungsten bulb, concentric striped circular rug, wooden chair, twin steel ball-bearings above ceramic plates, brass scissor-gate elevator (`LIGHT / DEEP SLEEP`), deep ocean sleep-zone diagram, red-string corkboard mind-map.
- **Palette (Measured):** `#1e1618` / `#271e19` / `#1f120f` (deep moody browns/blacks), `#96572d` (warm tungsten wood glow), `#6b574b` (rug/walls).
- **Scene Map:**
  - `00:00–00:10` Overhead bulb establishing: tired blue-shirt thinker holding two steel balls over porcelain plates -> sudden wide-eye awake snap -> nod-off cycle -> overhead dizzying top-down spin (`"yourself"`).
  - `00:11–00:18` **X-Ray Anatomy Cutaway**: character turns translucent glowing cyan `#4db8ff` showing floating pink brain, glowing yellow spine nerve bolt, and bell icon! Ball drops -> **curved white soundwave shock rings** explode off plate!
  - `00:19–00:22` Close-up frustrated glare -> historical Edison parlor scene (`MENLO PARK LABORATORY` gold glow, bookshelves, phonograph).
  - `00:23–00:28` **Underwater Depth Metaphor**: `AWAKE` / `LIGHT SLEEP` / `DEEP SLEEP` / `???` ruler with sinking character & floating surreal props -> **cosmic glowing blue neuron-eye face zoom** (`HYPNAGOGIA`).
  - `00:29–00:30` Overhead corkboard red-string conspiracy map (`FISH`, `KEY`, `TEACUP`, `BOOT`, `GEAR`, `DUCK`, `TRUCK`, `MAGNET`, `BICYCLE`).
  - `00:31–00:39.1` **Elevator-floor frame-by-frame sequence**: brass scissor-gate opens behind chair as `SLEEP` / `DEEP SLEEP` floors drop past -> color temp shifts cool indigo -> balls crash with white shock-rings -> character bolts upright grinning holding finished `MAGNET CAR?` sketch!

---

## 3. Unified Visual DNA Rules (Cross-Corpus Invariants)

1. **The Golden Rule — 2D Characters Inside Rich 3D Ink-Outlined Worlds**
   - Never make characters 3D sphere/capsule mannequins. Characters are **flat 2D high-contrast ink-outlined cards** placed in 3D space with **real ground cast shadows**.
   - Never make the world flat 2D clip-art or untextured boxes. Backgrounds, architecture, vehicles, roads, terrain, ships, props, and interiors are **high-detail textured 3D geometry** wrapped with **subtle crisp dark ink edge outlines** (`1.5–3px` at `720×1280` / `2–4px` at `1080×1920`).
   - One intentional comedic exception: physical *dummy/decoy* objects pretending to be human (like V02's decoy head on a stick) may use 3D shaded volume specifically to joke against the 2D cast.

2. **Color & Lighting Drama**
   - **Time-of-day shifts carry story arcs** (Bright Noon → Magenta/Amber Sunset → Deep Indigo Night → Storm Blue-Grey with Rain/God-Rays). Never keep one flat neutral light across an entire 60s story.
   - **Always separate foreground subject from background** with warm key vs cool shadow bounce, subtle rim light, atmospheric haze on distant layers, and glossy specular glints on metal/glass/puddles/headlights.
   - **Ink color is deep warm/cool charcoal `#171313`–`#1c181d`**, never washed-out grey and rarely harsh digital `#000000` on lit interiors.

3. **Typography Rules (Pixel-Measured Across Corpus)**
   - **Subtitle text:** 1–3 words per beat, bold geometric/rounded sans-serif (`Montserrat ExtraBold` / `Inter Black` / `Poppins ExtraBold`), pure white `#FFFFFF`, heavy black stroke (`5–7px` at `720×1280`, `8–10px` at `1080×1920`), crisp subtle dark drop shadow, **NO background box/pill**.
   - **Exact vertical placement:** Center Y at **`70.3%`** of frame height (`68.9%–72.3%` safe band = `y=882..926px` at `720×1280`, `y=1323..1389px` at `1080×1920`).
   - **Diegetic in-world text only** for signs, labels, props, and metaphors (`HOT SHOT`, `SURE THING MINE`, `DAYS SINCE LAST CRASH`, `STORM OIL`, `POWDER`, `OPEN`, `REC 54 MPH`, `HYPNAGOGIA`).

4. **Camera, Motion & Transition Grammar**
   - **Zero dead static shots.** Even during dialogue/hold beats, apply a subtle push-in, gentle orbital drift, or handheld micro-sway (`0.5–2%` scale / `1–3°` yaw).
   - **Continuous camera choreography over hard cuts:** whip-pans, dolly push-ins through hatches/windows, crane aerial reveals, top-down spins, and cross-section cutaways stitch scenes seamlessly.
   - **Action clarity:** 2–3 frame curved white motion smear arcs on fast arm swings, radial black impact lines on hard hits, white concentric soundwave arcs on crashes/rings, instant **1-frame pop-swap** facial expressions (no slow morphing).

5. **Audio / SFX / Pacing Spec**
   - Target mastered loudness **`-16.8 dB` mean RMS (`-1.7` to `-3.0 dB` true peak)**; **zero dead silence gaps (`>0.3s` below `-35 dB`)**.
   - Every visual punch/swap gets a subtle synced SFX cue (pop/whoosh on whip-pan & smear swing, mechanical clack/ding on counters, splinter/crash on impacts, hiss on steam puffs, rain/wind/engine/ocean bed underneath).
   - Narration-first timing: align every shot beat, caption swap, and facial reaction pop to the **exact MP3 word timestamps**.

---

## 4. Strict Pre-Render Rules Checklist

- [ ] **Format Lock:** `9:16` vertical (`1080×1920` or `720×1280`), `30 fps`, H.264 + AAC 44.1 kHz stereo.
- [ ] **No 3D Mannequins:** All human/story characters are crisp 2D stickman-bean cards with thick `#181417` outlines, flat clothing linework, noodle arms, stick legs, and oversized white/cream oval heads (`~1.08:1` W:H).
- [ ] **Ground Contact Shadows:** Every grounded 2D character casts a visible soft directional shadow onto the 3D floor/sidewalk/deck beneath their feet.
- [ ] **No Untextured Boxes:** Every building, road, vehicle, tree, rock, plank, prop, and ground surface has real procedural/PBR texture detail (grain, seams, bricks, burlap, rivets, gravel, asphalt noise) + subtle dark ink edge outlines.
- [ ] **Atmospheric Depth:** Foreground + midground + background clearly separated with distance fog/haze and dynamic key/fill/rim lighting.
- [ ] **Exact Subtitle Zone:** 1–3 word white bold captions with heavy black outline centered at `~70.3%` vertical height; zero background pill; zero clipping/overlap with bottom UI.
- [ ] **Living Camera:** No static locked camera > 2 seconds without subtle push/drift/orbit; at least 1 aerial/establishing, 1 macro prop insert, and 1 visual metaphor cutaway per 60s script.
- [ ] **Pop-Swap Expressions:** Facial expressions snap cleanly on narration beats with at least 3 distinct expressions per main character + contextual stickers (sweat drop, steam puffs, motion smear, radial impact lines, soundwave arcs).
- [ ] **Color & Mood Arc:** At least 1 lighting/palette shift if the story shifts time, danger, reveal, or flashback.
- [ ] **Audio Mastering:** Zero silent gaps > 0.3s; voiceover crisp and centered; final mixed loudness near `-16.8 dB` mean / `≤ -1.7 dB` peak.
- [ ] **Zero Future Spoilers:** Every shot visualizes the *current* narration sentence only; recurring character silhouettes, outfits, hats, and props stay identical across shots.
