// Run with node tools/artwork.mjs after changing the original artwork.
// Self-contained SVGs keep the embedded artwork available in GitHub image mode.
import { readFileSync, writeFileSync } from 'node:fs'
const asset = name => new URL('../assets/'+name, import.meta.url)
function artwork(file, width, height, title, css, drawing) {
  const bytes = readFileSync(asset(file)).toString('base64')
  const [name, ext] = file.split('.')
  writeFileSync(asset(name+'-motion.svg'), `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${title}">
<style>
@media (prefers-reduced-motion:reduce){.motion{display:none}}
@keyframes glow{0%,100%{opacity:.15}50%{opacity:.95}}
@keyframes stream{to{stroke-dashoffset:-100}}
.beam{stroke-dasharray:7 93;animation:stream 5s linear infinite}
${css}
</style>
<image width="${width}" height="${height}" xlink:href="data:image/${ext};base64,${bytes}"/>
<g class="motion">${drawing}</g>
</svg>\n`)
}
const glow = (name, color) => `<radialGradient id="${name}"><stop stop-color="${color}" stop-opacity=".56"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`
const beam = (path,color,w,delay) => `<path class="beam" d="${path}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" fill="none" pathLength="100" style="animation-delay:-${delay}s"/>`
const stars = [[592,136],[714,94],[820,156],[964,73],[1334,62],[1480,170],[1595,84],[1830,209],[442,181],[1139,121],[1002,180],[1379,160],[647,35],[1267,29],[1682,125]]
artwork('aurora.webp',2172,724,'Hi, I’m Travers. Reverse engineering and game tech.',`
@keyframes drift{from{opacity:.2;transform:translateX(-45px)}to{opacity:.8;transform:translateX(80px)}}
@keyframes meteor{0%,68%{opacity:0;transform:translate(0,0)}72%{opacity:1}84%,100%{opacity:0;transform:translate(-400px,142px)}}
.sky{animation:drift 6s ease-in-out infinite alternate}
.shooting{animation:meteor 10s linear infinite}`,`
<defs>${glow('teal','#00ffdc')}${glow('violet','#b65aff')}
<linearGradient id="streak"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<ellipse class="sky" cx="520" cy="132" rx="340" ry="126" fill="url(#teal)"/>
<ellipse class="sky" style="animation-delay:-6s" cx="1650" cy="172" rx="388" ry="154" fill="url(#violet)"/>
${stars.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path d="M0 -12L2 -2 11 0 2 2 0 12 -2 2 -11 0 -2 -2Z" fill="#e0fbff" style="animation:glow ${3+i%4}s ease-in-out -${i*.53}s infinite"/></g>`).join('\n')}
<path d="M1410 50l148 -52" class="shooting" stroke="url(#streak)" stroke-width="3" stroke-linecap="round"/>
${beam('M338 282H411V301H384V323H435V359H396V384H429','#b8ffff',4,1)}
${beam('M1752 280H1790V311H1850V345H1803V391H1748','#efc2ff',4,3)}
<ellipse cx="1090" cy="553" rx="210" ry="41" fill="url(#teal)" style="animation:glow 6s ease-in-out infinite"/>
${beam('M1162 522C1131 533 993 542 1068 553S1198 571 1065 585','#d2faff',4,2)}`)

artwork('openxr.webp',1536,1024,'OpenXR stereo views and headset',`
@keyframes reflect{0%,12%{transform:translateX(-350px)}76%,100%{transform:translateX(510px)}}
.reflection{animation:reflect 7s ease-in-out infinite}`,`
<defs>${glow('light','#5ccfff')}
<linearGradient id="sheen"><stop stop-color="#adddff" stop-opacity="0"/><stop offset=".56" stop-color="#c8ecff" stop-opacity=".25"/><stop offset="1" stop-color="#b6adff" stop-opacity="0"/></linearGradient>
<clipPath id="visor"><path d="M704 356Q749 317 952 327Q1132 322 1141 442Q1165 649 1009 651Q920 661 874 623Q802 537 776 606Q762 668 691 625Q623 495 704 356Z"/></clipPath></defs>
<g clip-path="url(#visor)"><path class="reflection" fill="url(#sheen)" d="M947 278h148L888 698H740Z"/></g>
${beam('M695 357Q740 318 956 322Q1127 324 1143 445Q1166 650 1006 653Q913 662 871 621','#a4faff',5,1)}
${beam('M582 582L291 695Q267 701 267 679V262Q267 237 287 244L563 339','#b9f6ff',4,1)}
${beam('M265 650L88 688Q66 692 66 671V266Q65 239 83 244L265 290','#b9f6ff',4,3)}
<ellipse cx="862" cy="810" rx="350" ry="68" fill="url(#light)" style="animation:glow 6s ease-in-out infinite"/>
<circle cx="1051" cy="615" r="18" fill="url(#light)" style="animation:glow 3s ease-in-out infinite"/>`)

artwork('novagui.png',900,604,'NovaGui Slate design study with animated illustrative telemetry',`
@keyframes scan{from{transform:translateY(0)}to{transform:translateY(81px)}}
@keyframes chart{to{transform:translateX(-144px)}}
@keyframes breathe{50%{transform:scale(.94)}}
.scan{animation:scan 2.4s ease-in-out infinite alternate}
.samples{animation:chart 4.5s linear infinite}
.focus{transform-origin:506px 295px;animation:breathe 4.8s ease-in-out infinite}`,`
<defs>${glow('lime','#d6fe98')}
<clipPath id="plot"><rect x="659" y="429" width="190" height="66"/></clipPath></defs>
<ellipse cx="716" cy="131" rx="78" ry="78" fill="url(#lime)" opacity=".28" style="animation:glow 8s ease-in-out infinite"/>
<circle cx="534" cy="106" r="9" fill="url(#lime)" style="animation:glow 2.7s ease-in-out infinite"/>
<path d="M476 255h61" stroke="#d6fe98" stroke-width="2" opacity=".78" class="scan"/>
<path class="focus" d="M479 258v-9h10M524 249h10v9M479 331v9h10M524 340h10v-9" stroke="#ffc073" stroke-width="2" fill="none"/>
<rect x="649" y="408" width="209" height="98" rx="7" fill="#101716" stroke="#425248"/>
<text x="660" y="426" fill="#c5dbba" font-family="monospace" font-size="11">FRAME TIME  /  SAMPLE</text>
<path d="M659 445H849M659 464H849M659 483H849" stroke="#304336"/>
<g clip-path="url(#plot)"><path class="samples" d="M659 468${'l12 -7 12 4 12 -13 12 17 12 -3 12 8 12 -11 12 4 12 -22 12 29 12 -9 12 3'.repeat(3)}" fill="none" stroke="#c1ee8e" stroke-width="2.6"/></g>`)


// Browsers may ignore the OS preference inside an SVG loaded as an image.
// The README selects static copies with <picture> in that case.
import { mkdirSync } from 'node:fs'
mkdirSync(asset('still'), { recursive:true })
const markdown = readFileSync(new URL('../README.md', import.meta.url),'utf8')
for (const [,name] of markdown.matchAll(/srcset="assets\/still\/([^"]+\.svg)"/g)) {
  const still = readFileSync(asset(name),'utf8')
    .replace(/<animate\b[^>]*\/>/g,'')
    .replace(/<style>/,'<style>*{animation:none!important;transition:none!important}')
  writeFileSync(asset('still/'+name),still)
}
