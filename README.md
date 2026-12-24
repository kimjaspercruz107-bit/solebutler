# Sole Butler website

The website of Sole Butler, a shoe cleaning business in Cabuyao, Laguna. Visitors can see the services and prices, and book a shoe cleaning or a home service visit.

**Live preview:** https://kimjaspercruz107-bit.github.io/solebutler/

## About the preview

This is an early look at the site, not its final address. GitHub can only show plain web pages, so booking is a demo here: the open days are made up, and nothing is saved or sent. The full site shows the real open days and saves each booking.

## What is here

| File | What it holds |
| --- | --- |
| `index.html` | All text, services and prices |
| `style.css` | Colors and layout |
| `script.js` | The sneaker brush, the price picker and the booking form |
| `demo.js` | The demo booking, used only on this preview |
| `img/` and `logo.png` | Pictures and the logo |

Prices are written once, in `index.html`. The rest of the site reads them from there.

The booking code isn't in this repository, and `.gitignore` only lets the public files through. How to run and manage the full site is explained in `GUIDE.md` in the project folder.

## Update the preview

```
git add -A
git commit -m "Say what changed"
git push
```

The change can take up to 10 minutes to show. Turn the preview off once the real site is online, because GitHub's free pages aren't meant for running a business.
