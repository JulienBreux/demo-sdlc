# Timer

A minimalist and modern countdown timer application built with Svelte 5 and Tailwind CSS.

## Features

- **Central Timer Display:** High-visibility countdown in the center of the screen.
- **Predefined Presets:** Quickly select 5s, 30s, or 1m intervals.
- **Custom Input:** Enter any duration in seconds.
- **Visual Progress:** A circular progress ring that depletes as time passes.
- **Audio Alerts:** A procedural beep plays when the timer reaches zero.
- **Responsive Design:** Optimized for both desktop and mobile devices.

## Tech Stack

- **Frontend:** [Svelte 5](https://svelte.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/)
- **Build Tool:** [Vite 6](https://vite.dev/)
- **Testing:** [Vitest](https://vitest.dev/), [happy-dom](https://github.com/capricorn86/happy-dom)
- **Deployment:** [Docker](https://www.docker.com/), [Nginx](https://www.nginx.com/)

## Getting Started

### Prerequisites

- Node.js (v20.17.0+)
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Testing

```bash
npm test
```

### Build

```bash
npm run build
```

## Docker

### Build and Run with Docker

```bash
docker build -t timer-app .
docker run -p 8080:8080 timer-app
```

Then open `http://localhost:8080` in your browser.

---
By Julien Breux with <3
