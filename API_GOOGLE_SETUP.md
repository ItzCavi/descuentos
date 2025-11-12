# 🔧 Guía Completa: Configuración de Google APIs

## 📚 Tabla de Contenidos

- [¿Qué es una API de Google?](#qué-es-una-api-de-google)
- [¿Qué necesitas?](#qué-necesitas)
- [Paso 1: Crear Proyecto en Google Cloud](#paso-1-crear-proyecto-en-google-cloud)
- [Paso 2: Habilitar las APIs](#paso-2-habilitar-las-apis)
- [Paso 3: Crear Service Account](#paso-3-crear-service-account)
- [Paso 4: Descargar Credenciales](#paso-4-descargar-credenciales)
- [Paso 5: Obtener IDs de Recursos](#paso-5-obtener-ids-de-recursos)
- [Paso 6: Compartir Recursos](#paso-6-compartir-recursos)
- [Paso 7: Configurar Variables de Entorno](#paso-7-configurar-variables-de-entorno)
- [Paso 8: Verificar Configuración](#paso-8-verificar-configuración)
- [Solución de Problemas](#solución-de-problemas)

---

## ¿Qué es una API de Google?

Una **API** (Application Programming Interface) es como un "puente" que permite que tu aplicación se comunique con los servicios de Google (Forms, Sheets, Drive).

**Analogía simple:**
- Imagina que Google es un banco 🏦
- La API es el cajero automático 🏧
- Tu aplicación es tu tarjeta 💳
- Las credenciales son tu PIN 🔐

Sin la API, tu aplicación no puede acceder a tus documentos de Google.

---

## ¿Qué necesitas?

Antes de empezar, asegúrate de tener:

- ✅ Una cuenta de Google (Gmail)
- ✅ Acceso a [Google Cloud Console](https://console.cloud.google.com/)
- ✅ Tu Google Form creado
- ✅ Tu Excel subido a Google Sheets
- ✅ 30-45 minutos de tiempo
- ✅ Conexión a Internet

---

## Paso 1: Crear Proyecto en Google Cloud

### ¿Qué es un proyecto?

Un **proyecto** en Google Cloud es como una "carpeta" que agrupa todas las configuraciones de tu aplicación.

### Instrucciones:

1. **Abre Google Cloud Console:**
   - Ve a: https://console.cloud.google.com/
   - Inicia sesión con tu cuenta de Google

2. **Crear nuevo proyecto:**
   - En la parte superior, haz clic en el selector de proyectos
   - Verás un botón que dice **"NUEVO PROYECTO"**
   - Haz clic en él

3. **Configurar el proyecto:**
   ```
   Nombre del proyecto: Legalizacion-Descuentos-UCLA
   Organización: (déjalo como está)
   Ubicación: (déjalo como está)
   ```

4. **Crear:**
   - Haz clic en el botón **"CREAR"**
   - Espera 10-20 segundos mientras se crea el proyecto

5. **Seleccionar el proyecto:**
   - Una vez creado, asegúrate de que esté seleccionado
   - Verás el nombre en la parte superior de la consola

✅ **Verificación:** Deberías ver el nombre de tu proyecto en la barra superior.

⏱️ **Tiempo estimado:** 3-5 minutos

---

## Paso 2: Habilitar las APIs

### ¿Por qué habilitar APIs?

Por defecto, las APIs están **desactivadas** por seguridad. Debes activar solo las que necesitas.

### APIs necesarias para este proyecto:

1. **Google Forms API** - Para leer respuestas del formulario
2. **Google Sheets API** - Para escribir en el Excel
3. **Google Drive API** - Para crear carpetas y subir archivos

### Instrucciones:

#### 2.1 Ir a la Biblioteca de APIs

1. En el menú lateral izquierdo, busca **"APIs y servicios"**
2. Haz clic en **"Biblioteca"**
3. Verás un catálogo con cientos de APIs

#### 2.2 Habilitar Google Forms API

1. En el buscador, escribe: `Google Forms API`
2. Haz clic en el resultado **"Google Forms API"**
3. Haz clic en el botón azul **"HABILITAR"**
4. Espera 5-10 segundos

✅ Verás un mensaje: "API habilitada"

#### 2.3 Habilitar Google Sheets API

1. Haz clic en el botón **"← Volver"** o en "Biblioteca" en el menú
2. Busca: `Google Sheets API`
3. Haz clic en el resultado
4. Haz clic en **"HABILITAR"**

✅ API habilitada

#### 2.4 Habilitar Google Drive API

1. Vuelve a la Biblioteca
2. Busca: `Google Drive API`
3. Haz clic en el resultado
4. Haz clic en **"HABILITAR"**

✅ API habilitada

### Verificar APIs habilitadas:

1. Ve a **"APIs y servicios"** → **"Panel"**
2. Deberías ver las 3 APIs en la lista de "APIs habilitadas"

⏱️ **Tiempo estimado:** 5-7 minutos

---

## Paso 3: Crear Service Account

### ¿Qué es una Service Account?

Una **Service Account** es como un "usuario robot" que actúa en nombre de tu aplicación. Es la forma más segura de automatizar tareas.

**Diferencias:**

| Tipo | ¿Qué es? | ¿Cuándo usar? |
|------|----------|---------------|
| **OAuth2** | Usuario humano inicia sesión | Apps interactivas |
| **Service Account** | Robot automático | Automatización, scripts |

Para este proyecto usamos **Service Account** porque queremos que el sistema funcione solo, sin que alguien tenga que iniciar sesión cada vez.

### Instrucciones:

#### 3.1 Ir a Credenciales

1. En el menú lateral, ve a **"APIs y servicios"** → **"Credenciales"**
2. Verás una página con opciones de autenticación

#### 3.2 Crear Service Account

1. Haz clic en **"+ CREAR CREDENCIALES"** (arriba)
2. Selecciona **"Cuenta de servicio"** (Service Account)

#### 3.3 Detalles de la Service Account

**Paso 1 de 3: Detalles de la cuenta de servicio**

```
Nombre de la cuenta de servicio: legalizacion-descuentos-sa
ID de la cuenta de servicio: (se genera automáticamente)
Descripción: Service Account para automatizar legalización de descuentos
```

Haz clic en **"CREAR Y CONTINUAR"**

#### 3.4 Asignar Rol

**Paso 2 de 3: Otorgar acceso a este proyecto**

```
Seleccionar un rol: Editor
```

**¿Por qué Editor?**
- Necesita leer y escribir en Drive, Sheets y Forms
- Es el rol mínimo necesario para todas las operaciones

Haz clic en **"CONTINUAR"**

#### 3.5 Finalizar

**Paso 3 de 3: Otorgar acceso a usuarios** (opcional)

- Deja todo en blanco
- Haz clic en **"LISTO"**

✅ **Verificación:** Deberías ver tu Service Account en la lista de cuentas de servicio.

**Importante:** Copia el **email de la Service Account**, lo necesitarás después.

Ejemplo:
```
legalizacion-descuentos-sa@proyecto-123456.iam.gserviceaccount.com
```

⏱️ **Tiempo estimado:** 5 minutos

---

## Paso 4: Descargar Credenciales

### ¿Qué son las credenciales?

Las **credenciales** son un archivo JSON que contiene las "llaves" para que tu aplicación se autentique como la Service Account.

**Analogía:** Es como el DNI digital de tu robot.

### Instrucciones:

#### 4.1 Acceder a la Service Account

1. En **"APIs y servicios"** → **"Credenciales"**
2. Baja hasta la sección **"Cuentas de servicio"**
3. Haz clic en el **email** de tu Service Account

#### 4.2 Crear Clave

1. Ve a la pestaña **"CLAVES"** (Keys)
2. Haz clic en **"AGREGAR CLAVE"** → **"Crear clave nueva"**
3. Selecciona el tipo: **JSON** (debe estar seleccionado por defecto)
4. Haz clic en **"CREAR"**

#### 4.3 Descargar

- Se descargará automáticamente un archivo `.json`
- El nombre será algo como: `proyecto-123456-a1b2c3d4e5f6.json`

#### 4.4 Renombrar y Mover

1. **Renombra** el archivo a: `credentials.json`
2. **Mueve** el archivo a la raíz de tu proyecto:

```
Legalizacion descuentos/
├── credentials.json  ← AQUÍ (mismo nivel que package.json)
├── package.json
├── README.md
├── src/
└── ...
```

### ⚠️ IMPORTANTE - Seguridad

**NUNCA** compartas este archivo. Contiene las llaves de acceso.

**Buenas prácticas:**
- ✅ Agregar `credentials.json` al `.gitignore`
- ✅ No subirlo a GitHub o repositorios públicos
- ✅ Hacer backup en un lugar seguro
- ❌ No enviarlo por email o WhatsApp

⏱️ **Tiempo estimado:** 3 minutos

---

## Paso 5: Obtener IDs de Recursos

### ¿Qué son los IDs?

Los **IDs** son códigos únicos que identifican cada documento de Google. Son como el "número de cédula" de cada archivo.

### IDs necesarios:

| ID | ¿Qué identifica? | ¿Es obligatorio? |
|----|------------------|------------------|
| **FORM_ID** | Tu Google Form | ✅ Sí |
| **SHEET_ID** | Tu Google Sheet (Excel) | ✅ Sí |
| **FOLDER_ID** | Carpeta en Drive | ❌ No (opcional) |

---

### 5.1 Obtener FORM_ID

#### ¿Dónde está?

Tu formulario ya existe en:
```
https://docs.google.com/forms/d/1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs/edit
```

#### Extraer el ID:

El **FORM_ID** es el texto largo entre `/d/` y `/edit`:

```
https://docs.google.com/forms/d/[ESTE_ES_EL_FORM_ID]/edit
                                ↑                    ↑
```

**Tu FORM_ID:**
```
1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs
```

✅ Este ya está configurado en tu proyecto.

---

### 5.2 Obtener SHEET_ID (MUY IMPORTANTE)

#### Paso 1: Subir Excel a Google Drive

Tu archivo actual está en tu PC:
```
C:\Users\MORTEGA\Documents\Proyecto bienestar\MATRIZ SEGUIMIENTO E INSUMO PARA APLICAR DESCUENTO.xlsx
```

**Debes subirlo a Google Drive:**

1. Abre [Google Drive](https://drive.google.com/)
2. Arrastra el archivo `.xlsx` a Drive
3. Espera a que se suba (puede tardar 1-2 minutos)

#### Paso 2: Convertir a Google Sheets

1. Una vez subido, **haz clic derecho** sobre el archivo
2. Selecciona **"Abrir con"** → **"Google Sheets"**
3. El archivo se abrirá y se convertirá automáticamente

**Nota:** El archivo original `.xlsx` seguirá en Drive, pero ahora también tienes una versión en Google Sheets.

#### Paso 3: Copiar el SHEET_ID

1. Con el archivo abierto en Google Sheets, mira la **barra de direcciones**
2. La URL se verá así:

```
https://docs.google.com/spreadsheets/d/1a2b3c4d5e6f7g8h9i0jK1L2M3N4O5P/edit#gid=0
                                        ↑                          ↑
                                        ESTE ES EL SHEET_ID
```

3. **Copia** el texto entre `/d/` y `/edit`

**Ejemplo:**

Si tu URL es:
```
https://docs.google.com/spreadsheets/d/1XyZ123AbC456DeF789GhI/edit
```

Tu SHEET_ID es:
```
1XyZ123AbC456DeF789GhI
```

#### Guardar el SHEET_ID

Anota este ID, lo necesitarás en el Paso 7.

⏱️ **Tiempo estimado:** 5-7 minutos

---

### 5.3 Obtener FOLDER_ID (Opcional)

Si quieres que los documentos se guarden en una carpeta específica de Drive:

1. Abre Google Drive
2. Crea o abre la carpeta donde quieres guardar los documentos
3. Mira la URL:

```
https://drive.google.com/drive/folders/1xYzAbC123DeFgHi456JkLmNo789PqRsT
                                        ↑                          ↑
                                        ESTE ES EL FOLDER_ID
```

**Nota:** Si no configuras esto, el sistema creará automáticamente una carpeta llamada "Legalizacion descuentos documentos" en la raíz de Drive.

---

## Paso 6: Compartir Recursos

### ¿Por qué compartir?

La Service Account es como un usuario separado. Si no compartes los documentos con ella, **no podrá acceder** a ellos.

**Analogía:** Es como darle las llaves de tu casa al robot para que pueda entrar.

### 6.1 Encontrar el Email de la Service Account

1. Abre el archivo `credentials.json` que descargaste
2. Busca la línea que dice `"client_email"`
3. Copia el email completo

**Ejemplo:**
```json
{
  "type": "service_account",
  "project_id": "proyecto-123456",
  "client_email": "legalizacion-descuentos-sa@proyecto-123456.iam.gserviceaccount.com",
  ...
}
```

**Tu email será algo como:**
```
legalizacion-descuentos-sa@proyecto-XXXXXX.iam.gserviceaccount.com
```

---

### 6.2 Compartir Google Sheet

#### Instrucciones:

1. **Abre tu Google Sheet** (el Excel que subiste)
2. Haz clic en el botón **"Compartir"** (arriba a la derecha)
3. En el campo "Agregar personas y grupos", **pega el email** de la Service Account
4. Selecciona el rol: **Editor**
5. **MUY IMPORTANTE:** Desactiva la casilla **"Notificar a las personas"**
   - ¿Por qué? Porque es una cuenta de servicio, no una persona real
6. Haz clic en **"Compartir"**

#### Verificar:

✅ Deberías ver el email de la Service Account en la lista de personas con acceso.

**Captura mental:**
```
Personas con acceso:
- tu-email@gmail.com (Propietario)
- legalizacion-descuentos-sa@proyecto-123456.iam.gserviceaccount.com (Editor) ✅
```

---

### 6.3 Compartir Google Form

#### Instrucciones:

1. **Abre tu Google Form**
2. Haz clic en los **3 puntos** (⋮) en la esquina superior derecha
3. Selecciona **"Agregar colaboradores"**
4. **Pega el email** de la Service Account
5. Haz clic en **"Enviar"**

#### Verificar:

✅ La Service Account ahora puede leer las respuestas del formulario.

---

### 6.4 Compartir Carpeta de Drive (Opcional)

Si configuraste un FOLDER_ID en el paso 5.3:

1. Abre la carpeta en Google Drive
2. Haz clic derecho → **"Compartir"**
3. Pega el email de la Service Account
4. Rol: **Editor**
5. Desactiva "Notificar a las personas"
6. Compartir

---

### ⚠️ Errores Comunes

| Error | Causa | Solución |
|-------|-------|----------|
| "Permission denied" | No compartiste el recurso | Verifica que el email esté en la lista de acceso |
| "Access denied" | Rol incorrecto | Cambia el rol a "Editor" (no "Lector") |
| Email no válido | Copiaste mal el email | Copia directamente desde credentials.json |

⏱️ **Tiempo estimado:** 5-7 minutos

---

## Paso 7: Configurar Variables de Entorno

### ¿Qué es el archivo .env?

El archivo `.env` es donde guardas información sensible y configuraciones. Es como un "panel de control" de tu aplicación.

### Instrucciones:

#### 7.1 Crear o editar .env

1. En la raíz de tu proyecto, busca el archivo `.env`
2. Si no existe, créalo (archivo de texto plano)

#### 7.2 Configurar variables

Copia y pega esto en tu `.env`, reemplazando los valores:

```env
# ============================================
# CONFIGURACIÓN DE GOOGLE APIS
# ============================================

# Ruta al archivo de credenciales
GOOGLE_APPLICATION_CREDENTIALS=credentials.json

# ID del Google Form
# Obtén este ID de la URL de tu formulario
# Ejemplo: https://docs.google.com/forms/d/[FORM_ID]/edit
GOOGLE_FORM_ID=1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs

# ID del Google Sheet (Excel en la nube)
# Obtén este ID de la URL de tu Google Sheet
# Ejemplo: https://docs.google.com/spreadsheets/d/[SHEET_ID]/edit
GOOGLE_SHEET_ID=TU_SHEET_ID_AQUI

# ID de la carpeta raíz en Google Drive (OPCIONAL)
# Si no lo configuras, se creará automáticamente
# Ejemplo: https://drive.google.com/drive/folders/[FOLDER_ID]
GOOGLE_DRIVE_ROOT_FOLDER_ID=

# ============================================
# CONFIGURACIÓN DE DRIVE
# ============================================

# Nombre de la carpeta principal donde se guardarán los documentos
DRIVE_FOLDER_NAME=Legalizacion descuentos documentos

# ============================================
# CONFIGURACIÓN DE VALIDACIÓN
# ============================================

# Email del administrador
ADMIN_EMAIL=mario.ortegaal@amigo.edu.co

# Dominio permitido para validar correos de estudiantes
ALLOWED_DOMAIN=amigo.edu.co

# ============================================
# CONFIGURACIÓN DE LA APLICACIÓN
# ============================================

# Entorno de ejecución (development o production)
NODE_ENV=development

# Intervalo de polling en minutos (para modo automático)
POLLING_INTERVAL_MINUTES=5
```

#### 7.3 Reemplazar valores

**DEBES cambiar:**

1. **GOOGLE_SHEET_ID:**
   - Reemplaza `TU_SHEET_ID_AQUI` con el ID que obtuviste en el Paso 5.2
   - Ejemplo: `GOOGLE_SHEET_ID=1XyZ123AbC456DeF789GhI`

**Opcional (puedes dejar como está):**

- `GOOGLE_DRIVE_ROOT_FOLDER_ID` - Déjalo vacío si quieres que se cree automáticamente
- `DRIVE_FOLDER_NAME` - Nombre de la carpeta principal
- `ADMIN_EMAIL` - Tu email
- `POLLING_INTERVAL_MINUTES` - Cada cuántos minutos revisar nuevas respuestas

#### 7.4 Guardar

Guarda el archivo `.env`

### ⚠️ Seguridad

**IMPORTANTE:**
- ✅ Agrega `.env` al `.gitignore`
- ❌ NUNCA subas el `.env` a GitHub
- ❌ NUNCA compartas el `.env` públicamente

⏱️ **Tiempo estimado:** 3-5 minutos

---

## Paso 8: Verificar Configuración

### Probar que todo funciona

Ahora vamos a verificar que toda la configuración esté correcta.

#### 8.1 Instalar dependencias (si no lo has hecho)

```bash
npm install
```

#### 8.2 Ejecutar test

```bash
npm run test
```

### ✅ Resultado Esperado

Deberías ver algo como esto:

```
🔍 VERIFICANDO CONFIGURACIÓN...

✅ Archivo credentials.json encontrado
✅ Variables de entorno cargadas
✅ GOOGLE_FORM_ID configurado
✅ GOOGLE_SHEET_ID configurado

🔐 Autenticando con Google APIs...
✅ Autenticación exitosa

📋 Verificando acceso a Google Forms...
✅ Conexión exitosa con Google Forms
✅ Formulario encontrado: "Legalización de Descuentos"

📊 Verificando acceso a Google Sheets...
✅ Conexión exitosa con Google Sheets
✅ Sheet encontrado: "MATRIZ SEGUIMIENTO..."

📁 Verificando acceso a Google Drive...
✅ Conexión exitosa con Google Drive
✅ Permisos de Drive verificados

🎉 ¡CONFIGURACIÓN COMPLETA Y VERIFICADA!
```

### ❌ Si hay errores

Ve a la sección [Solución de Problemas](#solución-de-problemas) más abajo.

⏱️ **Tiempo estimado:** 2-3 minutos

---

## Solución de Problemas

### Error: "No se encontró credentials.json"

**Síntomas:**
```
❌ Error: ENOENT: no such file or directory, open 'credentials.json'
```

**Causas posibles:**
1. El archivo no está en la raíz del proyecto
2. El archivo tiene otro nombre
3. La ruta en `.env` es incorrecta

**Soluciones:**

1. **Verificar ubicación:**
   ```
   Legalizacion descuentos/
   ├── credentials.json  ← Debe estar aquí
   ├── package.json
   └── src/
   ```

2. **Verificar nombre:**
   - El archivo debe llamarse exactamente `credentials.json`
   - No `credentials (1).json` ni `proyecto-123456.json`

3. **Verificar .env:**
   ```env
   GOOGLE_APPLICATION_CREDENTIALS=credentials.json
   ```

---

### Error: "Permission denied" o "Access denied"

**Síntomas:**
```
❌ Error: The caller does not have permission
❌ Error: Access denied
```

**Causa:**
La Service Account no tiene acceso al recurso (Form, Sheet o Drive).

**Solución:**

1. **Verificar que compartiste el recurso:**
   - Abre el Google Sheet
   - Clic en "Compartir"
   - Verifica que el email de la Service Account esté en la lista

2. **Verificar el rol:**
   - El rol debe ser **"Editor"**, no "Lector"
   - Si es "Lector", cámbialo a "Editor"

3. **Verificar el email:**
   - Abre `credentials.json`
   - Copia el `client_email` exactamente como aparece
   - Verifica que sea el mismo email que compartiste

**Ejemplo de email correcto:**
```
legalizacion-descuentos-sa@proyecto-123456.iam.gserviceaccount.com
```

---

### Error: "GOOGLE_SHEET_ID no está configurado"

**Síntomas:**
```
❌ GOOGLE_SHEET_ID no está configurado en .env
```

**Causa:**
El archivo `.env` no tiene el ID del Sheet o está vacío.

**Solución:**

1. **Editar .env:**
   ```env
   GOOGLE_SHEET_ID=1XyZ123AbC456DeF789GhI
   ```

2. **Verificar que el ID sea correcto:**
   - Abre tu Google Sheet
   - Copia el ID de la URL
   - Pégalo en el `.env`

---

### Error: "API not enabled"

**Síntomas:**
```
❌ Error: Google Forms API has not been used in project
❌ Error: Google Sheets API has not been used in project
```

**Causa:**
Las APIs no están habilitadas en Google Cloud Console.

**Solución:**

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Selecciona tu proyecto
3. Ve a "APIs y servicios" → "Biblioteca"
4. Busca y habilita:
   - Google Forms API
   - Google Sheets API
   - Google Drive API

---

### Error: "Invalid credentials"

**Síntomas:**
```
❌ Error: invalid_grant
❌ Error: Invalid JWT Signature
```

**Causa:**
El archivo `credentials.json` está corrupto o es inválido.

**Solución:**

1. **Descargar nuevas credenciales:**
   - Ve a Google Cloud Console
   - "APIs y servicios" → "Credenciales"
   - Clic en tu Service Account
   - Pestaña "Claves"
   - "Agregar clave" → "Crear clave nueva"
   - Formato: JSON
   - Descargar

2. **Reemplazar el archivo:**
   - Elimina el `credentials.json` antiguo
   - Renombra el nuevo archivo a `credentials.json`
   - Muévelo a la raíz del proyecto

---

### Error: "Form not found"

**Síntomas:**
```
❌ Error: Requested entity was not found
```

**Causa:**
El FORM_ID es incorrecto o el formulario fue eliminado.

**Solución:**

1. **Verificar que el formulario existe:**
   - Abre el formulario en tu navegador
   - Verifica que puedas verlo

2. **Verificar el FORM_ID:**
   - Copia el ID de la URL del formulario
   - Verifica que coincida con el del `.env`

3. **Verificar permisos:**
   - Asegúrate de haber compartido el formulario con la Service Account

---

### Error: "Sheet not found"

**Síntomas:**
```
❌ Error: Unable to parse range
❌ Error: Requested entity was not found
```

**Causa:**
El SHEET_ID es incorrecto o el nombre de la hoja no coincide.

**Solución:**

1. **Verificar SHEET_ID:**
   - Abre tu Google Sheet
   - Copia el ID de la URL
   - Verifica que coincida con el del `.env`

2. **Verificar nombre de la hoja:**
   - En `src/config/config.js`, verifica:
   ```javascript
   sheetName: 'Hoja1'  // Debe coincidir con el nombre de tu hoja
   ```

3. **Verificar permisos:**
   - Comparte el Sheet con la Service Account
   - Rol: Editor

---

### Otros problemas

Si tienes un error que no está listado aquí:

1. **Revisa los logs:**
   ```bash
   cat logs/combined.log
   ```

2. **Busca el error en Google:**
   - Copia el mensaje de error exacto
   - Busca en Google: "googleapis [tu error]"

3. **Contacta soporte:**
   - Email: mario.ortegaal@amigo.edu.co
   - Incluye:
     - Mensaje de error completo
     - Pasos que seguiste
     - Logs relevantes

---

## 🎉 ¡Configuración Completada!

Si llegaste hasta aquí y todos los tests pasaron, ¡felicidades! 🎊

### Próximos pasos:

1. **Ejecutar el sistema:**
   ```bash
   npm start
   ```

2. **Modo automático:**
   ```bash
   npm run watch
   ```

3. **Leer la documentación completa:**
   - [README.md](README.md) - Documentación completa
   - [INICIO_RAPIDO.md](INICIO_RAPIDO.md) - Guía rápida
   - [CHECKLIST.md](CHECKLIST.md) - Lista de verificación

---

## 📞 Soporte

¿Necesitas ayuda?

- 📧 Email: mario.ortegaal@amigo.edu.co
- 📚 Documentación: [README.md](README.md)
- 🐛 Reportar bug: Incluye logs y pasos para reproducir

---

**Universidad Católica Luis Amigó**
Sistema de Legalización de Descuentos Estudiantiles
