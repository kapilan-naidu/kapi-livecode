samples({
  amen: 'amen-break_140bpm.wav',
  bongo: 'bongo-break_140bpm.wav',
  chopper: 'chopper_140bpm.wav',
  glitch: 'glitch-minimal_140bpm.wav',
  vintage: 'vintage-break_140bpm.wav',
}, 'https://raw.githubusercontent.com/kapilan-naidu/kapi-livecode/main/samples/breaks/')

samples({
  vox: [
    'housey-c_min_130-01.wav',
    'housey-c_min_130-02.wav',
    'housey-c_min_130-03.wav',
    'housey-c_min_130-04.wav',
  ]
}, 'https://raw.githubusercontent.com/kapilan-naidu/kapi-livecode/main/samples/c-min_house-vox/')

setcpm(130/4)

// ===== LIBRARY =====
const roots = "<c2 c2 ab1 bb1>"

// bass
const A = note(roots).struct("~ ~ x ~ ~ ~ x x ~ ~ x ~ ~ x x ~")   // offbeat + pickups
const B = note(roots).struct("x ~ x x ~ x ~ x x ~ x ~ x ~ x x")   // busy roll
const C = note(roots).struct("x ~ ~ ~ ~ ~ x ~ ~ ~ ~ ~ x ~ ~ ~")   // sparse
const D = note(roots).struct("[~ x]*8")                           // 16th roll
const E = note(roots).struct("~ ~ x ~ ~ ~ x ~ ~ ~ x ~ ~ ~ x ~")   // offbeat 8ths
const F = note(roots).struct("~ x ~ x ~ x ~ x ~ x ~ x ~ x ~ x")   // offbeat 16ths
const G = note(roots).struct("~ ~ x ~ ~ x ~ ~ x ~ ~ x ~ ~ x ~")   // 3-step shuffle
const H = note(roots).struct("~ x x ~ ~ x x ~ ~ x x ~ ~ x x ~")   // paired 16ths
const I = note(roots).struct("~ ~ x ~ [x x] ~ x ~ ~ ~ x ~ [x x] ~ x ~") // flams
const J = note(roots).struct("x ~ x x ~ x x ~ x ~ x x ~ x x ~")   // dense roll
const K = note(roots).struct("x x ~ x ~ ~ x ~ x x ~ x ~ ~ x ~")   // skippy
const L = note(roots).struct("x ~ x ~ ~ x ~ ~ x ~ x ~ ~ x ~ ~")   // 2+3
const M = note(roots).struct("x ~ ~ x ~ ~ x ~ ~ x ~ ~ x ~ ~ ~")   // tresillo
const N = note(roots).struct("x ~ ~ ~ ~ ~ ~ ~ x ~ ~ ~ ~ ~ x ~")   // minimal
const O = note(roots).struct("x ~ x ~ x ~ x ~ x x x x x x x x")   // turnaround

// chord progressions
const P1 = "<Cm9 Cm9 Ab^7 Bb9>"
const P2 = "<Cm7 Eb^7 Ab^7 Bb7>"
const P3 = "<Cm9 Cm9 Ab^9 Gm7>"
const P4 = "<Cm7 Fm7 Ab^7 Bb7>"
const P5 = "<Cm9 Ab^7 Cm9 Bb9>"
const P6 = "<Cm9 Gm7 Ab^7 Bb9>"
const P7 = "<Cm9 Cm9 Cm9 Cm9>"

// stab rhythms
const R1 = "~ x ~ ~ x ~ ~ x ~ ~ x ~ ~ ~ ~ ~"   // syncopated
const R2 = "x ~ ~ x ~ ~ x ~ ~ ~ x ~ ~ ~ ~ ~"   // 3-3-2
const R3 = "~ ~ x ~ ~ ~ ~ ~ ~ ~ x ~ ~ ~ ~ x"   // sparse
const R4 = "x ~ ~ ~ ~ ~ ~ ~ x ~ ~ ~ ~ ~ ~ ~"   // two long hits
const R5 = "~ x x ~ ~ ~ x ~ ~ x x ~ ~ ~ x ~"   // busy pairs

// drone octave moves
const U1 = "<0>"
const U2 = "<0 12>"
const U3 = "<0 0 12 12 24 24 12 12>"
const U4 = "<0 12 24 12>"
const U5 = "<0 7 12 19 24 19 12 7>"
const U6 = "<0 0 0 12 0 0 12 24>"
const U7 = "<48 24 12 24 24 48 48>"

const V1 = "1"                    // open, no stutter
const V2 = "1 1 0 1 1 0 1 1"      // 3-3-2 stutter
const V3 = "1 0 1 0 1 0 1 0"      // half-time chop
const V4 = "1 1 1 1 1 1 0 0"      // tail cut
const V5 = "0 0 0 0 1 1 1 1"      // second half only

// ===== CONTROLS =====
const bassline = E
const prog     = P1
const rhy      = R1
const rise     = U7
const voice    = "gm_string_ensemble_1"

const vgate = V1
const vsel  = irand(4)   // random pick every 4 bars; lock to 0..3 to hold one

// track enable
const brk    = 1   // amen break
const kick   = 1
const hats   = 1
const snare  = 1   // clap + snares + ghosts
const bass   = 1   // mid + sub
const chords = 1   // stabs + pad
const drone  = 1
const vocals = 0   

// ===== DRUMS =====
$: s("amen").splice(16, "[3 1 2 14 4 5 7 6 ~ 1 12 10 11 0 15 15]/2")
  .gain(1.5).hpf(150).degradeBy(.2).orbit(2)
  .mask(brk)

$: s("bd*4").bank("ace")
  .gain(1).dec(.35).lpf(100)
  .duckorbit(2).duckattack(.2).duckdepth(.25)
  .mask(kick)

$: s("bd*4").bank("tr909").gain(.7).hpf(150).mask(kick)

$: s("[~ oh]*4").bank("ace").gain(.45).hpf(6000).dec(.15).mask(hats)

$: s("hh*16").bank("tr909")
  .gain("[.4 .15 .25 .15]*4")
  .dec(rand.range(.03,.09))
  .degradeBy(rand.range(.3,.6).segment(1))
  .pan(rand.range(.35,.65)).hpf(7000)
  .mask(hats)

$: s("~ cp ~ cp").bank("rolandr8").gain(.8).room(.3).hpf(300).mask(snare)

$: s("~ sd ~ sd").bank("tr909").gain(.45).hpf(200).room(.4).mask(snare)

$: s("sd*16").bank("tr909")
  .degradeBy(.92).gain(rand.range(.1,.25)).pan(rand)
  .mask("<0 0 0 0 0 0 0 1?>")

$: s("sd*16").bank("tr909")
  .gain(saw.range(.1,.7))
  .mask("<0 0 0 0 0 0 0 1?>")
  .mask(fill)

// ===== BASS =====
$: bassline
  .s("tri")
  .attack(.003).decay(.14).sustain(0)
  .lpf(sine.range(300,1400).slow(32)).lpq(8)
  .shape(.3)
  .sometimesBy(.15, x=>x.add(note(12)))
  .gain(1.5).orbit(2)
  .mask(bass)

$: bassline.add(note(-12))
  .s("sine").attack(.005).decay(.2).sustain(.2)
  .lpf(120).gain(1.2).orbit(2)
  .mask(bass)

// ===== CHORDS =====
$: chord(prog).voicing().struct(rhy)
  .s("sawtooth")
  .attack(.005).decay(.25).sustain(0).release(.1)
  .lpf(sine.range(900,3200).slow(16)).lpq(4)
  .delay(.35).delaytime(.375).delayfeedback(.45)
  .room(.4).gain(.45)
  .mask(chords)

$: chord(prog).anchor("c4").voicing()
  .s("gm_pad_warm")
  .attack(1).release(2)
  .lpf(sine.range(600,2200).slow(32))
  .room(.9).size(.9).gain(.2).orbit(2)
  .mask(chords)

// ===== DRONE =====
$: note("c3,g3,c4").add(note(rise))
  .s(voice)
  .attack(2).release(3)
  .lpf(sine.range(1500,6000).slow(16))
  .room(.9).size(.9)
  .pan(sine.slow(7))
  .gain(.4)
  .mask(drone)

// ===== VOX =====
$: s("vox").n(vsel).chop(32).loopAt(4)
  .mask(vgate)
  .hpf(sine.range(250,1400).slow(24))
  .lpf(sine.range(4000,10000).slow(16))
  .pan(perlin.range(.1,.9))
  .sometimesBy(.2, x=>x.lpf(900))
  .delay(.4).delaytime(.375).delayfeedback(.5)
  .room(.6).size(.8)
  .gain(.6).orbit(3)
  .mask(vocals)
