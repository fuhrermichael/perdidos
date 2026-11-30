# Red Vancouver — Proyecto Android con Capacitor (.APK)

Este paquete contiene la aplicación completa lista para generar tu `.apk` de Android, incluyendo:
- Muro comunitario de búsqueda con carga de fotografías y generación de carteles imprimibles.
- Panel de moderación para aprobar o desaprobar publicaciones (protegido con tu PIN privado de 4 dígitos mediante hash SHA-256).
- Guía de acción inmediata y directorio verificado (VPD, RCMP, VictimLinkBC, Crisis Centre B.C.).
- Crédito de plataforma 100% gratuita diseñada por **Michael Fuhrer** y bloque **Con el apoyo de Latin American Migrant Support Society** con su logotipo.

---

## Opción 1: Obtener el `.apk` gratis en la nube (sin instalar Android Studio)
Este proyecto incluye un flujo automático en `.github/workflows/build-apk.yml`:
1. Crea un repositorio gratuito en [GitHub](https://github.com/) y sube todo el contenido de esta carpeta (asegúrate de incluir la carpeta oculta `.github/`).
2. En tu repositorio de GitHub, ve a la pestaña **Actions**.
3. Selecciona **Compilar APK Android (Red Vancouver)** y pulsa **Run workflow** (o espera unos minutos tras subir los archivos).
4. Al terminar, entra a la ejecución completada y descarga el archivo **Red-Vancouver-APK** (`app-debug.apk`) para instalarlo en tu celular Android.

---

## Opción 2: Compilar el `.apk` en tu computadora (con Android Studio)
Requisitos: [Node.js](https://nodejs.org/) (LTS) y [Android Studio](https://developer.android.com/studio) con el Android SDK instalado.

```bash
# 1. Instalar Capacitor y la plataforma Android
npm install

# 2. Crear la carpeta nativa /android
npx cap add android

# 3. Copiar la web (www/) y logos al proyecto Android
npx cap sync android

# 4. Abrir en Android Studio
npx cap open android
```

En Android Studio, ve a **Build → Build Bundle(s) / APK(s) → Build APK(s)** para pruebas, o **Generate Signed App Bundle / APK** para publicar en Google Play.

## Fuentes oficiales incluidas en la app
- [Vancouver Police Department — Report a Missing Person](https://vpd.ca/crime-prevention-safety/reporting-a-missing-person/)
- [RCMP British Columbia — Reporting a Missing Person](https://rcmp.ca/en/bc/contact/report-missing-persons)
- [VictimLinkBC — Gobierno de Columbia Británica](https://www2.gov.bc.ca/gov/content/justice/criminal-justice/victims-of-crime/victimlinkbc)
