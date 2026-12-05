# Skycast Weather

A responsive, client-side multi-page weather app built with React, React Router, Vite, and the Open-Meteo Forecast API.

## Features

- **Weather dashboard (`/`)** loads current conditions for Kathmandu on first visit and offers seven cities across six continents.
- Changing the city loads its current temperature, humidity, apparent temperature, wind speed, and condition.
- Celsius/Fahrenheit selection is saved in browser Local Storage and restored after a refresh.
- **About (`/about`)** explains the app’s technology stack.
- **Contact (`/contact`)** provides a labeled, accessible demo form. It confirms submission in the page but does not transmit or store the message.
- Responsive layout, request cancellation when selections change, loading and error states, and a fallback page for unknown routes.

## API choice and key requirements

Weather data comes from the [Open-Meteo Forecast API](https://open-meteo.com/en/docs). The app uses fixed latitude/longitude coordinates for the listed cities, so it does not need a geocoding request. The non-commercial public API does not require an API key. The request is made from the browser with `fetch`; there is no application server or backend.

The free endpoint is intended for non-commercial use and is subject to current rate limits and attribution terms. If you plan to use Open-Meteo commercially, review its [current terms](https://open-meteo.com/en/terms) and API access requirements before deployment. No API key or environment variable is required for this project’s default use.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm. Vite 8 requires one of these supported Node.js versions.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/   Shared navigation and weather metric card
  hooks/        Weather fetching and Local Storage synchronization
  pages/        Home, About, and Contact routes
  services/     Open-Meteo request and response mapping
  App.jsx       Shared app state and route configuration
  data.js       City coordinates and weather-code labels
  main.jsx      React entry point
  styles.css    Responsive page and component styling
```

## Notes

- The weather view needs an internet connection to load current data.
- The selected temperature unit and city are stored locally in the current browser profile.
- The contact form is a front-end demonstration and is not connected to email or a database.
- Public GitHub repository: https://github.com/Manchanx7/weather_forecast_project.
