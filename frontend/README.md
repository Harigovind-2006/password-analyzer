# Password Strength Analyzer (Frontend)

This directory contains the frontend Next.js application for the Password Strength Analyzer project.

## Overview
This application provides the immersive user interface for evaluating password strengths. It utilizes beautiful modern web design methodologies such as glassmorphism, dynamic glow states, and dark mode defaults. It seamlessly hooks into the backend Express API to fetch scoring metrics and vulnerability data.

## Technologies Used
- **[Next.js](https://nextjs.org/)**: React Framework for layout, state, and structure.
- **[Tailwind CSS](https://tailwindcss.com/)**: Utility-first styling for creating responsive structural designs.
- **[Lucide React](https://lucide.dev/)**: For all vector icon graphics.

## Architecture & Styling
We leveraged native Tailwind variables combined with heavy custom CSS overrides within `app/globals.css` to build an interface that pops:
- Built custom CSS animations (`@keyframes pulse-glow`) for dynamic background radiances.
- Implemented `backdrop-filter: blur(16px)` to achieve modern, deep card effects.
- Dynamic color bar interpolations map API strength scores gracefully from red (weak) to green (strong).

## Local Development

Ensure the `backend` server is currently running before spinning up the frontend.

First, install your dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## File Breakdown
- `src/app/page.tsx`: Contains the core application and debounced API requests.
- `src/app/globals.css`: Holds our highly customized color schemas and animations.
- `src/app/layout.tsx`: Base wrapper containing our custom font inclusions and SEO page metadata.
