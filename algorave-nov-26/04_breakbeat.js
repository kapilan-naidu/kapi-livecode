samples({
  amen: 'amen-break_140bpm.wav',
  bongo: 'bongo-break_140bpm.wav',
  chopper: 'chopper_140bpm.wav',
  glitch: 'glitch-minimal_140bpm.wav',
  vintage: 'vintage-break_140bpm.wav',
}, 'https://raw.githubusercontent.com/kapilan-naidu/kapi-livecode/main/samples/breaks/')

setcpm(140/4)

// ===== LIBRARY =====
// amen
const am1 = "[0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15]/2"    // original
const am2 = "[0 ~ 2 3 ~ 5 6 7 8 ~ 10 11 ~ 13 14 15]/2"     // dropouts
const am3 = "[0 1 2 14 4 5 6 3 8 9 10 12 11 13 2 15]/2"    // rearranged hats
const am4 = "[[0|1|8] 3? 2 [4|12]? [0|1|5] 5? 6 [3|7|11] [8|9] 11? 10 [12|14] [13|1] [13|5]? [2|14] 15?]/2"   // chance
const am5 = "[0 [3|4]? 2 [3|7|11]? 1 [4|12] 6 [7|11]? 8 [3|12]? 10 [11|14]? 13 [4|7]? 2 [15|14]]/2"           // chance, rolling
const ap5  = "{0 3 2 4 9}%8"                                // poly 5
const ap13 = "{0 3 2 4 5 7 6 11 8 12 10 14 9}%8"            // poly 13

// bongo
const bo1 = "[0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15]/2"    // original
const bo2 = "[0 1 ~ 3 ~ 5 6 7 8 ~ 10 11 ~ 13 ~ 15]/2"      // dropouts
const bo3 = "[0 ~ 2 ~ 1 5 ~ 7 8 ~ 10 ~ 9 13 ~ 15]/2"       // shuffled
const bo4 = "[0 1? [2|4] 3? [5|13] ~ 6 [7|3]? 8 [9|1]? 10 11? [13|5] [12|14]? [10|6] 15]/2"   // chance
const bp7 = "{0 1 5 7 8 9 13}%8"                           // poly 7

// chopper
const ch1 = "[0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15]/2"    // original
const ch2 = "[0 ~ 2 3 ~ 5 ~ 7 8 ~ 10 11 ~ 13 ~ 15]/2"      // dropouts
const ch3 = "[~ 4 2 ~ 12 5 ~ 7 ~ 4 8 ~ 12 13 ~ 10]/2"      // rearranged
const ch4 = "[[0|5] ~ [2|8] 3? [4|12]? 5 ~ [7|3] [8|13] ~ [10|2] [11|3]? 12? [13|8] [14|10]? 15]/2"  // chance
const cp13 = "{2 3 5 7 8 10 11 12 13 14 0 4 6}%8"          // poly 13

// glitch
const gl1 = "[~ 1 ~ 3 ~ ~ 6 ~ ~ ~ 10 11 ~ ~ 14 ~]/2"       // sparse clicks
const gl2 = "[1 1 ~ 3 ~ 6 6 ~ 10 10 ~ 11 ~ 14 14 ~]/2"     // stutters
const gl3 = "[1 ~ 3 ~ 5 ~ 7 ~ 9 ~ 11 ~ 13 ~ 15 ~]/2"       // on-slice
const gl4 = "[~ [1|2] ~ 3? [5|11]? ~ [6|10] [7|2]? ~ [1|14]? [10|6] [11|13]? ~ [13|15] [14|6] ~]/2"  // chance
const gp11 = "{1 ~ 3 6 ~ 10 11 ~ 14 2 5}%8"                // poly 11

// vintage
const vi1 = "[~ 1 ~ 3 ~ 5 ~ 7 ~ 9 ~ 11 ~ 13 ~ 15]/2"       // offbeat hats
const vi2 = "[~ ~ 2 ~ ~ ~ 6 ~ ~ ~ 10 ~ ~ ~ 14 ~]/2"        // snares only
const vi3 = "[~ 1 ~ 3 2 5 ~ 7 ~ 9 ~ 11 6 13 ~ 15]/2"       // hats + snare pickups
const vi4 = "[[1|3] ~ [5|7]? [9|11] ~ [13|15]? [3|5] [2|6]? [1|9]? ~ [11|13] [10|14]? ~ [7|15] [6|10]? [15|13]]/2"  // chance
const vp5 = "{1 3 2 7 5}%8"                                // poly 5

// ikeda gates (16 steps per bar, odd lengths drift against the bar)
const p5  = "{x ~ x x ~}%16"
const p7  = "{x ~ x ~ x x ~}%16"
const p11 = "{x ~ ~ x ~ x ~ ~ x ~ ~}%16"
const p13 = "{x ~ ~ ~ x ~ ~ x ~ ~ ~ ~ x}%16"

// ikeda pitches
const dn1 = "{96 103 91 108 99 87 94}%16"
const dn2 = "{84 96 108 91 103}%16"

// ===== CONTROLS =====
const am = am4
const bo = bp7
const ch = cp13
const gl = gp11
const vi = vp5
const scl = "D3:dorian"

const dnotes = dn1
const dgate  = p7
const tgate  = p5
const pgate  = p13

const amOn = 1
const viOn = 1
const boOn = 1
const chOn = 1
const glOn = 1
const subOn   = 1
const cloudOn = 1
const blipOn  = 1
const dataOn  = 1
const tickOn  = 1
const pulseOn = 1

// ===== BREAKS =====
$: s("amen").splice(16, am)
  .gain(1.2).hpf(60)
  .mask(amOn)

$: s("vintage").splice(16, vi)
  .gain(.5).hpf(3500).degradeBy(.4)
  .mask("[1 | 0 | 1]/2").mask(viOn)

$: s("bongo").splice(16, bo)
  .gain(.7).hpf(200).lpf(5000).degradeBy(.5).pan(rand)
  .mask("[1 | 0]/2").mask(boOn)

$: s("chopper").splice(16, ch)
  .gain(.6).crush(6).hpf(400).degradeBy(.6)
  .mask("[0 | 1 | 0]/2").mask(chOn)

$: s("glitch").splice(16, gl)
  .gain(.6).hpf(500).degradeBy(.6).pan(rand)
  .delay(.4).delaytime(.321).delayfeedback(.5).room(.3)
  .mask("[0 | 1]/2").mask(glOn)

// ===== SUB =====
$: note("[d1 | d1 | f1 | c1]/2")
  .struct("[x ~ ~ ~ ~ ~ ~ ~ ~ ~ x? ~ ~ ~ ~ ~ x ~ ~ ~ ~ ~ ~ ~ ~ ~ x? ~ ~ ~ ~ ~]/2")
  .s("sine").attack(.005).decay(.4).sustain(.2)
  .lpf(120).gain(1.1).orbit(2)
  .mask(subOn)

// ===== GENERATIVE SYNTHS =====
$: n(irand(10).segment(2)).scale(scl)
  .add(note(12))
  .s("triangle")
  .attack(1).release(3)
  .lpf(perlin.range(800,4000).slow(8))
  .pan(rand)
  .room(.9).size(.9)
  .gain(.2).orbit(3)
  .mask(cloudOn)

$: n(irand(10).segment(16)).scale(scl)
  .add(note(24))
  .s("square")
  .attack(.003).decay(.1).sustain(0)
  .degradeBy(.85)
  .lpf(perlin.range(1500,6000).slow(5))
  .pan(rand)
  .delay(.5).delaytime(.321).delayfeedback(.55)
  .room(.4).gain(.18).orbit(4)
  .mask(blipOn)

// ===== IKEDA =====
$: note(dnotes).s("sine")
  .struct(dgate)
  .attack(.001).decay(.008).sustain(0)
  .pan("[0 1]*8")
  .gain(.25).orbit(5)
  .mask(dataOn)

$: s("white")
  .struct(tgate)
  .attack(.001).decay(.004).sustain(0)
  .hpf(6000).gain(.3).orbit(5)
  .mask(tickOn)

$: note("d1").s("sine")
  .struct(pgate)
  .attack(.001).decay(.15).sustain(0)
  .lpf(120).gain(1).orbit(2)
  .mask(pulseOn)
