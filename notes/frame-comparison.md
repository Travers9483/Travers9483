[← Back to my profile](../README.md)

# How I caught a missed redraw in NovaGui

A renderer can save work by skipping a frame when the picture hasn’t changed. NovaGui makes that decision using a small fingerprint of the commands and geometry for each frame.

I found a case where that shortcut failed. Imagine four vertices at the corners of a square. Two triangles can fill the square. Change one index so a triangle uses the same corner twice and half the square disappears. The vertex buffer, vertex count and index count are all unchanged.

The old fingerprint missed that edit. I added the actual index data to the comparison.

## Paying for the extra data

Reading another buffer costs CPU time. The old loop also had a bottleneck because every step needed the result of the previous step. On x64 CPUs with AES-NI, I now process four independent 16-byte blocks at once, then combine the results. The CPU’s AES instructions mix the data here. I use the result only to decide when to redraw.

Small buffers and leftover bytes use a scalar loop. Machines without AES-NI use that loop for the whole buffer. Both paths include the index data.

## What changed in the benchmark?

I ran each revision nine times on the same Windows PC, alternating which one went first in each pair. The table shows the median of the nine run averages in microseconds of CPU time per frame. Lower is better.

| Workload | Before · rev 18 | After · rev 19 |
| --- | ---: | ---: |
| Dense scene, triangles | 841.30 | 616.70 |
| Same scene, signed distance field shapes | 576.60 | 445.30 |
| Open menu with 1,500 registered rows | 116.40 | 112.30 |
| Virtual list with 10,000 rows | 4.91 | 3.06 |
| Drawing 1,400 line segments | 14.60 | 14.74 |

The dense triangle workload took **26.7% less CPU time**. The small differences in menu and line drawing fell within the variation I saw between runs. The list improved by 1.85 µs, a small absolute saving even though the percentage looks large.

These headless measurements cover CPU work. They exclude GPU presentation and tell me nothing directly about in-game FPS. I checked correctness on the scalar path separately. Its performance on older CPUs is still an open question.

## How I checked the fix

I drew eight rectangles, then changed each of the 48 indices individually while keeping the vertices fixed. Each edit had to trigger a redraw. Repeating an identical frame had to leave the renderer idle. Both the default build and a build with AES-NI disabled passed all 213 benchmark checks.

My next test would record the slowest 1% of frames while scrolling and switching tabs. A quick average can hide a hitch that someone using the menu will feel.
