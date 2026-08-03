# DEZAI Club & Labs - Premium Executive Website

This repository contains the Next.js source code for the **DEZAI Club & Labs** presentation website. The platform is designed with a "Series A" enterprise aesthetic to showcase the global campus network, 5-stage research pipeline, and layered dashboards.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4, `shadcn/ui`
- **Animations**: Framer Motion, GSAP
- **Icons**: Lucide React
- **Language**: TypeScript

## Prerequisites
To run this project on a new laptop, you will need:
- [Node.js](https://nodejs.org/en/) (Version 18.17.0 or newer is required for Next.js, but v20+ is recommended).
- [Git](https://git-scm.com/) installed on your machine.

## Getting Started (Setup Instructions)

Follow these steps to get the development environment running on a new machine:

### 1. Clone the repository
If this project is hosted on GitHub, clone it. Otherwise, transfer the project folder to the new laptop.
```bash
git clone <your-repository-url>
cd dezai-web
```

### 2. Install dependencies
Run the following command in the terminal to install all necessary packages (Next.js, Tailwind, Framer Motion, etc.):
```bash
npm install
```

### 3. Run the development server
Start the local development server to view and edit the website:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The page will auto-update as you edit the files.

## Project Structure
- `src/app/`: Contains all the Next.js routes (Home, Domains, Dashboards, How-it-works, Leadership, Partnerships).
- `src/components/`: Reusable React components (Navbar, AnimatedSections, UI elements).
- `src/lib/`: Utility functions (e.g., Tailwind class merging).
- `public/`: Static assets (Logos, SVGs).

## Building for Production
When you are ready to deploy the application, build the optimized production version:
```bash
npm run build
```
You can then start the production server locally with:
```bash
npm start
```

## Deployment
The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new). Simply import this repository to Vercel, and it will automatically build and deploy.
