# EstateNova — Find your place in Lisbon

A responsive real estate website featuring a property catalogue, buy and rent search, interactive neighbourhood map and viewing request workflow.

**Live website:** https://estatenova-homes.netlify.app/

## Features

- Eight property listings in distinct Lisbon neighbourhoods
- Buy/rent selection, neighbourhood, property type, budget and bedroom filters
- Sorting, saved properties (browser-local), property detail dialogs
- Interactive, zoomable schematic neighbourhood map with draggable viewport and selectable price markers
- Viewing date and time selection, form validation and a local request confirmation
- Responsive HTML, CSS and JavaScript with local imagery and OFL-licensed fonts

## Run locally

Open `dist/index.html` in your browser, or serve the folder:

```bash
cd dist
python3 -m http.server 8080
```

Open http://localhost:8080. No installation, build step, API keys or runtime dependencies are required.

## Deployment and integration

Deploy the contents of `dist/` to any static hosting service. The properties, photography, prices and specifications are illustrative. The custom schematic map indicates approximate neighbourhood locations and is not suitable for navigation. Saved property IDs stay in the local browser; the viewing form does not transmit or persist personal data or create real appointments. Production operation would require real listings, verified geocoding, availability, consent and a secure booking backend.
