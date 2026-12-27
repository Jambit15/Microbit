let pitches: number[] = []
let lengths: number[] = []
input.onPinPressed(TouchPin.P0, function () {
    music.stopMelody(MelodyStopOptions.All)
    basic.showIcon(IconNames.Heart)
})
input.onButtonPressed(Button.A, function () {
    music.stopMelody(MelodyStopOptions.All)
    basic.showLeds(`
        . # . # .
        # # # # #
        # # # # #
        . # # # .
        . . # . .
        `)
    let duration: number;
pitches = [
    294,
    0,
    294,
    587,
    440,
    392,
    349,
    294,
    349,
    392
    ]
    lengths = [
    1,
    0.17,
    1,
    1,
    1.5,
    1.2,
    1,
    1,
    1,
    1.5
    ]
    music.setTempo(100)
    for (let i = 0; i <= pitches.length - 1; i++) {
        duration = music.beat(BeatFraction.Half) * lengths[i]
        music.playTone(pitches[i], duration)
    }
})
input.onGesture(Gesture.FreeFall, function () {
    music.stopMelody(MelodyStopOptions.All)
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Chase), music.PlaybackMode.UntilDone)
})
input.onGesture(Gesture.TiltLeft, function () {
    music.stopMelody(MelodyStopOptions.All)
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Wawawawaa), music.PlaybackMode.UntilDone)
})
input.onGesture(Gesture.ScreenUp, function () {
    music.stopMelody(MelodyStopOptions.All)
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Funk), music.PlaybackMode.UntilDone)
})
input.onPinPressed(TouchPin.P2, function () {
    music.stopMelody(MelodyStopOptions.All)
    basic.showIcon(IconNames.Happy)
    music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.UntilDone)
})
input.onGesture(Gesture.ScreenDown, function () {
    music.stopMelody(MelodyStopOptions.All)
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Birthday), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.AB, function () {
    music.stopMelody(MelodyStopOptions.All)
    basic.showLeds(`
        . # . # .
        . # . # .
        # . . . #
        . # # # .
        . . . . .
        `)
    let duration: number;
})
input.onButtonPressed(Button.B, function () {
    music.stopMelody(MelodyStopOptions.All)
    basic.showIcon(IconNames.Happy)
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Entertainer), music.PlaybackMode.UntilDone)
})
input.onPinPressed(TouchPin.P1, function () {
    music.stopMelody(MelodyStopOptions.All)
    basic.showIcon(IconNames.Sad)
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Blues), music.PlaybackMode.InBackground)
})
input.onGesture(Gesture.Shake, function () {
    music.stopMelody(MelodyStopOptions.All)
    basic.showLeds(`
        . # . # .
        . # . # .
        # . . . #
        . # # # .
        . . . . .
        `)
    let duration: number;
pitches = [
    988,
    0,
    988,
    1047,
    1175,
    1047,
    0,
    1047,
    1175,
    880,
    988,
    0,
    988,
    1047,
    1175,
    1568,
    1319,
    1175,
    1319,
    1175,
    988,
    0,
    988,
    1047,
    1175,
    988,
    1047,
    0,
    1047,
    1175,
    784,
    698,
    1047,
    0,
    1047,
    1175,
    880,
    698,
    784,
    1568
    ]
    lengths = [
    2,
    0.17,
    2,
    2,
    2,
    2,
    0.17,
    2,
    2,
    2,
    2,
    0.17,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    0,
    2,
    2,
    2,
    2,
    2,
    0.17,
    2,
    2,
    2,
    2,
    2,
    0.17,
    2,
    2,
    2,
    2,
    2,
    2
    ]
    music.setTempo(100)
    for (let i = 0; i <= pitches.length - 1; i++) {
        duration = music.beat(BeatFraction.Half) * lengths[i]
        music.playTone(pitches[i], duration)
    }
})
input.onGesture(Gesture.TiltRight, function () {
    music.stopMelody(MelodyStopOptions.All)
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Baddy), music.PlaybackMode.UntilDone)
})
