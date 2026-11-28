samples({
  amen: 'amen-break_140bpm.wav',
  bongo: 'bongo-break_140bpm.wav',
  chopper: 'chopper_140bpm.wav',
  glitch: 'glitch-minimal_140bpm.wav',
  vintage: 'vintage-break_140bpm.wav',
}, 'https://raw.githubusercontent.com/kapilan-naidu/kapi-livecode/main/samples/breaks/')

setcpm(127/4)

// ===== LIBRARY =====
// vintage hats + snares
const vn1 = "[~ 1 ~ 3 ~ 5 ~ 7 ~ 9 ~ 11 ~ 13 ~ 15]/2"   // offbeat hats
const vn2 = "[1 ~ 3 ~ 5 ~ 7 ~ 9 ~ 11 ~ 13 ~ 15 ~]/2"   // on-slice hats
const vn3 = "[~ ~ 2 ~ ~ ~ 6 ~ ~ ~ 10 ~ ~ ~ 14 ~]/2"    // snares only

// progressions (D minor, 8 bars, 1 chord per bar)
const P1 = "<Dm9 Dm7 Gm9 C13 F^9 Bb^9 A7b9 Dm9>"   // i, iv, V of III, III, VI, V7b9
const P2 = "<Dm9 Gm9 C9 F^9 Bb^9 Gm7 A7 Dm9>"      // circle of fifths
const P3 = "<Dm9 Gm9 Bb^9 C9>/2"                   // 2 bars each, modal and slow
const P4 = "<Dm9 Dm7 Gm9 Gm7 C13 F^9 Bb^9 A7b9>"   // slower harmonic rhythm

// arps (16 steps = chord tone index)
const ar1 = "0 1 2 3 2 1 2 3 0 1 2 3 2 1 2 3"   // ascending/descending
const ar2 = "0 2 1 3 2 3 1 2 0 2 1 3 2 3 1 2"   // interleaved
const ar3 = "0 ~ 1 ~ 2 ~ 3 ~ 2 ~ 1 ~ 0 ~ 1 ~"   // 8ths, airy
const ar4 = "[0 1 2 3]*2 [3 2 1 0]*2"           // up then down

// drone octave moves (per 4 bars)
const dm1 = "<0>"                    // static
const dm2 = "<0 12>/4"               // up and down
const dm3 = "<0 0 12 12 24 12>/4"    // climbs, then returns

// roots per bar, matched to the progressions
const BR1 = "<d2 d2 g2 c2 f2 bb1 a1 d2>"      // for P1
const BR2 = "<d2 g2 c2 f2 bb1 g1 a1 d2>"      // for P2
const BR3 = "<d2 g2 bb1 c2>/2"                // for P3
const BR4 = "<d2 d2 g2 g2 c2 f2 bb1 a1>"      // for P4

// disco bass: 16 steps of semitone offsets from the root
const BF1 = "0 12 ~ 12 0 12 ~ 12 0 12 ~ 12 0 12 ~ 12"   // Chic-style octave pump
const BF2 = "0 ~ 0 12 ~ 7 ~ 0 0 ~ 12 ~ 0 ~ 7 12"        // funky, ghosted
const BF3 = "0 ~ ~ 0 ~ ~ 12 ~ ~ 0 ~ ~ 0 ~ 10 12"        // sparse and syncopated
const BF4 = "0 0 12 0 0 12 0 0 12 0 0 12 0 12 7 12"      // rolling 16ths
const BF5 = "0 ~ 12 ~ 0 ~ 7 ~ 0 ~ 12 ~ 10 ~ 7 ~"        // walking, relaxed
const BF6 = "0 ~ ~ 12 ~ ~ 0 ~ ~ 12 ~ 0 7 10 12 ~"       // turnaround

// accents
const bacc0 = "1"
const bacc1 = "[1.2 .5 .9 .6]*4"
const bacc2 = "[1.2 .4 .8 .4 1 .4 .8 .6]*2"

// ===== CONTROLS =====
const prog  = P1
const arp   = ar1
const key   = 0          // semitone transpose for chords, arp and drone
const dm    = dm2
const tops  = vn1
const snrs  = vn3
const pbank = "linndrum"   // generative perc kit; try "tr808" or "rolandcr78"

const kick    = 1
const hats    = 1
const clap    = 1
const topsOn  = 1
const percsOn = 1
const pad     = 1
const arpOn   = 1
const droneOn = 1

const broots = BR1     // must match `prog` (P1 with BR1, P2 with BR2, ...)
const bf     = BF1
const bacc   = bacc1
const bassOn = 1

// ===== DRUMS =====
$: s("bd*4").bank("tr909")
  .gain(1).dec(.35).lpf(150)
  .duckorbit(2).duckattack(.25).duckdepth(.6)
  .mask(kick)

$: s("[~ oh]*4").bank("tr909").gain(.4).hpf(6000).dec(.14).mask(hats)

$: s("hh*16").bank("tr909")
  .gain("[.3 .15 .22 .15]*4")
  .dec(rand.range(.03,.08))
  .degradeBy(rand.range(.3,.55).segment(1))
  .pan(rand.range(.35,.65)).hpf(7000)
  .mask(hats)

$: s("~ cp ~ cp").bank("tr909").gain(.6).room(.4).hpf(300).mask(clap)

$: s("vintage").splice(16, tops).gain(.5).hpf(4000).mask(topsOn)
$: s("vintage").splice(16, snrs).gain(.35).hpf(250).room(.3).mask(clap)

// ===== PERCS (generative) =====
$: s("[tb | sh | cb | rim | lt]*16").bank(pbank)
  .degradeBy(rand.range(.55,.85).segment(1))
  .gain(rand.range(.12,.35))
  .pan(rand)
  .hpf(600)
  .delay(.3).delaytime(.354).delayfeedback(.4)
  .room(.3).orbit(3)
  .mask(percsOn)

$: s("[cb | tb | mt](<3 5 7 5>,16,<0 3 5>)").bank(pbank)
  .gain(rand.range(.15,.3))
  .pan(rand.range(.25,.75))
  .hpf(800)
  .delay(.25).delaytime(.354).delayfeedback(.35)
  .room(.25).orbit(3)
  .mask(percsOn)

// ===== PAD =====
$: chord(prog).anchor("d4").voicing().add(note(key))
  .add(note("0,.12,-.12"))
  .s("sawtooth")
  .attack(.5).release(1.5)
  .lpf(sine.range(600,3200).slow(32)).lpq(2)
  .room(.9).size(.9)
  .gain(.14).orbit(2)
  .mask(pad)

// ===== DRONE (high) =====
$: chord(prog).anchor("a5").voicing().add(note(dm)).add(note(key))
  .add(note("0,.1,-.1"))
  .s("triangle")
  .attack(3).release(4)
  .lpf(sine.range(1500,6500).slow(24))
  .pan(sine.slow(9))
  .delay(.5).delaytime(.708).delayfeedback(.55)
  .room(.9).size(.95)
  .gain(.1).orbit(2)
  .mask(droneOn)

// ===== ARP =====
$: chord(prog).anchor("d5").voicing().add(note(key)).arp(arp)
  .s("sawtooth")
  .attack(.003).decay(.18).sustain(.1).release(.1)
  .lpf(sine.range(800,4500).slow(16)).lpq(6)
  .delay(.5).delaytime(.354).delayfeedback(.45)
  .room(.5).gain(.3).orbit(2)
  .mask(arpOn)

// ===== BASS =====
const dbass = note(broots).add(note(bf)).add(note(key))

$: dbass
  .s("sawtooth")
  .attack(.003).decay(.18).sustain(.25).release(.05)
  .lpf(sine.range(400,1400).slow(16)).lpq(4)
  .hpf(60).shape(.15)
  .gain(bacc).postgain(1).orbit(2)
  .mask(bassOn)

$: dbass.add(note(-12))
  .s("sine").attack(.005).decay(.2).sustain(.3)
  .lpf(110).gain(.9).orbit(2)
  .mask(bassOn)
