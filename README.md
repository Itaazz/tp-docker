## Build application with Docker


Build the application image with:

```bash
docker compose build --no-cache
docker compose up -d
```

Rebuild the application image with:

```bash
docker compose down
docker compose build --no-cache app
docker compose up -d app
```