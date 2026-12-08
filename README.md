# Kuku TV – Watch Page Recreation

A responsive frontend recreation of the Kuku TV watch page, built using React and Vite. The project focuses on replicating the original viewing experience, including the video player, episode navigation, show information, and related content.

## Live Demo

**[View Live Website](https://kuku-tv-watch-page.vercel.app/)**

## Overview

This project recreates the Kuku TV watch page UI with a focus on layout accuracy, reusable React components, and interactive functionality.

## Features

- **Video Player:** Portrait video player with playback controls, captions, playback speed, and fullscreen support.
- **Episode Navigation:** Browse episodes and switch between available videos.
- **Show Information:** Display show details, descriptions, metadata, and action buttons.
- **Like & Save:** Interactive like and watchlist controls.
- **Share:** Share the current watch page or copy its link.
- **More Like This:** Related show cards with posters and play counts.
- **Responsive Layout:** Adapts the interface to different screen sizes.
- **Toast Notifications:** Feedback for user interactions.

## Tech Stack

- React
- JavaScript
- Vite
- HTML5
- CSS3
- HTML5 Video API

## Project Structure

```text
kuku-tv-watch-page/
├── public/
│   └── videos/
│       ├── sample.mp4
│       ├── sample.webm
│       └── sample.vtt
├── src/
│   ├── components/
│   ├── data/
│   ├── pages/
│   │   └── WatchPage.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd kuku-tv-watch-page
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

### 5. Build for production

```bash
npm run build
```

## Media Assets

The project uses locally hosted sample video files for demonstrating episode-based playback. Related-show posters and other visual assets are used for UI demonstration.

## Disclaimer

This is an independent frontend recreation created for learning and demonstration purposes. It is not affiliated with, endorsed by, or officially associated with Kuku TV. All trademarks and brand assets belong to their respective owners.

---

**Built with React and Vite.**
