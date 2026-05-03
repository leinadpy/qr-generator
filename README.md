# QR Generator

App web simple para generar códigos QR a partir de un link (PDF, formulario, imagen, etc.) y descargarlos como PNG.

Stack: Vite + React 19 + Tailwind v4 + [qrcode.react](https://github.com/zpao/qrcode.react). Despliegue en Firebase Hosting.

## Desarrollo local

```powershell
pnpm install
pnpm dev
```

Abre http://localhost:5173.

## Build de producción

```powershell
pnpm build      # genera dist/
pnpm preview    # sirve dist/ localmente para verificar
```

## Despliegue en Firebase Hosting

Hay dos caminos según cómo quieras organizarlo. Elige uno.

### Opción A — usar el mismo proyecto de Firebase que `rifa`, con un site adicional

1. En la consola de Firebase, abre tu proyecto y ve a **Hosting → Add another site**. Crea un site con un ID único (ej. `qr-generator-tuid`). Ese ID será el subdominio `.web.app`.

2. Desde la carpeta del proyecto:

   ```powershell
   firebase login                              # solo si no estás logueado
   firebase use --add                          # elige el proyecto, alias "default"
   firebase target:apply hosting qr <SITE_ID>  # asocia el target "qr" al site
   ```

3. Reemplaza la sección `hosting` de [firebase.json](./firebase.json) por esta versión con `target` (necesario cuando hay varios sites en el mismo proyecto):

   ```json
   {
     "hosting": {
       "target": "qr",
       "public": "dist",
       "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
       "rewrites": [{ "source": "**", "destination": "/index.html" }]
     }
   }
   ```

4. Build y deploy:

   ```powershell
   pnpm build
   firebase deploy --only hosting:qr
   ```

### Opción B — proyecto de Firebase nuevo y separado

```powershell
firebase login
firebase projects:create qr-generator-tuid   # o créalo desde la consola
firebase use --add                            # elige el nuevo proyecto, alias "default"
pnpm build
firebase deploy --only hosting
```

En este caso `firebase.json` queda como está (sin `target`).

## Notas

- `.firebaserc` está en `.gitignore` porque guarda el alias del proyecto local. Cada máquina lo regenera con `firebase use --add`.
- El nivel de corrección de errores (ECC) recomendado para QRs impresos es **M** o **Q**. **H** tolera más daño físico pero hace el QR más denso.
- El "margen blanco (quiet zone)" debe estar activo si vas a imprimir el QR — los lectores lo necesitan para detectar los bordes.
