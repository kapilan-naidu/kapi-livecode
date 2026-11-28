// WELCOME. PLEASE HAVE A SOUND BATH :)

setcpm(110/4)

// Percs
$: s("[bd | bd ~ bd? bd? | bd bd? ~ ~ | bd*4] ~ ~ bd")
  .bank("mpc1000").dec("<0.35 0.7 0.45 0.8>").gain(1.2)
  .duckorbit(2).duckattack(.25).duckdepth(.8)

$: s("hh*16").bank("tr909")
  .gain(rand.range(.02,.1))
  .delay("<0 .25 .5 1>")
  .dec(rand.range(.03,.12))
  .degradeBy("<.8 .7 .6 .5 .6 .5 .4 .6>")
  .pan(rand).lpf(6000)
  .mask("<1 0 1 0 1 1>")

$: s("hh(<3 5 7 5>,8,<0 2>)").bank("mpc1000")
  .speed(1.6).gain(.05)
  .delay(.5).delaytime(.375).delayfeedback(.5)
  .room(.7)
  .mask("<0 0 1 1 1 1>")

// Happy Bass
$: note("<d2 b1 g1 a1 d2 f#1 b1 e2>")
  .struct("[~ x]*4")
  .s("square")
  .attack(.005).decay(.18).sustain(0)
  .lpf(sine.range(250,1200).slow(16)).lpq(6)
  .sometimesBy(.2, x=>x.add(note(12)))
  .gain(.7).orbit(2)
  .mask("<1 1 1 1 1 1 1 1>")

$: note("<d1 b0 g0 a0 d1 f#0 b0 e1>")
  .s("triangle").attack(.1).release(1.5)
  .lpf(120).gain(.6).orbit(2)
  .mask("<0 0 0 1 1 1 1 1>")

// Happy Pads
$: chord("<D^7 Bm9 G^7 A7sus D^7 F#m7 Bm9 Em9>").voicing()
  .s("<gm_pad_halo:2 gm_pad_halo:0>")
  .attack(1.5).release(3)
  .lpf(sine.range(600,3000).slow(16))
  .sometimesBy(.25, x=>x.add(note(12)))
  .room(.9).size(.9).gain(.55)

$: chord("<D^7 Bm9 G^7 A7sus D^7 F#m7 Bm9 Em9>").anchor("a5").voicing()
  .s("gm_choir_aahs")
  .mask("<0 0 0 0 1 1 1 1>")
  .attack(2).release(4).lpf(1800).room(.95).gain(.3)
  
// Sombre Bass*
$: note("<b1 g1 e2 f#1 b1 e2 g1 a1>")
  .struct("x ~ ~ ~ ~ ~ x ~")
  .s("triangle")
  .attack(.05).decay(.8).sustain(.3).release(1.5)
  .lpf(sine.range(200,600).slow(16))
  .gain(.7).orbit(2)
  .mask("<0!8 1!8>")

$: note("<b0 g0 e1 f#0 b0 e1 g0 a0>")
  .s("sine").attack(.2).release(2)
  .lpf(110).gain(.6).orbit(2)
  .mask("<0!8 1!8>")

// Sombre Chords*
$: chord("<Bm9 G^7 Em9 F#m7 Bm9 Em9 G^7 A7sus>").voicing()
  .s("gm_pad_warm")
  .attack(2).release(4)
  .lpf(sine.range(500,1800).slow(16))
  .room(.95).size(.95).gain(.5)
  .mask("<0!8 1!8>")

$: chord("<Bm9 G^7 Em9 F#m7 Bm9 Em9 G^7 A7sus>").anchor("d4").voicing()
  .s("gm_cello")
  .attack(.8).release(3)
  .lpf(1500).room(.8).gain(.35)
  .mask("<0!8 1!8>")

// Shimmer
$: note("<d1 b0 g0 a0 d1 f#0 b0 e1>").s("sine")
  .mask("<0 1 1 1 1 1 1 1>")
  .lpf(150).gain(.5).orbit(2)

$: n("0 2 4 7").scale("D4:major").s("gm_celesta")
  .degradeBy(.7).mask("<0 0 0 0 0 0 1 1>")
  .delay(.6).delaytime(.375).delayfeedback(.6).room(.8).gain(.3)
