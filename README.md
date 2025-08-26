
# Santander Mobility Dashboard

## Overview

This project is a web dashboard for visualizing and analyzing mobility data in Santander, focused on bicycle usage, stations, and routes. It combines a Vue.js frontend with a Python backend for data processing and API integration.

## Features

- Interactive charts for bicycle usage (hourly, weekly, mean trip time)
- Map visualizations of stations and routes using Leaflet
- Real-time and historical data from an NGSI-LD Context Broker
- Modular Vue components for dashboards, modals, tooltips, and more
- Tailwind CSS for modern UI styling
- Python server for data aggregation and processing

## Technologies

- **Frontend:** Vue.js 3, Vite, Chart.js, Leaflet, Tailwind CSS
- **Backend:** Python (Flask-like scripts in `server/`)
- **Other:** Moment.js, Flatpickr, Vue Router

## Project Structure

```
src/
	App.vue                # Main Vue app
	main.js                # Entry point
	router.js              # Vue Router setup
	charts/                # Chart.js configs and chart components
	code/                  # Data processing, API requests, event bus
	components/            # UI components (modals, tooltips, etc.)
	css/                   # Tailwind and custom styles
	data/                  # Example localStorage data
	images/                # Icons and logos
	pages/                 # Dashboard views
	partials/              # Dashboard and main page partials
	utils/                 # Utility functions

server/
	server.py              # Main Python server
	processing.py          # Data processing scripts
	broker_connector_requests.py # Context Broker API integration
	misc.py                # Helper functions
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## Backend

The Python backend in `server/` handles data requests, processing, and integration with the NGSI-LD Context Broker and the SEDIMARK connector. Start it separately if needed for full functionality.

## Acknowledgements

Based on a [Cruip](https://cruip.com/) template. Icons by [Flaticon](https://www.flaticon.es).