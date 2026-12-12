<p align="center">
  <img src="assets/banner.svg" width="100%" alt="Hi, I’m Travers, a developer based in Australia.">
</p>

I build **C++ interfaces, game tools and Microsoft 365 automations**. I like figuring out why a frame takes too long, how a game engine draws a scene, or why someone needs five apps to send one announcement.

Most of my code lives in private repositories. Here are a few problems I’ve worked through.

## NovaGui · One interface, five renderers

I built NovaGui because I kept writing the same menu for different projects. More than 50 now share one C++17 library for layout, animation, input and profiles. It renders through **DirectX 9, 11 and 12, OpenGL and Vulkan**.

<p align="center">
  <img src="assets/novagui.png" width="88%" alt="NovaGui Slate design study showing a settings panel beside a live preview and frame-time readout.">
</p>

**When can the renderer safely skip a frame?** Two frames can have identical vertices and still draw different shapes if the triangles connect those vertices differently. I fixed that blind spot and sped up the comparison by processing four blocks at once on supported CPUs.

In my dense triangle benchmark, median CPU time per frame fell from **841 to 617 µs**. That’s 27% less CPU time in this test. [See the measurements and what I tested](notes/frame-comparison.md).

## Beyond the desktop

**OpenXR** · I took the same interface into VR. The menu floats in the room, a smaller display follows the wrist, and each eye gets its own view. The tricky part was keeping a marker attached to the same point in the world as the player turns their head.

**Roblox and Blender** · I’m working on a dinosaur game where you have to get your catch home before something bigger catches you. In a separate character project, I’m making layered armour follow an animated rig without losing facial movement. Getting a sleeve to meet a moving wrist is a surprisingly good test.

<details>
<summary>See how the OpenXR layers fit together</summary>

<img src="assets/vr.svg" width="560" alt="The headset compositor combines the game’s two eye views with a room panel, per-eye graphics and a wrist display.">

</details>

## Tools that save a few steps

| Project | What it does |
| --- | --- |
| **SharePoint Alert Publisher** | A Power Apps prototype sends a Teams activity notification through Power Automate. Clicking the alert opens the relevant SharePoint page inside Teams. |
| **LinkForge** | Sends linked InDesign images to Photoshop for batch processing, then relinks them and restores the framing. |
| **VEGAS NVENC fix** | Restores hardware export in older versions of VEGAS Pro after an NVIDIA driver change broke the encoder presets. |
| **Review Map** | Puts community reviews on a Leaflet map, with Supabase handling accounts and moderation data. |
| **NovaWall** | A Windows firewall project that pairs per-application network rules with a NovaGui interface. |

## Under the hood

I use **reverse engineering** to understand Windows software and game engines. I keep notes on what I observed, what I could reproduce and what still needs testing. I also build **Model Context Protocol (MCP)** integrations so I can reuse the same analysis workflow across different desktop tools.

I’m open to **Microsoft 365 development, internal tools and workflow automation**. I’m also happy to compare notes on real-time graphics, VR and performance profiling.
