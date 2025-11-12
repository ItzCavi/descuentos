# ✅ Lista de Verificación - Configuración Google APIs

## 📋 Resumen

Usa esta lista para verificar que completaste todos los pasos necesarios.

**Tiempo total estimado:** 30-45 minutos

---

## Antes de Empezar

- [ ] Tengo una cuenta de Google (Gmail)
- [ ] Tengo acceso a Google Cloud Console
- [ ] Mi Google Form está creado
- [ ] Mi Excel está listo para subir
- [ ] Tengo 30-45 minutos disponibles

---

## Paso 1: Google Cloud Project (5 min)

- [ ] Abrí [Google Cloud Console](https://console.cloud.google.com/)
- [ ] Creé un nuevo proyecto
- [ ] Nombre del proyecto: `Legalizacion-Descuentos-UCLA`
- [ ] El proyecto está seleccionado (visible en la barra superior)

📖 [Ver guía detallada](API_GOOGLE_SETUP.md#paso-1-crear-proyecto-en-google-cloud)

---

## Paso 2: Habilitar APIs (7 min)

- [ ] Fui a "APIs y servicios" → "Biblioteca"
- [ ] Habilitada: **Google Forms API** ✅
- [ ] Habilitada: **Google Sheets API** ✅
- [ ] Habilitada: **Google Drive API** ✅
- [ ] Verifiqué en "Panel" que las 3 APIs aparecen como habilitadas

📖 [Ver guía detallada](API_GOOGLE_SETUP.md#paso-2-habilitar-las-apis)

---

## Paso 3: Service Account (5 min)

- [ ] Fui a "APIs y servicios" → "Credenciales"
- [ ] Creé una nueva Service Account
- [ ] Nombre: `legalizacion-descuentos-sa`
- [ ] Rol asignado: **Editor**
- [ ] Copié el email de la Service Account:
  ```
  _________________________________@_____________.iam.gserviceaccount.com
  ```

📖 [Ver guía detallada](API_GOOGLE_SETUP.md#paso-3-crear-service-account)

---

## Paso 4: Credenciales (3 min)

- [ ] Accedí a mi Service Account
- [ ] Fui a la pestaña "Claves"
- [ ] Creé una nueva clave en formato **JSON**
- [ ] Descargué el archivo
- [ ] Renombré el archivo a: `credentials.json`
- [ ] Moví el archivo a la raíz del proyecto:
  ```
  Legalizacion descuentos/
  ├── credentials.json  ← AQUÍ
  ├── package.json
  └── ...
  ```
- [ ] Agregué `credentials.json` al `.gitignore`

📖 [Ver guía detallada](API_GOOGLE_SETUP.md#paso-4-descargar-credenciales)

---

## Paso 5: Obtener IDs (7 min)

### FORM_ID

- [ ] Abrí mi Google Form
- [ ] Copié el ID de la URL:
  ```
  https://docs.google.com/forms/d/[FORM_ID]/edit
  ```
- [ ] Mi FORM_ID es:
  ```
  1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs
  ```

### SHEET_ID (IMPORTANTE)

- [ ] Subí mi Excel a Google Drive
- [ ] Abrí el archivo con Google Sheets
- [ ] Copié el ID de la URL:
  ```
  https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit
  ```
- [ ] Mi SHEET_ID es:
  ```
  _________________________________________________
  ```

### FOLDER_ID (Opcional)

- [ ] Creé/abrí carpeta en Drive (opcional)
- [ ] Copié el ID si lo necesito:
  ```
  _________________________________________________
  ```

📖 [Ver guía detallada](API_GOOGLE_SETUP.md#paso-5-obtener-ids-de-recursos)

---

## Paso 6: Compartir Recursos (7 min)

### Google Sheet

- [ ] Abrí mi Google Sheet
- [ ] Hice clic en "Compartir"
- [ ] Pegué el email de la Service Account
- [ ] Seleccioné rol: **Editor**
- [ ] Desactivé "Notificar a las personas"
- [ ] Hice clic en "Compartir"
- [ ] Verifiqué que el email aparece en la lista de acceso

### Google Form

- [ ] Abrí mi Google Form
- [ ] Hice clic en los 3 puntos (⋮)
- [ ] Seleccioné "Agregar colaboradores"
- [ ] Pegué el email de la Service Account
- [ ] Hice clic en "Enviar"

### Google Drive (Opcional)

- [ ] Compartí la carpeta de Drive (si configuré FOLDER_ID)
- [ ] Email de Service Account agregado
- [ ] Rol: **Editor**

📖 [Ver guía detallada](API_GOOGLE_SETUP.md#paso-6-compartir-recursos)

---

## Paso 7: Variables de Entorno (5 min)

- [ ] Creé/edité el archivo `.env` en la raíz del proyecto
- [ ] Configuré las variables:

```env
# Credenciales
GOOGLE_APPLICATION_CREDENTIALS=credentials.json

# IDs (REEMPLAZAR con tus valores)
GOOGLE_FORM_ID=1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs
GOOGLE_SHEET_ID=_____________________________________
GOOGLE_DRIVE_ROOT_FOLDER_ID=

# Configuración
DRIVE_FOLDER_NAME=Legalizacion descuentos documentos
ADMIN_EMAIL=mario.ortegaal@amigo.edu.co
ALLOWED_DOMAIN=amigo.edu.co
NODE_ENV=development
POLLING_INTERVAL_MINUTES=5
```

- [ ] Reemplacé `GOOGLE_SHEET_ID` con mi ID real
- [ ] Guardé el archivo `.env`
- [ ] Agregué `.env` al `.gitignore`

📖 [Ver guía detallada](API_GOOGLE_SETUP.md#paso-7-configurar-variables-de-entorno)

---

## Paso 8: Verificar (3 min)

- [ ] Instalé dependencias:
  ```bash
  npm install
  ```

- [ ] Ejecuté el test:
  ```bash
  npm run test
  ```

- [ ] Vi estos mensajes de éxito:
  - [ ] ✅ Archivo credentials.json encontrado
  - [ ] ✅ Variables de entorno cargadas
  - [ ] ✅ Autenticación exitosa
  - [ ] ✅ Conexión con Google Forms
  - [ ] ✅ Conexión con Google Sheets
  - [ ] ✅ Conexión con Google Drive

📖 [Ver guía detallada](API_GOOGLE_SETUP.md#paso-8-verificar-configuración)

---

## 🎉 ¡Configuración Completa!

Si marcaste todas las casillas, ¡felicidades! Ya puedes usar el sistema.

### Próximos pasos:

```bash
# Procesar respuestas nuevas
npm start

# Modo automático (cada 5 minutos)
npm run watch

# Procesar todas las respuestas
npm run process-all
```

---

## ❌ Si algo falló

### Errores comunes:

| Síntoma | Solución |
|---------|----------|
| ❌ "credentials.json not found" | Verifica que el archivo esté en la raíz del proyecto |
| ❌ "Permission denied" | Comparte el Sheet/Form con la Service Account |
| ❌ "SHEET_ID not configured" | Edita el `.env` y agrega tu SHEET_ID |
| ❌ "API not enabled" | Habilita las 3 APIs en Google Cloud Console |

📖 [Ver solución de problemas completa](API_GOOGLE_SETUP.md#solución-de-problemas)

---

## 📚 Recursos Adicionales

- 📖 [Guía Completa de APIs](API_GOOGLE_SETUP.md)
- 📖 [README Principal](README.md)
- 📖 [Inicio Rápido](INICIO_RAPIDO.md)
- 📧 Soporte: mario.ortegaal@amigo.edu.co

---

## 🔄 Mantenimiento

### Cada 90 días:

Las claves de Service Account no expiran, pero es buena práctica:

- [ ] Revisar que las APIs sigan habilitadas
- [ ] Verificar que los permisos estén correctos
- [ ] Hacer backup de `credentials.json`

### Si cambias de computadora:

- [ ] Copiar `credentials.json`
- [ ] Copiar `.env`
- [ ] Ejecutar `npm install`
- [ ] Ejecutar `npm run test`

---

**Universidad Católica Luis Amigó**
Sistema de Legalización de Descuentos Estudiantiles
