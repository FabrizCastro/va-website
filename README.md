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

## Desplegar el sitio en la VM

Desde `/opt/websites/projects/va-website`, confirme que exista la red
`websites-network` y ejecute:

```bash
docker compose pull
docker compose up -d --no-build --wait
curl -fsS http://127.0.0.1:3010/ -o /dev/null
```

El sitio escucha en `127.0.0.1:3010` para el proxy HTTPS. La API se
despliega desde su propio repositorio y el portal contable desde Firebase Hosting.
