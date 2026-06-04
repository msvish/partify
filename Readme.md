# Partify Parts Finder

A cascading dropdown form that navigates to a Partify collection page based on vehicle Year, Make, Model, and Product Type.

## Setup

1. Build the index from the CSV

   ```bash
   node build-index.js
   ```

2. Start the local server

   ```bash
   npx serve .
   ```

3. Open `http://localhost:3000` in your browser

## Updating the Catalog

When `sample_dataset.csv` changes, rebuild the index and redeploy:

```bash
node build-index.js
```
