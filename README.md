# VA Website

## Construir y publicar el sitio

Ejecute desde la raíz de `va-website`:

```bash
docker login
docker build -t fabrizziocastro/websites-containers:va-website .
docker push fabrizziocastro/websites-containers:va-website
```

El build usa `https://vaprofesionales.com` como URL pública. Puede pasar
`NEXT_PUBLIC_SITE_URL` y `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` como
argumentos de build cuando corresponda.

## Desplegar las imágenes publicadas en la VM

El [Compose](docker-compose.yml) usa las etiquetas `va-website` y
`va-backend` de `fabrizziocastro/websites-containers`. Guarde las variables
del backend en `../va-backend/.env` con permisos `600`. Para esta configuración
basta ese archivo. Confirme que existe la red `websites-network` y respalde
Postgres antes de migrar.

```bash
docker compose --profile backend pull va-website va-backend
docker compose --profile backend run --rm --no-deps va-backend alembic upgrade head
docker compose --profile backend up -d --no-build --wait va-website va-backend
curl -fsS http://127.0.0.1:8011/health
```

El sitio escucha en el puerto `3010` y la API en el `8011`, ambos en
loopback para el proxy HTTPS. El portal contable se publica en Firebase Hosting.
