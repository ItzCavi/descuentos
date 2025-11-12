# Guía de Inicio Rápido

## Pasos para poner en funcionamiento el proyecto

### 1. Instalar dependencias
```bash
cd "C:\Users\MORTEGA\Documents\Proyecto bienestar\Legalizacion descuentos"
npm install
```

### 2. Obtener credenciales de Google Cloud

1. Ve a https://console.cloud.google.com/
2. Crea un proyecto nuevo
3. Habilita estas APIs:
   - Google Forms API
   - Google Sheets API
   - Google Drive API
4. Crea una Service Account
5. Descarga las credenciales JSON
6. Guárdalas como `credentials.json` en la raíz del proyecto

### 3. Configurar IDs en .env

#### ¿Qué son los IDs?

Los **IDs** son códigos únicos que identifican cada documento de Google. Son como la "cédula" de cada archivo.

#### Obtener el SHEET_ID (MUY IMPORTANTE)

**Paso 1:** Sube tu Excel a Google Drive
- Tu archivo: `MATRIZ SEGUIMIENTO E INSUMO PARA APLICAR DESCUENTO.xlsx`
- Súbelo a Google Drive
- Ábrelo con Google Sheets (clic derecho → "Abrir con" → "Google Sheets")

**Paso 2:** Copia el ID de la URL

Cuando tengas el archivo abierto en Google Sheets, mira la URL:

```
https://docs.google.com/spreadsheets/d/1a2b3c4d5e6f7g8h9i0j/edit
                                        ↑ COPIA ESTO ↑
```

El ID es el texto largo entre `/d/` y `/edit`

**Paso 3:** Pégalo en el .env

Edita el archivo `.env` y completa:

```env
GOOGLE_FORM_ID=1nA69xJQbMrY_kNA-K2m0k-vOxGAqOXK-Ow4JDytJPqs
GOOGLE_SHEET_ID=1a2b3c4d5e6f7g8h9i0j  ← CAMBIA ESTO por tu ID real
```

#### Otros IDs:

- **FORM_ID:** Ya está configurado ✅
  ```
  https://docs.google.com/forms/d/{FORM_ID}/edit
                                  ↑ Este ID ↑
  ```

- **DRIVE_FOLDER_ID:** Opcional (el sistema crea la carpeta automáticamente) ❌

### 4. Compartir recursos con Service Account

⚠️ **PASO CRÍTICO** - Sin esto no funcionará.

**Paso 1:** Encuentra el email de la Service Account

1. Abre el archivo `credentials.json`
2. Busca la línea: `"client_email"`
3. Copia el email completo

Ejemplo:
```json
{
  "client_email": "legalizacion-descuentos-sa@proyecto-123456.iam.gserviceaccount.com"
}
```

**Paso 2:** Comparte el Google Sheet

1. Abre tu Google Sheet
2. Clic en "Compartir" (botón arriba derecha)
3. Pega el email de la Service Account
4. Rol: **Editor**
5. **Desactiva** "Notificar a las personas"
6. Clic en "Compartir"

**Paso 3:** Comparte el Google Form

1. Abre tu Google Form
2. Clic en los 3 puntos (⋮)
3. "Agregar colaboradores"
4. Pega el mismo email
5. Enviar

✅ Listo! La Service Account ahora puede acceder a tus documentos.

### 5. Verificar configuración

```bash
npm run test
```

Deberías ver todo en verde ✅

### 6. Ejecutar el sistema

**Procesar respuestas nuevas:**
```bash
npm start
```

**Modo automático (cada 5 minutos):**
```bash
npm run watch
```

## Estructura del Formulario

Tu formulario debe tener preguntas que coincidan con estos campos:

- Número de identificación
- Nombre completo
- Correo electrónico
- Teléfono de contacto
- Celular
- Programa
- Metodología
- Sede
- Carta de renovación (archivo)
- Compromiso auxilio (archivo)
- Registro labor social (archivo)

**IMPORTANTE:** Las preguntas de archivos deben permitir subir archivos a Drive.

## Ajustar mapeo de preguntas

Si los nombres de las preguntas en tu formulario son diferentes, edita:

`src/services/formService.js` - línea ~97

```javascript
const fieldMapping = {
  'Tu pregunta aquí': 'numeroIdentificacion',
  'Otra pregunta': 'nombreCompleto',
  // ... etc
};
```

## Soporte

Si tienes problemas, revisa:
1. Los logs en `logs/combined.log`
2. El archivo README.md completo
3. Que todos los permisos estén configurados
