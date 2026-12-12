<a id="top"></a>
<p align="center">
  <img src="assets/travers-wireframe.svg" width="100%" alt="Travers · Developer in Australia · Graphics, games and automation">
</p>

<p align="center">
  <a href="#graphics"><b>Graphics</b></a> ·
  <a href="#games"><b>Games</b></a> ·
  <a href="#systems"><b>Systems</b></a> ·
  <a href="#automation"><b>M365</b></a> ·
  <a href="#studio"><b>Studio</b></a>
</p>

I’m Travers. I build **real-time interfaces in C++**, make games and automate work that gets in the way of making things.

Sometimes that means saving a fraction of a millisecond per frame. Sometimes it means getting an announcement into Teams without asking everyone to keep another tab open. And sometimes it means working out how a dinosaur should react when it loses sight of you.

Most of my repositories are private. Here’s a look inside the projects, with a few design decisions, measurements and things I’m still testing.

<a id="graphics"></a>

## Graphics & VR

### NovaGui · One interface across five renderers

I kept rebuilding the same menus for different projects, so I wrote an immediate-mode GUI library in **C++17**. More than 50 projects now share NovaGui’s layout, animation, input and profile code. The same interface can render through DirectX 9, 11 and 12, OpenGL or Vulkan.

[![NovaGui Slate design study with a settings panel, live preview and frame-time readout](assets/novagui.png)](https://github.com/Travers9483/Travers9483/blob/main/assets/novagui.png)

*Slate design study. I wanted the settings, their visual effect and the cost of drawing them in the same view.*

**A bug that turned into a performance win.** NovaGui checks whether a frame has changed so it can skip redundant drawing. I found a case where the vertices stayed the same but the triangles connected them differently. The image changed and the renderer missed it.

I added the missing index data and made the comparison process four blocks at once on supported CPUs. Even with the extra data, the dense triangle test went from **841.3 to 616.7 microseconds per frame**.

![Median CPU time across nine runs per revision. Triangles took 26.7% less time and signed distance field shapes took 22.8% less.](assets/frame-times.svg)

These are headless CPU measurements on one PC. [Read the benchmark, including the tests that barely moved →](notes/frame-comparison.md)

<details>
<summary><b>Inside NovaGui · Text, input and large lists</b></summary>

- **Large lists.** In a 10,000-row test, the list clipper submitted just 15 visible rows per frame.
- **Text.** A single-channel font atlas stores glyph coverage. The library adds missing glyphs on demand, and the shared menu supports 12 languages.
- **Input.** I use the same settings model for keyboard shortcuts, mouse buttons and controller bindings. A profile keeps its bindings and collapsed sections between sessions.
- **Regression tests.** I changed each of 48 triangle indices individually, then repeated an identical frame. Every edit had to trigger a redraw, and the repeat had to stay idle.

</details>

### OpenXR · Where should the interface live?

A menu should stay where I put it in the room. A wrist display should come with me. A marker above an object should stay attached to that object when I turn my head. I split those three jobs across OpenXR composition layers and use each eye’s pose and field of view for the current frame.

<details>
<summary><b>Follow a frame from the game to the headset</b></summary>
<p align="center">
  <img src="assets/vr.svg" width="560" alt="The headset compositor combines the game’s two eye views with a room panel, per-eye graphics and a controller-mounted wrist display.">
</p>
</details>

<a id="games"></a>

## Games & 3D

### Steal a Dinosaur · Roblox and Luau

The easy part is picking up a dinosaur. The hard part is getting it home while something much larger is looking for you.

I’ve built seven maze-like biomes around that trip back to safety. A swinging vine can cut across a long route, a cave can break a pursuit, and a collapsing bridge can make the shortest route a gamble. Each biome has its own guardian.

<details>
<summary><b>What happens when the guardian loses you?</b></summary>

I split the behaviour into states including patrol, stalk, chase, lunge, sniff and search. A guardian searching near a cave entrance poses a different problem from one sprinting straight at you.

I’m working on how the animation follows those decisions. The animal has to turn smoothly between states and keep its hips grounded over uneven terrain. Back at the base, the focus shifts to pens, upgrades and which dinosaur to bring home next.

</details>

### Circle of Doom · Browser arena survival

A shrinking circle forces you to move just as the arena gets crowded. I built the game in JavaScript and HTML5 Canvas around short runs, a dash, upgrade choices and boss encounters. The practice mode below runs locally in a browser.

<p align="center">
  <a href="https://github.com/Travers9483/Travers9483/blob/main/assets/circle-practice.png"><img src="assets/circle-practice.png" width="720" alt="Circle of Doom practice run with a shrinking red boundary, a fading dash trail and ability cooldowns."></a>
</p>

The most interesting design problem came after the first run. I added guided practice and a seven-chapter progression system that rewards accumulated progress. Players can take a week off and come back without losing a streak.

### Character work · Blender, Python and Roblox Studio

On a separate armour project, I wanted the outfit to move with the player while keeping the original face controls. I kept the animated body underneath and made a separate visual layer follow the joints. The best test turned out to be watching where the sleeve ended as the wrist moved.

<details>
<summary><b>A mesh check I use before judging the result by eye</b></summary>

One source mesh contained a hood and two crests. A Python script separated the triangles into three groups. I counted **416 + 512 + 327 = 1,255** faces, matching the original.

That proved the split accounted for every face. It couldn’t tell me whether the collar seam would open during movement. I kept the intact skin in the playable version while I worked through the seam and bone weights.

</details>

<a id="systems"></a>

## Windows, reverse engineering & developer tools

I’m interested in how software behaves once it’s running. I use C++, Python, IDA Pro, Ghidra and x64dbg to follow a problem from what I can see on screen back to the code responsible.

- **NovaWall.** I paired Windows Filtering Platform rules with a NovaGui panel so I could see which applications were trying to connect and decide what to allow per app.
- **Shared game framework.** Across six related games, I separated the common menus, profiles and input handling from the parts specific to each title.
- **Engine research.** I keep reusable notes on Unreal, CryEngine, Frostbite, Decima and RAGE. Findings that apply to only one game stay with that project.
- **MCP integrations.** My TypeScript server for the Model Context Protocol groups hundreds of desktop tool operations by task. A session can load just the tools it needs, which cuts the amount of setup data sent with each request.

<details>
<summary><b>How I check my research</b></summary>

I write down what I observed, how I reproduced it and what could disprove it. Where possible I check a second independent example before treating a pattern as reusable.

My notes distinguish between a successful build, a behaviour I’ve observed in a running application and an idea that still needs a test. That distinction matters when I pick a project back up after an update.

</details>

<a id="automation"></a>

## Microsoft 365 & workflow automation

### SharePoint Alert Publisher

I wanted someone to write an announcement once and have the reader land on the right page in Teams. I built a Power Apps canvas app and connected it to a Power Automate flow.

![Power Apps composes the alert, Power Automate sends it, and the reader opens the SharePoint page from Teams Activity.](assets/alert-flow.svg)

The prototype sends a notification to the **Teams Activity feed**. Clicking it opens the relevant SharePoint page inside Teams. The sender gets confirmation or a visible error. I tested the full flow with synthetic data.

For a separate **SharePoint Framework web part**, I made an HTML template load from a document library and resize to its content. Editors can update the template in SharePoint without rebuilding the web part.

<a id="studio"></a>

## Web apps & creative tools

### Review Map NZ · Leaflet, Supabase and Netlify

How do you find a review when you remember the place but can’t remember who posted it? I put reviews on a Leaflet map, with video embeds, community ratings, social sign-in and a moderation panel backed by Supabase. I’ve also worked on a very specific version of that idea, a map dedicated to New Zealand mince and cheese pies.

### LinkForge · InDesign and Photoshop

I wrote an ExtendScript tool for a repetitive InDesign job. It sends linked images to Photoshop for resizing and colour conversion, relinks the results and restores the framing. If one photo appears in ten frames, Photoshop processes it once.

![LinkForge example. One landscape image goes through Photoshop once and returns to three differently sized frames in an InDesign layout.](assets/linkforge.svg)

### VEGAS Pro · Restoring hardware export

A render failed before the first frame. The preset dropdown was empty. I traced it to older VEGAS Pro versions requesting presets that newer NVIDIA drivers had retired, then built a C++ compatibility fix so I could keep hardware encoding.

---

### What I’m working on next

- **Frame pacing.** Measure the slowest 1% of frames while scrolling and switching tabs in NovaGui.
- **Character movement.** Check the armour fit through a wider range of poses, camera angles and respawns.
- **Game feel.** Make a guardian’s change from searching to chasing readable before it reaches the player.

I’m open to **Microsoft 365 development, internal tools and workflow automation**. I’m also happy to compare notes on graphics, VR, game systems and performance profiling.

[Back to the top ↑](#top)
