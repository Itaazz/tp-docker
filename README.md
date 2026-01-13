## Add your information in .env file folowing the .env.example file.

MYSQL_ROOT_PASSWORD=your_root_password
MYSQL_DATABASE=tododb
MYSQL_USER=todouser
MYSQL_PASSWORD=your_password
DB_PORT=3306
APP_PORT=3000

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