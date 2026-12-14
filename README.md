# LandPulse

**Predictive Analytics System for Early Detection of Land Acquisition Delays**

Team Byte Force · SIH26017 · Project Work Phase I

LandPulse is an interactive, front-end prototype that demonstrates risk monitoring, project prioritisation, factor explanations, suggested interventions and a what-if risk simulator.

## Features

- Acquisition dashboard with interactive risk charts and priority watchlist
- Searchable, filterable project portfolio
- Synthetic district-level risk map
- Project details with transparent factor contribution breakdown
- Live what-if assessment and local project saving
- Risk alerts and acknowledgement
- CSV report export
- Responsive design for desktop and mobile

## Source files

| File | Purpose |
| --- | --- |
| `index.html` | Page layout and navigation |
| `styles.css` | Responsive styles and dashboard design |
| `app.js` | Demo records, risk scoring, filters, charts, alerts and simulation |

## Run locally

1. Extract the ZIP archive.
2. Open `index.html` in your browser.

Alternatively, open a terminal in the extracted folder and run:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`.

No npm packages, framework, API key, database or build process are needed.

## Put it on GitHub

1. Create a new GitHub repository (for example, `landpulse`).
2. Upload the extracted files to the repository root.
3. Commit the files to your main branch.

Optional: to host the website, configure GitHub Pages to publish the repository's main branch from its root directory (if Pages is available for your repository). The site uses relative asset paths and requires no build step.

## Prototype limitations

All 12 initial records are synthetic. The live score uses an illustrative weighted formula rather than a trained or calibrated ML model. Risk explanations are calculated factor contributions, not actual SHAP results. The map is schematic and no government databases are connected.

Local data changes and alert acknowledgements are saved in browser localStorage. Use **About this project → Reset demo data** to return to the original sample dataset.

Proposed future implementation: authorised historical data ingestion, trained and validated XGBoost/LightGBM models, SHAP explanations, authenticated backend APIs, and authoritative GIS layers.
