samples({
  amen: 'amen-break_140bpm.wav',
  bongo: 'bongo-break_140bpm.wav',
  chopper: 'chopper_140bpm.wav',
  glitch: 'glitch-minimal_140bpm.wav',
  vintage: 'vintage-break_140bpm.wav',
}, 'https://raw.githubusercontent.com/kapilan-naidu/kapi-livecode/main/samples/breaks/')

setcpm(130/4)

// PERCS

$: s("amen").splice(16, "[3 1 2 14 4 5 7 6 ~ 1 12 10 11 0 15 15]/2")
  .gain(1.5).hpf(150)
  .degradeBy(.2)
  .orbit(2)

// Kick

$: s("bd*4").bank("ace")
  .gain(1).dec(0.35).lpf(100)
  .duckorbit(2).duckattack(.2).duckdepth(.25)

$: s("bd*4").bank("tr909")
  .gain(0.7).hpf(150)

// Hats

$: s("[~ oh]*4").bank("ace")
  .gain(.45).hpf(6000).dec(.15)

$: s("hh*16").bank("tr909")
  .gain("[.4 .15 .25 .15]*4")
  .dec(rand.range(.03,.09))
  .degradeBy(rand.range(.3,.6).segment(1))
  .pan(rand.range(.35,.65))
  .hpf(7000)

// Clap
$: s("~ cp ~ cp").bank("rolandr8")
  .gain(.8).room(.3).hpf(300)

// Snare
$: s("~ sd ~ sd").bank("tr909")
  .gain(.45).hpf(200).room(.4)

$: s("sd*16").bank("tr909")
  .degradeBy(.92)
  .gain(rand.range(.1,.25))
  .pan(rand)

// Fill
$: s("sd*16").bank("tr909")
  .gain(saw.range(.1,.7))
  .mask("<0 0 0 0 0 0 0 1?>")

// BASS

const roots = "<c2 c2 ab1 bb1>"   // 4-cycle root movement in C minor

// variations
const A = note(roots).struct("~ ~ x ~ ~ ~ x x ~ ~ x ~ ~ x x ~")           // offbeat + pickups
const B = note(roots).struct("x ~ x x ~ x ~ x x ~ x ~ x ~ x x")           // busier, rolling
const C = note(roots).struct("x ~ ~ ~ ~ ~ x ~ ~ ~ ~ ~ x ~ ~ ~")           // sparse sub
const D = note(roots).struct("[~ x]*8")                                   // 16th offbeat roll
const E = note(roots).struct("~ ~ x ~ ~ ~ x ~ ~ ~ x ~ ~ ~ x ~")           // plain offbeat 8ths
const F = note(roots).struct("~ x ~ x ~ x ~ x ~ x ~ x ~ x ~ x")           // offbeat 16ths
const G = note(roots).struct("~ ~ x ~ ~ x ~ ~ x ~ ~ x ~ ~ x ~")           // 3-step shuffle
const H = note(roots).struct("~ x x ~ ~ x x ~ ~ x x ~ ~ x x ~")           // paired 16ths
const I = note(roots).struct("~ ~ x ~ [x x] ~ x ~ ~ ~ x ~ [x x] ~ x ~")   // double-hit flams
const J = note(roots).struct("x ~ x x ~ x x ~ x ~ x x ~ x x ~")           // dense roll
const K = note(roots).struct("x x ~ x ~ ~ x ~ x x ~ x ~ ~ x ~")           // skippy
const L = note(roots).struct("x ~ x ~ ~ x ~ ~ x ~ x ~ ~ x ~ ~")           // 2 + 3 groove
const M = note(roots).struct("x ~ ~ x ~ ~ x ~ ~ x ~ ~ x ~ ~ ~")           // tresillo
const N = note(roots).struct("x ~ ~ ~ ~ ~ ~ ~ x ~ ~ ~ ~ ~ x ~")           // minimal
const O = note(roots).struct("x ~ x ~ x ~ x ~ x x x x x x x x")           // turnaround

const bassline = E

// Mid Bass
$: bassline
  .s("tri")
  .attack(.003).decay(.14).sustain(0)
  .lpf(sine.range(300,1400).slow(32)).lpq(8)
  .shape(.3)
  .sometimesBy(.15, x=>x.add(note(12)))
  .gain(1.5).orbit(2)

// Sub Bass
$: bassline.add(note(-12))
  .s("sine").attack(.005).decay(.2).sustain(.2)
  .lpf(120).gain(1.2).orbit(2)
