# Loudmouth

![Loudmouth](docs/logo.png)

A free party word game for one phone. Get your team to say the word without saying the other five.

**[Get it for Android or iPhone](https://mustansirabdullah.github.io/dont-say-it/download.html)** · **[Play it now](https://mustansirabdullah.github.io/dont-say-it/)**

![The playing screen: the word, five banned words, and a big Buzz button](docs/play.png)

- **No internet needed** once it has been opened. No accounts, ads or tracking.
- **Two modes.** In Open mode you see the banned words. In Blind mode only your rival does.
- **A rival holds the phone** and hits Buzz when you slip. The clock stops while you argue about it.
- **Cards don't repeat** until you have been through the whole deck, and the banned words change each time.

## Run it

There is nothing to build. Serve the folder with any web server and open it:

```
npx serve .
```

## Change it

| To change | Edit |
|---|---|
| Cards and decks | `js/cards.js` |
| Rules, turns, scoring | `js/game.js` |
| Screens | `js/screens.js` and `style.css` |
| Sounds | `js/sound.js` |

Run `npm test` after a change. It plays full games in both modes and checks every card. Then raise `VERSION` in `sw.js`, or phones will keep the old copy.

The Android app is the same files in a thin wrapper, built by `.github/workflows/android.yml` whenever a version tag such as `v1.0.0` is pushed.

## Licence

The code is under the [MIT licence](LICENSE). The font, Big Shoulders Display, is under the [SIL Open Font License](fonts/OFL.txt).
