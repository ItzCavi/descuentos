# Sistema de Legalización de Descuentos Estudiantiles

Sistema automatizado para gestionar descuentos estudiantiles de la Universidad Católica Luis Amigó. Integra Google Forms, Google Drive y Google Sheets para automatizar el proceso de legalización y seguimiento de documentos.

---

## 🚀 Inicio Rápido (5 pasos esenciales)

¿Con prisa? Sigue estos pasos:

1. **Instalar:** `npm install`
2. **Configurar Google Cloud:** Crear Service Account y descargar `credentials.json`
3. **Subir Excel a Google Sheets** y copiar el SHEET_ID
4. **Compartir** Sheet y Form con el email de la Service Account
5. **Ejecutar:** `npm run test` y luego `npm start`

### 📚 Guías Disponibles

| Guía | ¿Para qué? | Tiempo |
|------|-----------|--------|
| 🔧 **[API_GOOGLE_SETUP.md](API_GOOGLE_SETUP.md)** | Configuración completa de Google APIs paso a paso | 30-45 min |
| ✅ **[CHECKLIST.md](CHECKLIST.md)** | Lista de verificación rápida | 5 min |
| ⚡ **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)** | Guía rápida de inicio | 10 min |
| 📖 **README.md** (este archivo) | Documentación completa del proyecto | - |

> 💡 **¿Primera vez configurando Google APIs?** → Empieza con [API_GOOGLE_SETUP.md](API_GOOGLE_SETUP.md)

---

## 📋 Tabla de Contenidos

- [Características](#características)
- [Requisitos Previos](#requisitos-previos)
- [Instalación Rápida](#instalación-rápida)
- [Configuración de Google APIs](#configuración-de-google-apis)
- [Uso](#uso)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Solución de Problemas](#solución-de-problemas)
- [Migración a Producción](#migración-a-producción)

---

## Características

- **Lectura automática** de respuestas de Google Forms
- **Creación automática** de carpetas organizadas en Google Drive por estudiante
- **Subida de documentos** adjuntos (Carta, Compromiso, Labor Social)
- **Actualización automática** del Excel de seguimiento en Google Sheets
- **Validación de datos** y documentos
- **Sistema de logs** detallado
- **Múltiples modos de ejecución** (manual, automático, test)

## Requisitos Previos

- Node.js v18 o superior
- Cuenta de Google Cloud Platform
- Google Form configurado
- Google Sheet (Matriz de seguimiento)
- Acceso a Google Drive

---

## Instalación Rápida

### 1. Clonar o descargar el proyecto

El proyecto ya está en:
```
C:\Users\MORTEGA\Documents\Proyecto bienestar\Legalizacion descuentos
```

### 2. Instalar dependencias

```bash
cd "C:\Users\MORTEGA\Documents\Proyecto bienestar\Legalizacion descuentos"
npm install
```

### 3. Configurar Google APIs

> ⚠️ **IMPORTANTE:** La configuración de Google APIs es el paso más crítico.

**Opción 1: Guía Completa (Recomendado para principiantes)**
- 📖 Sigue la guía paso a paso: **[API_GOOGLE_SETUP.md](API_GOOGLE_SETUP.md)**
- Incluye capturas descriptivas y explicaciones detalladas
- Tiempo estimado: 30-45 minutos

**Opción 2: Checklist Rápido (Si ya conoces Google Cloud)**
- ✅ Usa el checklist: **[CHECKLIST.md](CHECKLIST.md)**
- Lista de verificación con links a secciones específicas
- Tiempo estimado: 15-20 minutos

**Opción 3: Resumen Ultra-Rápido (Expertos)**
- ⚡ Ver: **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)**
- Solo los pasos esenciales
- Tiempo estimado: 10 minutos

### 4. Verificar configuración

```bash
npm run test
```

Deberías ver todos los checks en verde ✅

---

## Configuración de Google APIs

> 💡 **Nota:** Esta es una versión resumida. Para la guía completa, ve a [API_GOOGLE_SETUP.md](API_GOOGLE_SETUP.md)

### Resumen de Pasos

1. **Crear proyecto en Google Cloud** → [Guía detallada](API_GOOGLE_SETUP.md#paso-1-crear-proyecto-en-google-cloud)
2. **Habilitar 3 APIs** (Forms, Sheets, Drive) → [Guía detallada](API_GOOGLE_SETUP.md#paso-2-habilitar-las-apis)
3. **Crear Service Account** → [Guía detallada](API_GOOGLE_SETUP.md#paso-3-crear-service-account)
4. **Descargar credentials.json** → [Guía detallada](API_GOOGLE_SETUP.md#paso-4-descargar-credenciales)
5. **Obtener IDs** (Form, Sheet) → [Guía detallada](API_GOOGLE_SETUP.md#paso-5-obtener-ids-de-recursos)
6. **Compartir recursos** con Service Account → [Guía detallada](API_GOOGLE_SETUP.md#paso-6-compartir-recursos)
7. **Configurar .env** → [Guía detallada](API_GOOGLE_SETUP.md#paso-7-configurar-variables-de-entorno)
8. **Verificar** con `npm run test` → [Guía detallada](API_GOOGLE_SETUP.md#paso-8-verificar-configuración)

### Configuración del archivo .env

Copia `.env.example` a `.env` y configura:

```env
GOOGLE_APPLICATION_CREDENTIALS=credentials.json
GOOGLE_FORM_ID=1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs
GOOGLE_SHEET_ID=TU_SHEET_ID_AQUI  # ⚠️ DEBES configurar este
```

> 📖 **Ver plantilla completa:** [.env.example](.env.example)

---

## Uso

### Verificar configuración

Antes de ejecutar, verifica que todo esté configurado correctamente:

```bash
npm run test
```

Deberías ver:
```
✅ CONFIGURACIÓN VERIFICADA
✅ Autenticación con Google APIs
✅ Conexión con Google Forms
✅ Conexión con Google Sheets
✅ Conexión con Google Drive
```

### Modo normal (procesar nuevas respuestas)

Procesa solo las respuestas que no han sido procesadas anteriormente:

```bash
npm start
```

### Modo automático (polling)

Ejecuta cada 5 minutos (configurable) buscando nuevas respuestas:

```bash
npm run watch
```

El sistema quedará en ejecución constante. Para detenerlo: `Ctrl+C`

### Procesar todas las respuestas

Reprocesar TODAS las respuestas del formulario (incluso ya procesadas):

```bash
npm run process-all
```

⚠️ **Cuidado:** Esto puede crear duplicados si no limpias el Sheet primero.

## Estructura del Proyecto

```
Legalizacion descuentos/
├── src/
│   ├── config/
│   │   └── config.js              # Configuración central
│   ├── services/
│   │   ├── authService.js         # Autenticación Google
│   │   ├── driveService.js        # Operaciones Drive
│   │   ├── sheetService.js        # Operaciones Sheets
│   │   └── formService.js         # Leer Google Forms
│   ├── controllers/
│   │   └── mvpController.js       # Lógica principal
│   ├── models/
│   │   └── studentModel.js        # Modelo de estudiante
│   ├── utils/
│   │   ├── logger.js              # Sistema de logs
│   │   └── tracker.js             # Control de procesadas
│   └── index.js                   # Punto de entrada
├── data/
│   └── procesadas.json            # Registro de respuestas procesadas
├── logs/
│   ├── combined.log               # Todos los logs
│   └── error.log                  # Solo errores
├── .env                           # Variables de entorno
├── .env.example                   # Plantilla de .env
├── credentials.json               # Credenciales de Google
├── package.json                   # Dependencias
└── README.md                      # Esta documentación
```

## Flujo de Procesamiento

1. **Leer respuestas** del Google Form
2. **Filtrar** respuestas nuevas (no procesadas)
3. **Validar** datos del estudiante (correo @amigo.edu.co, campos requeridos)
4. **Crear carpeta** en Drive: `Nombre Estudiante - Cedula`
5. **Subir documentos** adjuntos a la carpeta
6. **Agregar fila** en el Excel con datos del estudiante
7. **Marcar como procesada** la respuesta

## Validaciones

- **Correo electrónico:** Debe terminar en `@amigo.edu.co`
- **Campos obligatorios:** Cédula, Nombre, Correo, Programa
- **Documentos:** Carta, Compromiso, Labor Social (recomendados)

## Logs

Los logs se guardan en la carpeta `logs/`:

- `combined.log` - Todos los eventos
- `error.log` - Solo errores

También se muestran en consola con colores.

## Solución de Problemas

### ❌ Error: "No se encontró credentials.json"

**Causa:** El archivo de credenciales no está en el lugar correcto.

**Solución:**
1. Descarga las credenciales de Service Account desde Google Cloud Console
2. Guárdalas como `credentials.json` en la raíz del proyecto
3. Verifica la ubicación:
   ```
   Legalizacion descuentos/
   ├── credentials.json  ← Debe estar aquí
   ├── package.json
   └── src/
   ```

---

### ❌ Error: "Permission denied" o "Access denied"

**Causa:** La Service Account no tiene acceso al Google Sheet o Form.

**Solución:**
1. ✅ Verifica que compartiste el Google Sheet con el email de la Service Account
2. ✅ Verifica que compartiste el Google Form con la Service Account
3. ✅ El email está en `credentials.json` como `client_email`
4. ✅ El rol debe ser **Editor**, no solo "Lector"

**Cómo verificar:**
```bash
# Abre credentials.json y busca:
"client_email": "tu-service-account@proyecto.iam.gserviceaccount.com"

# Luego ve a tu Sheet → Compartir → Verifica que ese email aparezca con rol "Editor"
```

---

### ❌ Error: "GOOGLE_SHEET_ID no está configurado"

**Causa:** El archivo `.env` no tiene el ID del Sheet.

**Solución:**
1. Edita el archivo `.env`
2. Reemplaza `TU_SHEET_ID_AQUI` con el ID real de tu Google Sheet
3. Guarda el archivo

**Ejemplo:**
```env
GOOGLE_SHEET_ID=1a2b3c4d5e6f7g8h9i0j  ← Pega tu ID aquí
```

---

### ❌ No se procesan documentos adjuntos

**Causa:** Los archivos del formulario no están configurados correctamente.

**Solución:**
1. ✅ En el Google Form, las preguntas de archivos deben ser tipo "Subida de archivos"
2. ✅ Los archivos se guardan automáticamente en Google Drive del propietario del Form
3. ✅ La Service Account necesita acceso a esos archivos
4. ✅ Revisa los logs en `logs/combined.log` para ver errores específicos

---

### ⚠️ Respuestas duplicadas en el Sheet

**Causa:** El registro de procesadas se borró o el sistema se ejecutó con `--all`.

**Solución:**
- El sistema usa `data/procesadas.json` para evitar duplicados
- Si quieres reprocesar todo, elimina `data/procesadas.json` **Y** limpia el Sheet primero
- O usa `npm run process-all` (⚠️ con precaución, puede crear duplicados)

---

### 💡 Consejos Generales

**Si algo no funciona:**

1. 🔍 **Revisa los logs primero:**
   ```bash
   # Ver últimas líneas del log
   cat logs/combined.log | tail -20
   ```

2. 🧪 **Prueba la configuración:**
   ```bash
   npm run test
   ```

3. 📧 **Verifica permisos:**
   - Sheet compartido con Service Account ✅
   - Form compartido con Service Account ✅
   - Rol: Editor (no solo Lector) ✅

4. 🔄 **Reinstala dependencias si hay errores extraños:**
   ```bash
   rm -rf node_modules
   npm install
   ```

5. 📝 **Verifica el .env:**
   ```bash
   # Debe tener estos campos obligatorios:
   GOOGLE_FORM_ID=...
   GOOGLE_SHEET_ID=...  ← DEBE estar configurado
   ```

## Migración a Producción

### Opción 1: Ejecutar localmente con Task Scheduler

1. Crear un script `.bat`:

```batch
@echo off
cd "C:\Users\MORTEGA\Documents\Proyecto bienestar\Legalizacion descuentos"
npm start
```

2. Programar con Task Scheduler de Windows cada X minutos

### Opción 2: Migrar a Google Apps Script

El código puede adaptarse a Apps Script para triggers automáticos:

1. Usar `onFormSubmit` trigger
2. Adaptar sintaxis de Node.js a Apps Script
3. Ventaja: Ejecución instantánea al enviar formulario

### Opción 3: Desplegar en Google Cloud Functions

1. Configurar Cloud Function con trigger HTTP
2. Apps Script llama a la función al recibir respuesta
3. Ventaja: Mantener código Node.js, ejecución en la nube

## Arquitectura y Principios

- **Modular:** Cada servicio tiene una responsabilidad única
- **SOLID:** Separación de responsabilidades
- **DRY:** No repetir código
- **Logging:** Sistema completo de registro de eventos
- **Error handling:** Manejo robusto de errores
- **Singleton:** Servicios instanciados una sola vez

## Autor

Universidad Católica Luis Amigó
Proyecto: Sistema de Legalización de Descuentos Estudiantiles

## Licencia

MIT

---

**Contacto de soporte:**
mario.ortegaal@amigo.edu.co
