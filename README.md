# Kirtan Prajapati — Portfolio

**🌐 Live site: [kirtanprajapati.vercel.app](https://kirtanprajapati.vercel.app)**

[![Visit Portfolio](https://img.shields.io/badge/Visit-Portfolio-8b5cff?style=for-the-badge&logo=vercel&logoColor=white)](https://kirtanprajapati.vercel.app)

Personal portfolio of **Kirtan Prajapati**, Software Engineer (AI / Full Stack) at ZURU Tech, Ahmedabad.

It highlights AI engineering work (RAG pipelines, Model Context Protocol servers for Claude, LLM evaluation and AI review) alongside full-stack and distributed-systems projects.

## Features

- Three.js particle field that changes shape for each section
- Interactive walkthrough of an 8-stage RAG pipeline
- Scripted replay of a streaming (SSE) AI chat, with citations and cost
- Generated SVG cover art for every project, with category filters
- Responsive layout that respects reduced-motion settings

## Stack

Plain HTML, CSS and JavaScript (ES modules), with [Three.js](https://threejs.org) loaded from a CDN. There is no build step.

## Run locally

```bash
python -m http.server 5600
# open http://localhost:5600
```

## Structure

```
index.html            page content
css/style.css         styles
js/main.js            3D scene, interactions, AI demos
js/covers.js          generated project cover illustrations
assets/               resume PDF and images (see assets/img/README.md)
```

## Contact

- Portfolio: https://kirtanprajapati.vercel.app
- LinkedIn: https://www.linkedin.com/in/kirtan-prajapati/
- GitHub: https://github.com/kirtan18
- Email: kirtanprajapati6602@gmail.com
