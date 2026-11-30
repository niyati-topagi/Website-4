# Roamly — Travel Booking Website

A responsive travel discovery and booking experience built with React, Vite, and Lucide React. Browse curated destinations, search for a trip, choose dates and travellers, and view a booking confirmation.

## Run locally

```bash
npm install
npm run dev
```

## Practice bugs

This project intentionally includes five defects for debugging practice:

1. Destination search matches descriptions rather than destination names.
2. The confirmation flow can show a different destination than the one selected.
3. Date validation checks for missing dates but does not check date order or past dates.
4. Infant travellers are counted twice in the displayed traveller total.
5. Saved destinations lose their saved state when region filtering unmounts their cards.

Destination photos are served from Unsplash.
