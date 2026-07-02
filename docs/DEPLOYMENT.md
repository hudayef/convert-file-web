# Deployment Guide

## Recommended Platforms

- Vercel for frontend hosting
- Cloudflare for CDN and SSL
- Docker for containerized deployment

## Vercel

1. Connect the repository to Vercel.
2. Set build command to `npm run build`.
3. Set output directory to `dist`.
4. Deploy.

## Docker

```bash
docker compose up --build
```

## Production Checklist

- Enable HTTPS
- Set environment variables
- Configure cache headers
- Monitor errors and performance
