<div align="center">

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/aurora.webp"><img src="assets/aurora-motion.svg" width="100%" alt="Hi, I’m Travers. Reverse engineering and game tech."></picture>

<br>

I’m an Australian developer focused on **reverse engineering games and Windows software**. I study compiled code, follow what happens at runtime and build C++ tools to make the results visible.

Most of my research is private. Here’s how it translates into engine documentation, modding tools, compatibility fixes and real-time graphics.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="assets/still/overview-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/still/overview.svg">
  <source media="(max-width: 600px)" srcset="assets/overview-mobile.svg">
  <img src="assets/overview.svg" width="100%" alt="Eight engine guides, 16 research playbook chapters, six games sharing one core, 50+ NovaGui projects and five rendering backends.">
</picture>

### <picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/icon-research.svg"><img src="assets/icon-research.svg" width="26" height="26" align="absmiddle" alt=""></picture> Reverse engineering & game systems

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="assets/still/disciplines-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/still/disciplines.svg">
  <source media="(max-width: 600px)" srcset="assets/disciplines-mobile.svg">
  <img src="assets/disciplines.svg" width="100%" alt="Binary analysis, engine research, runtime debugging, 3D data, Windows compatibility, research tooling, graphics and validation.">
</picture>

### <picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/icon-featured.svg"><img src="assets/icon-featured.svg" width="26" height="26" align="absmiddle" alt=""></picture> Featured research & tools

</div>

<table>
<tr>
<td width="50%" align="center"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/shared-core.svg"><img src="assets/shared-core.svg" width="100%" alt="Six games spanning x86 and x64, DirectX 9 and 11, connected to one shared C++ framework."></picture></td>
<td width="50%" valign="middle">

#### One engine family, six games

How much of a game tool can survive a change of renderer, CPU architecture or engine generation?

I compared six titles built on **Volition’s CTG engine**, from 32-bit DirectX 9 to 64-bit DirectX 11. I kept the differences in each game’s own adapter. Menus, profiles, keybinds and diagnostics live in one shared C++ core.

[Read the engineering field note →](notes/engine-research.md)

</td>
</tr>
<tr>
<td align="center"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/mcp.svg"><img src="assets/mcp.svg" width="100%" alt="Diagram of my MCP server connecting a client to desktop analysis tools."></picture></td>
<td valign="middle">

#### A workbench for reverse engineering

I use **IDA Pro and Ghidra** to study compiled code and **x64dbg** to compare my interpretation with what the program actually does.

My TypeScript MCP server brings those tools into one workflow. With hundreds of operations available, I group them by task so each session loads only the descriptions it needs.

</td>
</tr>
<tr>
<td align="center"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/novagui.png"><img src="assets/novagui-motion.svg" width="100%" alt="NovaGui Slate design study with a live preview and frame budget."></picture></td>
<td valign="middle">

#### NovaGui · Making research visible

I built my own **C++17 immediate-mode GUI** to put controls, live data and diagnostics beside the behaviour I’m studying. More than 50 projects share it across DirectX 9, 11 and 12, OpenGL and Vulkan.

A recent redraw fix cut CPU time by **26.7%** in my dense triangle benchmark.

[Read the performance notes →](notes/frame-comparison.md)

</td>
</tr>
<tr>
<td align="center"><picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/openxr.webp"><img src="assets/openxr-motion.svg" width="100%" alt="Concept illustration of a VR headset with separate views for the left and right eye."></picture></td>
<td valign="middle">

#### Inside the OpenXR frame

A menu should stay where I put it in the room. A wrist display should come with me. A marker should stay on an object when I turn my head.

I use **OpenXR composition layers** for each job, matching the pose and field of view of each eye on every frame.

[See the layer diagram →](assets/vr.svg)

</td>
</tr>
</table>

### <picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/icon-notes.svg"><img src="assets/icon-notes.svg" width="26" height="26" align="absmiddle" alt=""></picture> Field notes

**Engine research.** I keep separate guides for Unreal Engine 4 and 5, Frostbite, 4A, CryEngine, Decima, Saber Swarm, Volition CTG and Rockstar RAGE. I use them to compare how engines organise objects, animate characters and turn world coordinates into what you see on screen.

**A Windows compatibility case.** VEGAS Pro failed to export a video before it drew the first frame. The clue was an empty preset dropdown. I traced the failure to older versions asking for encoder presets that newer NVIDIA drivers had retired, then built a C++ compatibility fix to restore hardware export.

**How I verify a finding.** I keep the behaviour I observed separate from my explanation for it. Before adding a pattern to the shared playbook, I check a second example and record what would disprove it. After an update, those notes give me a specific test to repeat.

<details>
<summary><b>📊 Inside the NovaGui benchmark</b></summary>

Two frames can use the same vertices but draw different shapes if the triangles connect those vertices differently. I added the index data to NovaGui’s frame comparison and processed four blocks at once on supported CPUs.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/frame-times.svg"><img src="assets/frame-times.svg" width="100%" alt="CPU time per frame fell from 841.3 to 616.7 microseconds for triangles and 576.6 to 445.3 microseconds for SDF shapes."></picture>

These are median CPU timings across nine runs per version on one PC. The benchmark excludes GPU presentation. [Full measurements and regression checks](notes/frame-comparison.md)

</details>

<div align="center">

### <picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/icon-projects.svg"><img src="assets/icon-projects.svg" width="26" height="26" align="absmiddle" alt=""></picture> Beyond reverse engineering

</div>

<table>
<tr>
<td width="50%" valign="top">

#### SharePoint Alert Publisher

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/alert-flow.svg"><img src="assets/alert-flow.svg" width="100%" alt="Power Apps to Power Automate to Teams to SharePoint."></picture>

My Power Apps prototype sends an announcement to Teams Activity through Power Automate. Selecting it opens the SharePoint page inside Teams. I tested the full flow with synthetic data.

</td>
<td width="50%" valign="top">

#### LinkForge

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/linkforge.svg"><img src="assets/linkforge.svg" width="100%" alt="One Photoshop export serves three InDesign placements."></picture>

An ExtendScript tool that takes linked InDesign images through Photoshop, then relinks them and restores the framing. A photo used in ten frames only needs processing once.

</td>
</tr>
<tr>
<td width="50%" valign="top">

#### NovaWall

A Windows firewall utility with a NovaGui interface. I use **Windows Filtering Platform** rules to show which programs are trying to connect and control access per application.

</td>
<td width="50%" valign="top">

#### SharePoint web parts

An SPFx component loads a template from a document library and resizes to its content. Editors can update the page without rebuilding the component.

</td>
</tr>
</table>

<div align="center">

### <picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/icon-tech.svg"><img src="assets/icon-tech.svg" width="26" height="26" align="absmiddle" alt=""></picture> Tech I use

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="assets/still/tech-stack-mobile.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/still/tech-stack.svg">
  <source media="(max-width: 600px)" srcset="assets/tech-stack-mobile.svg">
  <img src="assets/tech-stack.svg" width="100%" alt="Reverse engineering, binary analysis, game engines, Windows, graphics, programming, developer tools, web, Microsoft 365 and creative software. Full text list below.">
</picture>

</div>

<details>
<summary><b>Tech stack in plain text</b></summary>

- **Reverse engineering** — IDA Pro, Ghidra, x64dbg, Cheat Engine, ReClass.NET, Process Hacker
- **Binary analysis** — x86, x64, Assembly, PE files, PDB symbols, Disassembly, Decompilation
- **Network diagnostics** — Wireshark, Fiddler, HTTP Debugger
- **Game engines** — Unreal Engine 4 & 5, Unity, Frostbite, 4A Engine, CryEngine, Decima, Saber Swarm, Volition CTG, RAGE
- **Native development** — C++17, C#, Win32, MSVC, Windows SDK, Windows Filtering Platform
- **Graphics & VR** — DirectX 9 / 11 / 12, DXGI, OpenGL, Vulkan, OpenXR, HLSL, DirectComposition, NovaGui
- **Input & devices** — XInput, DirectInput, HID, Keyboard & mouse, Gamepads, VR controllers
- **Scripting** — Python, PowerShell, Lua, Luau, Batch, ExtendScript
- **Developer tools** — Visual Studio, VS Code, Git, GitHub CLI, npm, Playwright
- **Tool integration** — MCP SDK, TypeScript, Node.js, Zod, JSON, Command-line tools
- **Web interfaces** — HTML, CSS, JavaScript, React, Vite, SVG, Canvas, Leaflet
- **Data & hosting** — SQL, Supabase, PostgreSQL, Netlify, Cloudflare D1, Drizzle ORM
- **Microsoft 365** — SharePoint, SPFx, Teams, Power Apps, Power Fx, Power Automate, Microsoft Graph, Entra ID
- **3D & creative** — Blender, Roblox Studio, Photoshop, InDesign, After Effects
- **Video & capture** — VEGAS Pro, OBS Studio, NVIDIA NVENC
- **Exploring** — DirectX 12 internals, Model geometry, id Tech, Dunia, Source

</details>

<div align="center">

### <picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/icon-now.svg"><img src="assets/icon-now.svg" width="26" height="26" align="absmiddle" alt=""></picture> Right now

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/in-progress.svg"><img src="assets/in-progress.svg" width="100%" alt="Engine comparisons, runtime validation, MCP workflows, frame profiling and VR rendering."></picture>

</div>

<table>
<tr>
<td width="50%" valign="top">

### <picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/icon-method.svg"><img src="assets/icon-method.svg" width="26" height="26" align="absmiddle" alt=""></picture> How I work

I prototype quickly, then check the result in the running application. I keep notes on what I observed, how to reproduce it and what still needs testing. When a finding looks reusable, I try it on a second independent example.

</td>
<td width="50%" valign="top">

### <picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/icon-open.svg"><img src="assets/icon-open.svg" width="26" height="26" align="absmiddle" alt=""></picture> Open to

**Reverse engineering, C++ developer tools, software compatibility and real-time graphics.**

I’m also interested in VR, game systems, Microsoft 365 and workflow automation.

</td>
</tr>
</table>

<p align="center">
  <picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/still/footer.svg"><img src="assets/footer.svg" width="100%" alt="Thanks for stopping by."></picture>
</p>
