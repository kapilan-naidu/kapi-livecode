samples({
  amen: 'amen-break_140bpm.wav',
  bongo: 'bongo-break_140bpm.wav',
  chopper: 'chopper_140bpm.wav',
  glitch: 'glitch-minimal_140bpm.wav',
  vintage: 'vintage-break_140bpm.wav',
}, 'https://raw.githubusercontent.com/kapilan-naidu/kapi-livecode/main/samples/breaks/')

samples({
  tvox: [
    'techy-g_min_130-01.wav',
    'techy-g_min_130-02.wav',
    'techy-g_min_130-03.wav',
  ]
}, 'https://raw.githubusercontent.com/kapilan-naidu/kapi-livecode/main/samples/g-min_techy-vox/')

setcpm(130/4)

// ===== LIBRARY =====
// bongo chops
const bg1 = "[0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15]/2"   // full loop
const bg2 = "[~ 1 ~ 3 ~ 5 ~ 7 ~ 9 ~ 11 ~ 13 ~ 15]/2"     // offbeat
const bg3 = "[0 ~ 2 ~ 1 5 ~ 7 8 ~ 10 ~ 9 13 ~ 15]/2"     // shuffled
const bg4 = "[0 1 ~ ~ 7 ~ 8 9 ~ ~ 15 ~ 0 ~ 9 ~]/2"       // sparse tonal

// vintage hats + snares
const vn1 = "[~ 1 ~ 3 ~ 5 ~ 7 ~ 9 ~ 11 ~ 13 ~ 15]/2"     // offbeat hats
const vn2 = "[1 ~ 3 ~ 5 ~ 7 ~ 9 ~ 11 ~ 13 ~ 15 ~]/2"     // on-slice hats
const vn3 = "[~ ~ 2 ~ ~ ~ 6 ~ ~ ~ 10 ~ ~ ~ 14 ~]/2"      // snares only
const vn4 = "[~ 1 ~ 3 2 5 ~ 7 ~ 9 ~ 11 6 13 ~ 15]/2"     // hats + snare pickups

// glitch chops
const gl1 = "[~ 1 ~ 3 ~ ~ 6 ~ ~ ~ 10 11 ~ ~ 14 ~]/2"     // sparse clicks
const gl2 = "[1 1 ~ 3 ~ 6 6 ~ 10 10 ~ 11 ~ 14 14 ~]/2"   // stutters
const gl3 = irand(16).segment(8)                         // random slices

// bass (2 bars, G minor)
const A = "[g2@2 ~ g3 ~ ~ g2 ~ ~ bb2@2 ~ d3 ~ g2 ~ ~ g2 ~ ~ g3 ~ f3@2 ~ ~ g2@2 ~ c3 ~ d3]/2"   // pops + approach notes
const B = "[g2 ~ ~ g2 ~ ~ ab2 g2 ~ ~ bb2 ~ g2 ~ ~ ~ ~ ~ d3 ~ ~ d3 ~ c3 ~ ~ bb2 ~ f2@2 g2@2]/2"   // chromatic Ab
const C = "[g2 g2 ~ g3 g2 ~ g2 ~ g2 g2 ~ bb2 g2 ~ d3 ~ g2 ~ g2 g3 ~ g2 f2 ~ g2 g2 ~ c3 ~ g2 eb3 ~]/2" // rolling 16ths
const D = "[g2@6 ~ ~ bb2@2 ~ ~ d3 ~ ~ ~ ~ ~ f2@3 ~ g2 ~ ~ c3@2 ~ ~ ~ bb2 ~]/2"   // long notes, dub
const E = "[g2 ~ ~ g2 ~ ~ g3 ~ ~ g2 ~ ~ bb2 ~ ~ ~ d3 ~ ~ c3 ~ ~ bb2 ~ ~ f2 ~ ~ g2 ~ ~ ~]/2"   // 3-3-3-3-4
const F = "[~ ~ g2 ~ ~ ~ g2 ~ ~ ~ bb2 ~ ~ ~ g2 ~ ~ ~ g2 ~ ~ ~ d3 ~ ~ ~ c3 ~ g2 f2 g2 ab2]/2"   // offbeat + turnaround

const acc0 = "1"
const acc1 = "[1.2 .6 .9 .6]*4"
const acc2 = "[1.2 .5 .8 .5 1 .5 .8 .5]*2"

const trans = "<0 -4 0 -2>/2"   // Gm -> Eb -> Gm -> F, 2 bars each

// organ progressions (2 bars per chord)
const Q1 = "<Gm9 Eb^7 Gm9 F9>/2"
const Q2 = "<Gm7 Eb^9 Gm7 F7>/2"
const Q3 = "<Gm9 Gm9 Gm9 Gm9>/2"   // static
const Q4 = "<Gm9 Eb^7 Bb^7 F9>/2"   // lifted
const Q5 = "<Gm Eb Gm F>/2"         // triads
const Q6 = "<Gm7 Eb Gm7 F>/2"       // 7ths on the minors
const Q7 = "<Gm7 Eb^7 Gm7 F6>/2"    // no 9ths

// stab rhythms
const S1 = "~ ~ x ~ ~ x ~ ~ ~ x ~ ~ x ~ ~ ~"   // off-kilter
const S2 = "x ~ ~ x ~ ~ x ~ ~ ~ x ~ ~ ~ ~ ~"   // 3-3-2
const S3 = "~ x ~ ~ ~ x ~ x ~ ~ ~ x ~ ~ x ~"   // skippy
const S4 = "~ ~ ~ ~ x ~ ~ ~ ~ ~ ~ ~ x ~ ~ ~"   // sparse offbeats
const S5 = "[~ ~ x ~ ~ x ~ ~ ~ x ~ ~ ~ ~ ~ ~ ~ ~ x ~ ~ ~ ~ x ~ ~ x x ~ ~ ~ ~]/2"   // 2-bar
const S6 = "[~ x ~ x ~ ~ x ~ ~ x ~ x ~ ~ x ~ ~ x ~ ~ x ~ ~ ~ ~ x ~ x [x x] ~ x ~]/2" // 2-bar rolling

// vox gates (8 steps per bar)
const vg1 = "1"                    // open
const vg2 = "1 1 0 1 1 0 1 1"      // 3-3-2 stutter
const vg3 = "1 0 1 0 1 0 1 0"      // half-time chop
const vg4 = "1 1 1 1 1 1 0 0"      // tail cut
const vg5 = "0 0 0 0 1 1 1 1"      // second half only

// ===== CONTROLS =====
// pickers
const perc   = bg2
const tops   = vn1
const snrs   = vn3
const gsrc   = "glitch"                 // or "chopper"
const gl     = gl1
const bs     = A
const acc    = acc2
const prog   = Q6
const rhy    = S5
const ovoice = "gm_percussive_organ"    // gm_drawbar_organ, gm_church_organ
const vgate  = vg1
const vsel   = irand(3)                 // new loop every 8 bars; 0-2 to lock
const rlen   = 16                       // riser length in bars

// on / off
const percOn  = 1
const topsOn  = 1
const kick    = 1
const hats    = 1
const clap    = 1
const glOn    = 1
const smallOn = 1
const bass    = 1
const stabs   = 1
const riser   = 0
const vocals  = 1

// ===== DRUMS =====
$: s("bongo").splice(16, perc)
  .gain(.9).hpf(200).degradeBy(.15).orbit(2)
  .mask(percOn)

$: s("vintage").splice(16, tops)
  .gain(.65).hpf(4000)
  .mask(topsOn)

$: s("vintage").splice(16, snrs)
  .gain(.5).hpf(250).room(.2)
  .mask(clap)

// kick
$: s("bd*4").bank("spacedrum")
  .gain(1).dec("<0.25 0.4 0.3 0.9>").lpf(100)
  .duckorbit(2).duckattack(.2).duckdepth(.3)
  .mask(kick)

$: s("<bd*4 bd*4 bd*4 [bd bd bd [bd [bd bd]]]>").bank("tr606")
  .gain(1).dec(.3).hpf(90).lpf(1000)
  .mask(kick)

$: s("<bd*4 bd*4 bd*4 [bd bd bd [bd? [bd bd]?]]>").bank("tr909")
  .gain(.45).dec(.08).hpf(350)
  .mask(kick)

// hats + clap
$: s("[~ oh]*4").bank("tr909").gain(.45).hpf(6000).dec(.12).mask(hats)

$: s("hh*16").bank("tr909")
  .gain("[.35 .15 .25 .15]*4")
  .dec(rand.range(.03,.08))
  .degradeBy(rand.range(.3,.6).segment(1))
  .pan(rand.range(.35,.65)).hpf(7000)
  .mask(hats)

$: s("<[~ cp ~ cp]!15 [[~ cp? cp ~ cp? cp? cp [cp cp?]?] | [~ cp [~ cp?] cp? [~ cp] cp? cp [cp? cp]]]>")
  .bank("dmx").gain(.5).room(.25).hpf(300).mask(clap)

// ===== TEXTURE =====
$: s(gsrc).splice(16, gl)
  .gain(.6).hpf(400)
  .degradeBy(.7)
  .pan(rand.range(.2,.8))
  .delay(.4).delaytime(.375).delayfeedback(.45)
  .room(.3)
  .mask("<0 0 0 1>")
  .mask(glOn)

$: s("sh*16").bank("linndrum")
  .gain("[.1 .3 .15 .35]*4")
  .degradeBy(.35)
  .pan(rand).hpf(5000).postgain(.4)
  .mask(smallOn)

$: s("~ ~ ~ rim ~ ~ rim? ~ ~ ~ rim? ~ ~ rim ~ ~").bank("tr909")
  .gain(.3).hpf(500).room(.2)
  .mask(smallOn)

$: s("~ ~ ~ ~ ~ ~ ~ cb? ~ ~ ~ ~ ~ ~ cb? ~").bank("tr808")
  .gain(.2).hpf(800)
  .delay(.3).delaytime(.375).delayfeedback(.4)
  .mask(smallOn)

// ===== BASS =====
const bassline = note(bs).add(note(trans))

$: bassline
  .s("z_triangle")
  .attack(.003).decay(.2).sustain(.35).release(.04)
  .lpf(sine.range(300,1800).slow(32)).lpq(8)
  .hpf(80).shape(.3)
  .gain(acc).postgain(1.5).orbit(2)
  .mask(bass)

$: bassline.add(note(-12))
  .s("sine").attack(.005).decay(.2).sustain(.3)
  .lpf(120).gain(1.1).orbit(2)
  .mask(bass)

$: bassline
  .s("sawtooth")
  .attack(.003).decay(.2).sustain(.5)
  .release(saw.range(.01,.3).slow(8))
  .lpf(sine.range(400,2400).slow(24)).lpq(6)
  .hpf(150).shape(.2)
  .gain(.5).orbit(2)
  .mask(bass)

// ===== ORGAN =====
$: chord(prog).anchor("d4").voicing().struct(rhy)
  .s(ovoice)
  .release(.08)
  .hpf(200).lpf(sine.range(1800,5000).slow(24))
  .delay(.1).delaytime(.375).delayfeedback(.35)
  .room(.35)
  .gain(.65).orbit(3)
  .mask(stabs)

// ===== RISER =====
$: s("white*16")
  .hpf(saw.range(300,9000).slow(rlen))
  .gain(saw.range(.02,.5).slow(rlen))
  .pan(sine.range(.3,.7).slow(3))
  .room(.5).size(.8)
  .orbit(4)
  .mask(riser)

// ===== VOX =====
$: s("tvox").n(vsel).chop(64).loopAt(8)
  .mask(vgate)
  .hpf(sine.range(250,1400).slow(24))
  .lpf(sine.range(4000,10000).slow(16))
  .pan(perlin.range(.1,.9))
  .sometimesBy(.2, x=>x.lpf(900))
  .delay(.4).delaytime(.2).delayfeedback(.5)
  .room(.6).size(.8)
  .gain(.4).orbit(5)
  .mask(vocals)
