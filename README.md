# Cybersecurity Blog

A personal cybersecurity blog built with **Next.js**, **Tailwind CSS**, and **Contentlayer** for publishing technical articles, security research, CTF writeups, and learning notes.

The website is fully static—posts are written in **MDX** and generated at build time, with no backend or database required.

## Features

- ✍️ Write articles using **MDX**
- 🔒 Cybersecurity-focused blog and CTF writeups
- 🏷️ Tag-based organization
- 📚 Dedicated **Work** section for security concepts, research, and authored CTF challenges
- 🌙 Dark & Light mode
- 📱 Responsive design
- ⚡ Static site generation with Next.js
- 🎨 Tailwind CSS styling
- 📖 Syntax highlighting for code blocks
- 📊 Reading time estimation

## Tech Stack

- Next.js 13
- React 18
- Tailwind CSS
- Contentlayer
- MDX
- Pliny

## Project Structure

```text
app/                # Pages and routes
components/         # Reusable UI components
layouts/            # Blog layouts
data/               # Site metadata and blog content
public/             # Static assets
css/                # Global styles
```

## Getting Started

### Clone the repository

```bash
git clone <your-repository-url>
cd <repository-name>
```

### Install dependencies

```bash
yarn
```

### Start the development server

```bash
yarn dev
```

Visit:

```text
http://localhost:3000
```

## Creating Posts

All content is written as **MDX** files.

Place your articles inside the content directory (according to the existing project structure), rebuild the site, and your posts will automatically appear in the blog.

## Customization

Before deploying, update:

- `data/siteMetadata.js`

  - Site title
  - Description
  - Author information
  - Social links
  - SEO metadata

You can also customize:

- Navigation links
- Theme and colors
- Homepage sections
- About page
- Blog layouts

## Deployment

The project can be deployed on any platform supporting Next.js, including:

- Vercel (recommended)
- Netlify
- Cloudflare Pages
- Self-hosted Node.js server

## Acknowledgements

This project is based on the excellent **Tailwind Next.js Starter Blog** by Tim LRX and has been extensively customized for use as a personal cybersecurity blog.
