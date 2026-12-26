# Divank Bhardwaj – Portfolio

My portfolio website. I build backends, so the portfolio works like an API:
visitors pick an endpoint (`GET /about`, `GET /projects`, `POST /contact` …),
press **Send** and see the response – as a designed preview or as JSON.

An animated strip shows how a request travels through a Spring Boot backend:
Client → DTO → Controller → Service → Repository → MySQL.

## Features
- Endpoints: about, projects, updates, skills, experience, education, contact
- **Preview / JSON** view for every response
- **Live updates:** `GET /updates` loads my latest commits from the public GitHub repos
  of [WG Putzplan](https://github.com/bdivank-rgb/wg-putzplan) (falls back to a built-in list)
- German / English (picks the browser language)
- Works on desktop and phone, respects "reduce motion"
- Fonts are hosted in the project (no requests to Google Fonts)

## Tech
Plain HTML, CSS and JavaScript – no framework, no build step.
Deployed as a static site on **Vercel**.

```
index.html   page shell + the page sections as <template> blocks
styles.css   fonts, animations, phone layout
app.js       texts (DE/EN), small template renderer, state, GitHub updates
assets/      screenshots and app icon
fonts/       Inter, Space Grotesk, JetBrains Mono (SIL Open Font License)
```

## How it was built
The website was built with AI support (Claude). My part: the idea of a portfolio
as an API, the content, the decisions on what to show, and testing.
My main focus is backend development – see WG Putzplan.

## Run locally
Open `index.html` through any static server, for example:

```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.
