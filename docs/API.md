# API Documentation

This project currently focuses on client-side file processing in the browser.

## Planned API Endpoints

### Health Check

```http
GET /health
```

Response:

```json
{
  "status": "ok"
}
```

### Convert Image

```http
POST /api/convert/image
```

### Compress PDF

```http
POST /api/convert/pdf/compress
```

### PDF to Image

```http
POST /api/convert/pdf/image
```

### Word to PDF

```http
POST /api/convert/word/pdf
```

## Authentication

When backend endpoints are introduced, authentication will use bearer tokens.
