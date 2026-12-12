[← Back to my profile](../README.md)

# Six games, one engine family

When I started comparing six games built on Volition’s CTG engine, I wanted to know how much of my C++ tooling could travel between titles. A shared engine name gave me a place to start. I still had to check which assumptions held in each game.

![A common interface and six game adapters across three combinations of CPU architecture and graphics API](../assets/shared-core.svg)

## Where the comparison got interesting

| Title | Windows build I worked with | Renderer |
| --- | --- | --- |
| Saints Row 2 | x86 | DirectX 9 |
| Saints Row: The Third | x86 | DirectX 11 |
| Saints Row: The Third Remastered | x64 | DirectX 11 |
| Saints Row IV | x64 | DirectX 11 |
| Gat out of Hell | x86 | DirectX 11 |
| Saints Row (2022) | x64 | DirectX 11 |

The original and remastered editions of *The Third* make a useful pair. Both builds use DirectX 11, but one is 32-bit and the other is 64-bit. A rendering test could pass on both while an assumption about the size of an address failed on one.

*Saints Row 2* and the original *The Third* give me the opposite comparison. Both are 32-bit builds, but they use different graphics APIs. I can ask the same question about a menu or visualisation and check how each renderer handles it.

These pairs help me narrow down what to investigate. Plenty of other things changed between releases, so the comparison alone doesn’t establish a cause.

## What I kept together

The shared core owns menus, profiles, input bindings and the common diagnostics. A small adapter for each game describes what that build supports. If a feature doesn’t exist in a particular title, I can leave its controls out of that interface without maintaining six copies of the menu.

I also keep two kinds of notes. The engine guide holds a pattern I’ve seen in more than one example. A title record holds observations tied to a particular build, including anything I still need to verify.

## What counts as evidence?

For a behaviour I’m investigating, I record the build, what I expected, what I saw and a second case that could prove my explanation wrong. I separate a successful compile from a runtime observation. If I only tested one renderer, the other renderers stay marked as untested.

That last detail saves me time after an update. I can return to a specific comparison and check whether the original explanation still fits.
