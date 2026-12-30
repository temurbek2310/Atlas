<h1 align="center">ATLAS</h1>

<p align="center">An online shop concept for traditional Uzbek dresses made from Margilan silk. In Uzbek.</p>

<p align="center"><b><a href="https://shopatlas.vercel.app">Open the live site</a></b></p>

<p align="center"><a href="https://shopatlas.vercel.app"><img src="docs/preview.jpg" width="100%" alt="A yellow and red atlas dress on a deep red background"></a></p>

## Features

- Eight dress designs in xon atlas and adras, with a fabric filter
- Scroll-driven scenes with a short film for each dress
- Size selection and a cart that is remembered in the browser
- Order form with cash or card on delivery

This is a demo. The order form shows a confirmation but does not send the order anywhere.

## Tech stack

Plain HTML, CSS and JavaScript. No framework, no packages and no build step.

## Run locally

```bash
git clone https://github.com/temurbek2310/Atlas.git
cd Atlas
npx serve .
```

## Edit the content

The dresses, prices and labels are at the top of [`app.js`](app.js). Each dress uses `images/<id>.jpg` and `videos/<id>.mp4`.
