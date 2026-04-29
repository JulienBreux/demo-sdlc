# Specification: Build core Svelte timer application and Dockerize

## Overview
Develop a single-page Svelte application that functions as a simple countdown timer, built with TypeScript and Tailwind CSS, and package it within a Docker container using Nginx.

## User Stories
1. As a user, I want to select a predefined time (5s, 30s, 1m) so I can quickly start a timer.
2. As a user, I want to input my own custom time so I am not limited to the presets.
3. As a user, I want to hear a sound when the timer finishes so I don't have to watch the screen constantly.

## Functional Requirements
- **Central Timer Display:** The remaining time is displayed clearly in the center of the screen.
- **Visual Progress Indicator:** A decreasing ring or progress bar accurately reflects the timer's progress.
- **Controls:** A "Start" button initiates the timer and toggles to a "Stop" button. When stopped, a "Reset" action reverts to the initial selection.
- **Time Input:** A dropdown for predefined times (5s, 30s, 1m) and an input field for custom times.
- **Audio:** An audio alert plays when the countdown reaches zero.

## Non-Functional Requirements
- **Tech Stack:** Svelte (via Vite), TypeScript, Tailwind CSS.
- **Containerization:** The app must be fully contained and served via Docker and Nginx.
- **Accessibility:** Ensure keyboard navigation and contrast (Basic Accessibility).
- **UX/UI:** Minimalist and modern tone, clear visual hierarchy, mobile-first design, preventative UI error handling.