# 📝 Resumen Ejecutivo: Configuración de Google APIs

## 🎯 Objetivo

Este documento es un resumen ejecutivo de la configuración de Google APIs para el Sistema de Legalización de Descuentos Estudiantiles.

---

## 📚 Documentación Disponible

| Documento | Propósito | Audiencia | Tiempo |
|-----------|-----------|-----------|--------|
| **[API_GOOGLE_SETUP.md](API_GOOGLE_SETUP.md)** | Guía completa paso a paso con explicaciones detalladas | Principiantes, primera configuración | 30-45 min |
| **[CHECKLIST.md](CHECKLIST.md)** | Lista de verificación rápida | Usuarios con experiencia en Google Cloud | 15-20 min |
| **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)** | Pasos esenciales sin explicaciones extensas | Expertos, configuración rápida | 10 min |
| **[.env.example](.env.example)** | Plantilla de configuración con comentarios | Todos los usuarios | 5 min |
| **[README.md](README.md)** | Documentación completa del proyecto | Todos los usuarios | - |

---

## 🔑 Conceptos Clave

### ¿Qué es una API de Google?

Una **API** (Application Programming Interface) es un puente que permite que tu aplicación se comunique con los servicios de Google.

**Analogía simple:**
- Google = Banco 🏦
- API = Cajero automático 🏧
- Tu aplicación = Tu tarjeta 💳
- Credenciales = Tu PIN 🔐

### ¿Qué es una Service Account?

Una **Service Account** es como un "usuario robot" que actúa en nombre de tu aplicación de forma automática, sin necesidad de que un humano inicie sesión cada vez.

**Ventajas:**
- ✅ Automatización completa
- ✅ No requiere intervención humana
- ✅ Más seguro para scripts y procesos automáticos
- ✅ No expira la sesión

---

## 🛠️ Componentes Necesarios

### 1. Proyecto en Google Cloud

**¿Qué es?** Un contenedor que agrupa todas las configuraciones de tu aplicación.

**¿Cómo crearlo?**
- Ve a [Google Cloud Console](https://console.cloud.google.com/)
- Crea un nuevo proyecto
- Nombre sugerido: `Legalizacion-Descuentos-UCLA`

### 2. APIs Habilitadas

**APIs necesarias:**
- ✅ Google Forms API (leer respuestas del formulario)
- ✅ Google Sheets API (escribir en el Excel)
- ✅ Google Drive API (crear carpetas y subir archivos)

**¿Dónde?** Google Cloud Console → APIs y servicios → Biblioteca

### 3. Service Account

**¿Qué hace?** Actúa como el "usuario" que ejecuta las operaciones automáticamente.

**Configuración:**
- Nombre: `legalizacion-descuentos-sa`
- Rol: **Editor**
- Genera una clave JSON (credentials.json)

### 4. Credenciales (credentials.json)

**¿Qué es?** Archivo JSON que contiene las "llaves" de autenticación.

**Ubicación:** Raíz del proyecto
```
Legalizacion descuentos/
├── credentials.json  ← AQUÍ
├── package.json
└── ...
```

**⚠️ SEGURIDAD:**
- NUNCA subir a GitHub
- NUNCA compartir públicamente
- Agregar a `.gitignore`

### 5. IDs de Recursos

**IDs necesarios:**

| ID | ¿Qué identifica? | ¿Dónde obtenerlo? | ¿Obligatorio? |
|----|------------------|-------------------|---------------|
| **FORM_ID** | Tu Google Form | URL del formulario | ✅ Sí |
| **SHEET_ID** | Tu Google Sheet | URL del spreadsheet | ✅ Sí |
| **FOLDER_ID** | Carpeta en Drive | URL de la carpeta | ❌ No |

**Ejemplo de extracción:**
```
Form URL:
https://docs.google.com/forms/d/[ESTE_ES_EL_FORM_ID]/edit

Sheet URL:
https://docs.google.com/spreadsheets/d/[ESTE_ES_EL_SHEET_ID]/edit

Drive URL:
https://drive.google.com/drive/folders/[ESTE_ES_EL_FOLDER_ID]
```

### 6. Permisos Compartidos

**⚠️ PASO CRÍTICO:** Debes compartir tus recursos con la Service Account.

**¿Qué compartir?**
- ✅ Google Sheet → Rol: Editor
- ✅ Google Form → Agregar como colaborador
- ✅ Carpeta Drive (opcional) → Rol: Editor

**Email a compartir:** El que aparece en `credentials.json` como `client_email`

Ejemplo:
```
legalizacion-descuentos-sa@proyecto-123456.iam.gserviceaccount.com
```

### 7. Variables de Entorno (.env)

**Configuración mínima requerida:**
```env
GOOGLE_APPLICATION_CREDENTIALS=credentials.json
GOOGLE_FORM_ID=1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs
GOOGLE_SHEET_ID=TU_SHEET_ID_AQUI  # ⚠️ DEBES configurar
```

---

## ✅ Checklist Rápido

### Antes de empezar
- [ ] Tengo cuenta de Google
- [ ] Tengo 30-45 minutos disponibles
- [ ] Mi Form está creado
- [ ] Mi Excel está listo

### Configuración
- [ ] Proyecto creado en Google Cloud
- [ ] 3 APIs habilitadas (Forms, Sheets, Drive)
- [ ] Service Account creada
- [ ] credentials.json descargado y en la raíz
- [ ] FORM_ID obtenido
- [ ] SHEET_ID obtenido (Excel subido a Google Sheets)
- [ ] Sheet compartido con Service Account
- [ ] Form compartido con Service Account
- [ ] Archivo .env configurado

### Verificación
- [ ] `npm install` ejecutado
- [ ] `npm run test` ejecutado
- [ ] Todos los checks en verde ✅

---

## 🚨 Errores Comunes y Soluciones

### Error 1: "credentials.json not found"
**Causa:** Archivo no está en la raíz del proyecto
**Solución:** Mover credentials.json a la raíz

### Error 2: "Permission denied"
**Causa:** No compartiste el recurso con la Service Account
**Solución:** Compartir Sheet/Form con el email de la Service Account (rol: Editor)

### Error 3: "SHEET_ID not configured"
**Causa:** No configuraste el ID en el .env
**Solución:** Editar .env y agregar el SHEET_ID

### Error 4: "API not enabled"
**Causa:** Las APIs no están habilitadas en Google Cloud
**Solución:** Ir a Google Cloud Console y habilitar las 3 APIs

---

## 📊 Flujo de Trabajo

```
1. Usuario llena Google Form
         ↓
2. Sistema lee respuestas (Google Forms API)
         ↓
3. Sistema valida datos
         ↓
4. Sistema crea carpeta en Drive (Google Drive API)
         ↓
5. Sistema sube documentos adjuntos
         ↓
6. Sistema actualiza Excel (Google Sheets API)
         ↓
7. Sistema marca respuesta como procesada
```

---

## 🎓 Niveles de Experiencia

### Principiante (Primera vez con Google Cloud)
👉 Usa: **[API_GOOGLE_SETUP.md](API_GOOGLE_SETUP.md)**
- Explicaciones detalladas
- Capturas descriptivas
- Paso a paso completo
- ⏱️ 30-45 minutos

### Intermedio (Conoces Google Cloud)
👉 Usa: **[CHECKLIST.md](CHECKLIST.md)**
- Lista de verificación
- Links a secciones específicas
- Sin explicaciones extensas
- ⏱️ 15-20 minutos

### Avanzado (Experto en Google Cloud)
👉 Usa: **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)**
- Solo pasos esenciales
- Sin explicaciones
- Configuración rápida
- ⏱️ 10 minutos

---

## 🔐 Seguridad

### Archivos sensibles (NUNCA compartir):
- ❌ `credentials.json`
- ❌ `.env`

### Buenas prácticas:
- ✅ Agregar a `.gitignore`
- ✅ Hacer backup en lugar seguro
- ✅ No enviar por email/WhatsApp
- ✅ No subir a repositorios públicos

### Permisos recomendados:
- Service Account: Rol **Editor** (no Owner)
- Compartir solo recursos necesarios
- Revisar permisos periódicamente

---

## 📞 Soporte

### Documentación
- 📖 [API_GOOGLE_SETUP.md](API_GOOGLE_SETUP.md) - Guía completa
- ✅ [CHECKLIST.md](CHECKLIST.md) - Lista de verificación
- ⚡ [INICIO_RAPIDO.md](INICIO_RAPIDO.md) - Guía rápida
- 📖 [README.md](README.md) - Documentación del proyecto

### Contacto
- 📧 Email: mario.ortegaal@amigo.edu.co
- 🏛️ Universidad Católica Luis Amigó

### Recursos externos
- [Google Cloud Console](https://console.cloud.google.com/)
- [Documentación Google APIs](https://developers.google.com/apis-explorer)
- [Google Forms API](https://developers.google.com/forms/api)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [Google Drive API](https://developers.google.com/drive/api)

---

## 🎯 Próximos Pasos

Una vez completada la configuración:

1. **Verificar:**
   ```bash
   npm run test
   ```

2. **Ejecutar:**
   ```bash
   npm start
   ```

3. **Modo automático:**
   ```bash
   npm run watch
   ```

4. **Monitorear logs:**
   ```bash
   cat logs/combined.log
   ```

---

## 📈 Mantenimiento

### Cada 90 días:
- [ ] Revisar que las APIs sigan habilitadas
- [ ] Verificar permisos de Service Account
- [ ] Hacer backup de credentials.json

### Si cambias de computadora:
- [ ] Copiar credentials.json
- [ ] Copiar .env
- [ ] Ejecutar `npm install`
- [ ] Ejecutar `npm run test`

---

**Universidad Católica Luis Amigó**
Sistema de Legalización de Descuentos Estudiantiles

Versión: 1.0.0
Última actualización: 2024
