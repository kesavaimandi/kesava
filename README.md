# Portfolio: Imandi Kesava Bhavani Raju

A static portfolio website (HTML, CSS and JavaScript only). No server or build step is needed.

## Folder structure

```
kesava-portfolio/
├── index.html              All page sections
├── css/
│   └── style.css          All styles (colors and fonts are variables at the top)
├── js/
│   ├── core.js             Shared references
│   ├── figures.js          SVG figure generators
│   ├── projects-data.js    Project content (edit here)
│   ├── projects.js         Project cards and the "More about project" pop-up
│   ├── navigation.js       Side dots, menu highlight, blur animation
│   ├── contact.js          Copy buttons
│   ├── hero.js             Home notebook: typing, auto-click on Run, animated bar plot
│   └── scroll.js           Smooth scroll inside sections, firm scroll between sections
├── img/
│   ├── favicon.svg
│   └── contact-illustration.svg
├── .nojekyll
└── README.md
```

## Publish on GitHub Pages

1. Create a repository on GitHub. Your current portfolio link is `kesavaimandi.github.io/kesavaimandi`, so you can reuse the repository named `kesavaimandi`.
2. Upload all files and folders from this project, keeping the same structure. `index.html` must be in the root of the repository.
3. Open the repository, go to **Settings**, then **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then save.
5. Wait a minute, then open `https://kesavaimandi.github.io/kesavaimandi/`.

## Preview on your computer

Double-click `index.html`, or run `python -m http.server` in this folder and open http://localhost:8000.

## Where to edit

| What | File |
| --- | --- |
| Text, experience, education, certifications, contact details | `index.html` |
| Projects (title, text, steps, results) | `js/projects-data.js` |
| "Source code" button links | `js/projects.js` |
| Colors, fonts, spacing | `css/style.css` |
| Contact picture | `img/contact-illustration.svg` |

The script order at the bottom of `index.html` matters, so keep it as it is.

## Animations

| Where | What | File |
| --- | --- | --- |
| Home | Text first, then the notebook window appears and types its code. A mouse pointer then clicks Run and a bar plot builds, one coloured bar at a time from the bottom | `js/hero.js`, `css/style.css` |
| Technical Skills | Each icon animates when the section opens (squares pop, network draws, bars rise, terminal types, bubble writes, book opens) | `css/style.css` (Skills icon animations) |
| About: Workflow icons | Collect (pieces drop in once), Clean (funnel with falling data and small particles), Model (nodes, lines, then data pulses), Evaluate (bars rise, colours keep changing), Deliver (rocket thrust) | `css/style.css` (About workflow icon animations) |
| Contact picture | Continuous loops: loading skeleton, scatter points and trend line, data pulses through the network, bars and line | `img/contact-illustration.svg` |

All animations are switched off automatically for visitors who have "reduce motion" enabled in their system settings.
To change the typed code, edit the `SRC` text at the top of `js/hero.js`. To change the bars, edit the `data-w` values and labels in the Home section of `index.html`.
