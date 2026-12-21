# web-magicflow

Sitio web corporativo de **Magicflow Technologies** (`RUC 20616857208`) desarrollado con **React + TypeScript + Vite + Tailwind CSS**.

- **Dominio:** `https://sistemas.magicflowtechnologies.com`
- **Puerto PM2:** `3013`
- **Ruta en servidor:** `/var/www/magicflowweb`

## Desarrollo local

```bash
npm install
npm run dev
```

## Despliegue en VPS (`/var/www/magicflowweb`) con PM2

```bash
mkdir -p /var/www/magicflowweb
cd /var/www/magicflowweb
git clone https://github.com/Magicflow-Technologies/web-magicflow.git .
npm install
npm run build
pm2 start ecosystem.config.cjs
pm2 save
```

### Actualizar una versión posterior

```bash
cd /var/www/magicflowweb
git pull origin main
npm install
npm run build
pm2 reload magicflowweb
```

### Proxy inverso Nginx

El archivo de referencia para `sistemas.magicflowtechnologies.com` está en `deploy/nginx-sistemas.magicflowtechnologies.com.conf`.
