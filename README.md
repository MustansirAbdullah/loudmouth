# Loudmouth

![Loudmouth](docs/logo.png)

**A free, open source word party game like Taboo, for Android, iPhone and the web.** Get your team to say the word without saying the five forbidden words. It has 5,138 cards, needs only one phone and works offline.

**[Get it for Android or iPhone](https://mustansirabdullah.github.io/loudmouth/download.html)** · **[Play it now](https://mustansirabdullah.github.io/loudmouth/)**

![The playing screen: the word, five banned words, and a big Buzz button](docs/play.png)

- **Free, with no ads, purchases, accounts or tracking.**
- **Works offline** once it has been opened.
- **5,138 cards in 16 decks**, from food and places to movies, sports and music.
- **Two modes.** In Open mode you see the banned words. In Blind mode only your rival does.
- **A rival holds the phone** and hits Buzz when you slip. The clock stops while you argue about it.
- **Cards don't repeat** until you have been through the whole deck, and the banned words change each time.

## Questions

**Is there a free version of Taboo I can play on my phone?**
Loudmouth is a free game in the same style as Taboo. You describe a word to your team without saying the five forbidden words. It runs on iPhone, Android and any modern browser.

**Does it work without internet?**
Yes. Open it once while you’re online and it’s saved on your phone. After that it works with no Wi-Fi or mobile data.

**Is it really free?**
Yes. There are no ads, purchases, accounts or tracking, and the code is open source under the MIT licence.

**How many people do you need?**
At least four, in two teams. Everyone shares one phone.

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

Loudmouth isn't affiliated with or endorsed by Taboo or its owners. All the cards are original to this project.

## Licence

The code is under the [MIT licence](LICENSE). The font, Big Shoulders Display, is under the [SIL Open Font License](fonts/OFL.txt).
