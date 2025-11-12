# 🚀 Configuración Rápida de Google APIs

## ⚡ Versión Ultra-Simplificada

Esta es la guía MÁS SIMPLE posible para configurar Google APIs.

---

## 📋 Lo que necesitas hacer (8 pasos)

### ✅ Paso 1: Crear Proyecto (5 min)

1. Abre: https://console.cloud.google.com/
2. Clic en "Nuevo Proyecto"
3. Nombre: `Legalizacion-Descuentos-UCLA`
4. Clic en "Crear"

---

### ✅ Paso 2: Habilitar APIs (7 min)

1. En el menú, ve a: **APIs y servicios** → **Biblioteca**
2. Busca y habilita estas 3 APIs:
   - ✅ Google Forms API
   - ✅ Google Sheets API
   - ✅ Google Drive API

---

### ✅ Paso 3: Crear Service Account (5 min)

1. Ve a: **APIs y servicios** → **Credenciales**
2. Clic en **"+ CREAR CREDENCIALES"**
3. Selecciona **"Cuenta de servicio"**
4. Nombre: `legalizacion-descuentos-sa`
5. Rol: **Editor**
6. Clic en **"Crear"** y luego **"Listo"**

---

### ✅ Paso 4: Descargar Credenciales (3 min)

1. Haz clic en la Service Account que creaste
2. Ve a la pestaña **"CLAVES"**
3. Clic en **"Agregar clave"** → **"Crear clave nueva"**
4. Formato: **JSON**
5. Se descarga automáticamente
6. **Renombra el archivo a:** `credentials.json`
7. **Muévelo a la raíz de tu proyecto**

---

### ✅ Paso 5: Obtener IDs (7 min)

#### FORM_ID (Ya lo tienes)
```
Tu Form: https://docs.google.com/forms/d/1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs/edit

FORM_ID: 1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs
```

#### SHEET_ID (Debes obtenerlo)

1. **Sube tu Excel a Google Drive**
   - Arrastra tu archivo `.xlsx` a Google Drive
   
2. **Conviértelo a Google Sheets**
   - Clic derecho → "Abrir con" → "Google Sheets"
   
3. **Copia el ID de la URL**
   ```
   URL: https://docs.google.com/spreadsheets/d/[COPIA_ESTO]/edit
   
   Ejemplo: 1XyZ123AbC456DeF789GhI
   ```

---

### ✅ Paso 6: Compartir Recursos (7 min)

#### Encuentra el email de tu Service Account

1. Abre el archivo `credentials.json`
2. Busca la línea `"client_email"`
3. Copia el email completo

Ejemplo:
```json
"client_email": "legalizacion-descuentos-sa@proyecto-123456.iam.gserviceaccount.com"
```

#### Comparte el Google Sheet

1. Abre tu Google Sheet
2. Clic en **"Compartir"**
3. Pega el email de la Service Account
4. Rol: **Editor**
5. **Desactiva** "Notificar a las personas"
6. Clic en **"Compartir"**

#### Comparte el Google Form

1. Abre tu Google Form
2. Clic en los **3 puntos** (⋮)
3. **"Agregar colaboradores"**
4. Pega el email de la Service Account
5. Clic en **"Enviar"**

---

### ✅ Paso 7: Configurar .env (5 min)

1. Abre el archivo `.env` en la raíz del proyecto
2. Si no existe, créalo
3. Copia y pega esto:

```env
# Credenciales
GOOGLE_APPLICATION_CREDENTIALS=credentials.json

# IDs
GOOGLE_FORM_ID=1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs
GOOGLE_SHEET_ID=PEGA_TU_SHEET_ID_AQUI

# Configuración
DRIVE_FOLDER_NAME=Legalizacion descuentos documentos
ADMIN_EMAIL=mario.ortegaal@amigo.edu.co
ALLOWED_DOMAIN=amigo.edu.co
NODE_ENV=development
POLLING_INTERVAL_MINUTES=5
```

4. **IMPORTANTE:** Reemplaza `PEGA_TU_SHEET_ID_AQUI` con tu SHEET_ID real

---

### ✅ Paso 8: Verificar (3 min)

```bash
# Instalar dependencias
npm install

# Verificar configuración
npm run test
```

**Deberías ver:**
```
✅ Archivo credentials.json encontrado
✅ Variables de entorno cargadas
✅ Autenticación exitosa
✅ Conexión con Google Forms
✅ Conexión con Google Sheets
✅ Conexión con Google Drive
```

---

## 🎉 ¡Listo!

Si todos los checks están en verde ✅, ya puedes usar el sistema:

```bash
# Procesar respuestas nuevas
npm start

# Modo automático (cada 5 minutos)
npm run watch
```

---

## 🚨 Si algo falla

### Error: "credentials.json not found"
→ Verifica que el archivo esté en la raíz del proyecto

### Error: "Permission denied"
→ Verifica que compartiste el Sheet y Form con la Service Account

### Error: "SHEET_ID not configured"
→ Edita el .env y agrega tu SHEET_ID

### Otros errores
→ Ve a la guía completa: [API_GOOGLE_SETUP.md](API_GOOGLE_SETUP.md#solución-de-problemas)

---

## 📚 Más Documentación

¿Necesitas más detalles?

| Documento | Para qué |
|-----------|----------|
| [API_GOOGLE_SETUP.md](API_GOOGLE_SETUP.md) | Guía completa con explicaciones |
| [CHECKLIST.md](CHECKLIST.md) | Lista de verificación |
| [GUIA_VISUAL.md](GUIA_VISUAL.md) | Diagramas y visuales |
| [README.md](README.md) | Documentación completa del proyecto |

---

## 📞 Soporte

📧 mario.ortegaal@amigo.edu.co

---

**Universidad Católica Luis Amigó**
Sistema de Legalización de Descuentos Estudiantiles
