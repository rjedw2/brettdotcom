# BrettOsburn.com Source Code
This is the source code for my partner's music business website: BrettOsburn.com. It's a simple SPA built with React and Node running through a GitHub Actions pipeline to GCP Firebase hosting. I hope to upgrade it in the future to feature work tracking and invoicing/payments, but for now I'm just trying to stop paying SquareSpace $25/mo.

### Running the SPA
Run `npm i` to download dependencies and `npm start` to run in dev mode, which should automagically open [http://localhost:3000](http://localhost:3000) in your default browser.

### Building and Deploying
Building and deploying is handled automatically through GitHub actions and deploys the page to Firebase Hosting at [https://brett-osburn-music.web.app/](https://brett-osburn-music.web.app).