game.splash("Guess my number game")
let random = randint(0, 6)
let guess_of_number = game.askForNumber("What number is your guess? (1 to 6)")
if (guess_of_number > 6) {
    game.splash("Please enter a valid number")
    game.reset()
} else if (random == guess_of_number) {
    game.splash("YAY! THe correct number is :" + random)
    music.play(music.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
    game.reset()
} else {
    game.splash("YAY! THe correct number is :" + random)
    music.play(music.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
    game.reset()
}
