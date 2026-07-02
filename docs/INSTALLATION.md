# Installation Guide

## Prerequisites

- Node.js 20+
- npm 10+
- Git
- Docker (optional)

## Quick Start

```bash
git clone <repository-url>
cd convert-file-web
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Docker

```bash
docker build -t convert-file-web .
docker run -p 3000:3000 convert-file-web
```
