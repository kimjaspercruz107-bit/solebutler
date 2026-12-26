# Sole Butler website

The website of Sole Butler, a shoe cleaning business in Cabuyao, Laguna. Visitors can see the services and prices, and book a shoe cleaning or a home service visit.

**Live preview:** https://kimjaspercruz107-bit.github.io/solebutler/

## About the preview

This is an early look at the site, not its final address. GitHub can only show plain web pages, so booking is a demo here: the open days are made up, and nothing is saved or sent. The full site shows the real open days and saves each booking.

## What is here

| File | What it holds |
| --- | --- |
| `index.html` | The main page, saved from the full site |
| `booking/index.html` | The booking page, saved from the full site |
| `css/style.css` | Colors and layout |
| `js/script.js` | The sneaker brush, the price picker and the booking form |
| `js/demo.js` | The demo booking, used only on this preview |
| `img/` | Pictures and the logo |

The full site makes these pages from its database. So change text and prices there and save new copies, instead of editing the `index.html` files.

The booking code isn't in this repository, and `.gitignore` only lets the public files through. How to run and manage the full site is explained in `GUIDE.md`, which stays on the project computer.

## Update the preview

Start the full site, then run this in the `public` folder of the project:

```
curl.exe -s http://localhost:8084/ -o index.html
curl.exe -s http://localhost:8084/booking/ -o booking/index.html
git add -A
git commit -m "Say what changed"
git push
```

The change can take up to 10 minutes to show. Turn the preview off once the real site is online, because GitHub's free pages aren't meant for running a business.
