pitches: List[number] = []
lengths: List[number] = []

def on_button_pressed_a():
    global pitches, lengths
    basic.show_leds("""
        . # . # .
        # # # # #
        # # # # #
        . # # # .
        . . # . .
        """)
    pitches = [294, 0, 294, 587, 440, 392, 349, 294, 349, 392]
    lengths = [1, 0.17, 1, 1, 1.5, 1.2, 1, 1, 1, 1.5]
    music.set_tempo(100)
    i = 0
    while i <= len(pitches) - 1:
        duration = music.beat(BeatFraction.HALF) * lengths[i]
        music.play_tone(pitches[i], duration)
        i += 1
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_ab():
    global pitches, lengths, duration
    pitches = [440, 262, 330]
    lengths = [1, 1, 1]
    music.set_tempo(100)
    j = 0
    while j <= len(pitches) - 1:
        duration = music.beat(BeatFraction.HALF) * lengths[j]
        music.play_tone(pitches[j], duration)
        j += 1
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def on_button_pressed_b():
    basic.show_icon(IconNames.HAPPY)
    music._play_default_background(music.built_in_playable_melody(Melodies.ENTERTAINER),
        music.PlaybackMode.UNTIL_DONE)
input.on_button_pressed(Button.B, on_button_pressed_b)
