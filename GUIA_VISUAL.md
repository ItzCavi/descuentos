# 🎨 Guía Visual Rápida - Configuración Google APIs

## 🗺️ Mapa del Proceso

```
┌─────────────────────────────────────────────────────────────┐
│                    CONFIGURACIÓN GOOGLE APIs                 │
│                         (30-45 minutos)                      │
└─────────────────────────────────────────────────────────────┘
                              ↓
        ┌─────────────────────┴─────────────────────┐
        ↓                                           ↓
┌───────────────┐                          ┌───────────────┐
│  PASO 1-4     │                          │  PASO 5-8     │
│  Google Cloud │                          │  Configuración│
│  (20 min)     │                          │  Local (15min)│
└───────────────┘                          └───────────────┘
        ↓                                           ↓
┌───────────────┐                          ┌───────────────┐
│ • Proyecto    │                          │ • Obtener IDs │
│ • APIs        │                          │ • Compartir   │
│ • Service Acc │                          │ • .env        │
│ • credentials │                          │ • Verificar   │
└───────────────┘                          └───────────────┘
```

---

## 📋 Flujo Visual Completo

```
INICIO
  │
  ├─► 1. Crear Proyecto Google Cloud
  │   └─► Nombre: "Legalizacion-Descuentos-UCLA"
  │
  ├─► 2. Habilitar APIs
  │   ├─► Google Forms API ✓
  │   ├─► Google Sheets API ✓
  │   └─► Google Drive API ✓
  │
  ├─► 3. Crear Service Account
  │   ├─► Nombre: "legalizacion-descuentos-sa"
  │   ├─► Rol: Editor
  │   └─► Copiar email: xxx@xxx.iam.gserviceaccount.com
  │
  ├─► 4. Descargar Credenciales
  │   ├─► Formato: JSON
  │   ├─► Renombrar: credentials.json
  │   └─► Ubicar en: /raíz-del-proyecto/
  │
  ├─► 5. Obtener IDs
  │   ├─► FORM_ID (de la URL del Form)
  │   └─► SHEET_ID (de la URL del Sheet)
  │
  ├─► 6. Compartir Recursos
  │   ├─► Sheet → Compartir con Service Account (Editor)
  │   └─► Form → Agregar Service Account como colaborador
  │
  ├─► 7. Configurar .env
  │   ├─► GOOGLE_FORM_ID=...
  │   ├─► GOOGLE_SHEET_ID=...
  │   └─► GOOGLE_APPLICATION_CREDENTIALS=credentials.json
  │
  └─► 8. Verificar
      ├─► npm install
      ├─► npm run test
      └─► ✅ Todos los checks en verde
```

---

## 🎯 Diagrama de Componentes

```
┌─────────────────────────────────────────────────────────────┐
│                      TU APLICACIÓN                           │
│                   (Node.js + Express)                        │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ Autenticación
                       ↓
┌─────────────────────────────────────────────────────────────┐
│                   credentials.json                           │
│              (Service Account Keys)                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ Acceso a APIs
                       ↓
        ┌──────────────┴──────────────┐
        ↓              ↓               ↓
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Google Forms │ │Google Sheets │ │ Google Drive │
│     API      │ │     API      │ │     API      │
└──────┬───────┘ └──────┬───────┘ └──────┬───────┘
       │                │                │
       ↓                ↓                ↓
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│  Tu Form     │ │  Tu Sheet    │ │ Tus Carpetas │
│ (Respuestas) │ │   (Excel)    │ │ (Documentos) │
└──────────────┘ └──────────────┘ └──────────────┘
```

---

## 🔑 Anatomía de los IDs

### FORM_ID
```
https://docs.google.com/forms/d/1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs/edit
                                │                                          │
                                └──────────── FORM_ID ────────────────────┘
```

### SHEET_ID
```
https://docs.google.com/spreadsheets/d/1XyZ123AbC456DeF789GhI/edit#gid=0
                                        │                    │
                                        └──── SHEET_ID ──────┘
```

### FOLDER_ID (Opcional)
```
https://drive.google.com/drive/folders/1xYzAbC123DeFgHi456JkLmNo789PqRsT
                                        │                          │
                                        └──────── FOLDER_ID ───────┘
```

---

## 📁 Estructura de Archivos

```
Legalizacion descuentos/
│
├── 📄 credentials.json          ← Credenciales de Google (CRÍTICO)
├── 📄 .env                      ← Variables de entorno (CRÍTICO)
├── 📄 .env.example              ← Plantilla de .env
├── 📄 package.json              ← Dependencias
│
├── 📖 README.md                 ← Documentación principal
├── 📖 API_GOOGLE_SETUP.md       ← Guía completa de APIs
├── 📖 CHECKLIST.md              ← Lista de verificación
├── 📖 INICIO_RAPIDO.md          ← Guía rápida
├── 📖 RESUMEN_CONFIGURACION_API.md  ← Resumen ejecutivo
├── 📖 GUIA_VISUAL.md            ← Esta guía
│
├── 📁 src/
│   ├── 📁 config/
│   │   └── config.js            ← Configuración central
│   ├── 📁 services/
│   │   ├── authService.js       ← Autenticación
│   │   ├── formService.js       ← Leer Forms
│   │   ├── sheetService.js      ← Escribir Sheets
│   │   └── driveService.js      ← Gestionar Drive
│   ├── 📁 controllers/
│   │   └── mvpController.js     ← Lógica principal
│   ├── 📁 models/
│   │   └── studentModel.js      ← Modelo de datos
│   ├── 📁 utils/
│   │   ├── logger.js            ← Sistema de logs
│   │   └── tracker.js           ← Control de procesadas
│   └── index.js                 ← Punto de entrada
│
├── 📁 data/
│   └── procesadas.json          ← Registro de procesadas
│
└── 📁 logs/
    ├── combined.log             ← Todos los logs
    └── error.log                ← Solo errores
```

---

## 🔄 Flujo de Datos

```
┌─────────────┐
│   Usuario   │
│ llena Form  │
└──────┬──────┘
       │
       ↓
┌─────────────────────┐
│   Google Form       │
│  (Respuestas)       │
└──────┬──────────────┘
       │
       │ 1. Leer respuestas
       ↓
┌─────────────────────┐
│  Tu Aplicación      │
│  (Node.js)          │
└──────┬──────────────┘
       │
       ├─► 2. Validar datos
       │
       ├─► 3. Crear carpeta
       │   └─► Google Drive
       │
       ├─► 4. Subir documentos
       │   └─► Google Drive
       │
       └─► 5. Actualizar Excel
           └─► Google Sheets
```

---

## ⚙️ Configuración del .env

```
┌─────────────────────────────────────────────────────────┐
│                    Archivo .env                          │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  GOOGLE_APPLICATION_CREDENTIALS=credentials.json         │
│  ↑                                                       │
│  └─ Ruta al archivo de credenciales                     │
│                                                          │
│  GOOGLE_FORM_ID=1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK...     │
│  ↑                                                       │
│  └─ ID del formulario (de la URL)                       │
│                                                          │
│  GOOGLE_SHEET_ID=1XyZ123AbC456DeF789GhI                 │
│  ↑                                                       │
│  └─ ID del Excel en Google Sheets (DEBES configurar)    │
│                                                          │
│  GOOGLE_DRIVE_ROOT_FOLDER_ID=                           │
│  ↑                                                       │
│  └─ Opcional (se crea automáticamente si está vacío)    │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 🔐 Permisos y Compartir

```
┌──────────────────────────────────────────────────────────┐
│              Service Account Email                        │
│  legalizacion-descuentos-sa@proyecto-123.iam.gserviceaccount.com
└────────────────────┬─────────────────────────────────────┘
                     │
                     │ Compartir con rol "Editor"
                     │
        ┌────────────┼────────────┐
        ↓            ↓            ↓
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ Google Sheet │ │ Google Form  │ │ Google Drive │
│   (Excel)    │ │ (Formulario) │ │  (Carpeta)   │
│              │ │              │ │              │
│ Rol: Editor  │ │ Colaborador  │ │ Rol: Editor  │
└──────────────┘ └──────────────┘ └──────────────┘
```

---

## ✅ Checklist Visual

```
ANTES DE EMPEZAR
☐ Cuenta de Google
☐ 30-45 minutos disponibles
☐ Form creado
☐ Excel listo

GOOGLE CLOUD (20 min)
☐ Proyecto creado
☐ Google Forms API habilitada
☐ Google Sheets API habilitada
☐ Google Drive API habilitada
☐ Service Account creada
☐ credentials.json descargado

CONFIGURACIÓN LOCAL (15 min)
☐ credentials.json en raíz
☐ FORM_ID obtenido
☐ SHEET_ID obtenido
☐ Sheet compartido con Service Account
☐ Form compartido con Service Account
☐ .env configurado

VERIFICACIÓN (5 min)
☐ npm install ejecutado
☐ npm run test ejecutado
☐ Todos los checks ✅

¡LISTO PARA USAR!
```

---

## 🚨 Semáforo de Errores

```
🔴 CRÍTICO (No funciona nada)
├─ credentials.json no encontrado
├─ APIs no habilitadas
└─ Service Account sin permisos

🟡 ADVERTENCIA (Funciona parcialmente)
├─ SHEET_ID no configurado
├─ Permisos insuficientes (Lector en vez de Editor)
└─ Documentos adjuntos no se procesan

🟢 TODO BIEN
├─ npm run test → Todos ✅
├─ Logs sin errores
└─ Respuestas procesadas correctamente
```

---

## 📊 Tiempo Estimado por Paso

```
Paso 1: Crear Proyecto          ████░░░░░░  5 min
Paso 2: Habilitar APIs          ███████░░░  7 min
Paso 3: Service Account         █████░░░░░  5 min
Paso 4: Descargar credentials   ███░░░░░░░  3 min
Paso 5: Obtener IDs             ███████░░░  7 min
Paso 6: Compartir recursos      ███████░░░  7 min
Paso 7: Configurar .env         █████░░░░░  5 min
Paso 8: Verificar               ███░░░░░░░  3 min
                                ──────────
                        TOTAL:  42 minutos
```

---

## 🎓 Rutas de Aprendizaje

```
┌─────────────────────────────────────────────────────────┐
│              ¿Cuál es tu nivel?                          │
└─────────────────────────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        ↓                 ↓                 ↓
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ PRINCIPIANTE │  │  INTERMEDIO  │  │   AVANZADO   │
│              │  │              │  │              │
│ Primera vez  │  │ Conoces GCP  │  │ Experto GCP  │
│ con Google   │  │ básicamente  │  │              │
│ Cloud        │  │              │  │              │
└──────┬───────┘  └──────┬───────┘  └──────┬───────┘
       │                 │                 │
       ↓                 ↓                 ↓
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ API_GOOGLE_  │  │  CHECKLIST   │  │ INICIO_      │
│ SETUP.md     │  │  .md         │  │ RAPIDO.md    │
│              │  │              │  │              │
│ 30-45 min    │  │ 15-20 min    │  │ 10 min       │
│ Detallado    │  │ Lista rápida │  │ Solo pasos   │
└──────────────┘  └──────────────┘  └──────────────┘
```

---

## 🔗 Enlaces Rápidos

```
📖 DOCUMENTACIÓN
├─ API_GOOGLE_SETUP.md ────► Guía completa paso a paso
├─ CHECKLIST.md ───────────► Lista de verificación
├─ INICIO_RAPIDO.md ───────► Guía rápida
├─ RESUMEN_CONFIGURACION_API.md ► Resumen ejecutivo
├─ GUIA_VISUAL.md ─────────► Esta guía
└─ README.md ──────────────► Documentación principal

🌐 RECURSOS EXTERNOS
├─ Google Cloud Console ───► https://console.cloud.google.com/
├─ Google Forms API ───────► https://developers.google.com/forms/api
├─ Google Sheets API ──────► https://developers.google.com/sheets/api
└─ Google Drive API ───────► https://developers.google.com/drive/api

📧 SOPORTE
└─ mario.ortegaal@amigo.edu.co
```

---

## 💡 Tips Visuales

### ✅ Hacer
```
✓ Guardar credentials.json en la raíz
✓ Compartir recursos con Service Account
✓ Usar rol "Editor" (no "Lector")
✓ Verificar con npm run test
✓ Revisar logs en caso de error
```

### ❌ No Hacer
```
✗ Subir credentials.json a GitHub
✗ Compartir .env públicamente
✗ Usar rol "Lector" (insuficiente)
✗ Olvidar compartir recursos
✗ Ignorar los logs de error
```

---

**Universidad Católica Luis Amigó**
Sistema de Legalización de Descuentos Estudiantiles

📖 Para más detalles, consulta [API_GOOGLE_SETUP.md](API_GOOGLE_SETUP.md)
