/**
 * Configuración central de la aplicación
 * Carga variables de entorno y expone configuración
 */

import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Cargar variables de entorno
dotenv.config();

// Obtener directorio raíz del proyecto
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PROJECT_ROOT = join(__dirname, '..', '..');

/**
 * Configuración de Google APIs
 */
export const GOOGLE_CONFIG = {
  // Credenciales de Google Cloud
  credentials: process.env.GOOGLE_APPLICATION_CREDENTIALS || 'credentials.json',

  // IDs de recursos de Google
  formId: process.env.GOOGLE_FORM_ID,
  sheetId: process.env.GOOGLE_SHEET_ID,
  driveRootFolderId: process.env.GOOGLE_DRIVE_ROOT_FOLDER_ID || null,

  // Scopes necesarios para la API
  scopes: [
    'https://www.googleapis.com/auth/forms.responses.readonly',
    'https://www.googleapis.com/auth/spreadsheets',
    'https://www.googleapis.com/auth/drive',
    'https://www.googleapis.com/auth/drive.file'
  ]
};

/**
 * Configuración de Drive
 */
export const DRIVE_CONFIG = {
  rootFolderName: process.env.DRIVE_FOLDER_NAME || 'Legalizacion descuentos documentos',
  adminEmail: process.env.ADMIN_EMAIL || 'mario.ortegaal@amigo.edu.co',

  // Tipos de documentos esperados
  documentTypes: {
    CARTA: 'Carta de renovación',
    COMPROMISO: 'Compromiso auxilio socioeconómico',
    LABOR_SOCIAL: 'Registro labor social'
  }
};

/**
 * Configuración de validación
 */
export const VALIDATION_CONFIG = {
  allowedDomain: process.env.ALLOWED_DOMAIN || 'amigo.edu.co',

  // Validar que el correo sea del dominio permitido
  isValidEmail: (email) => {
    if (!email) return false;
    return email.toLowerCase().endsWith(`@${VALIDATION_CONFIG.allowedDomain}`);
  }
};

/**
 * Configuración del Excel (Google Sheets)
 * Columnas de la matriz de seguimiento
 */
export const SHEET_CONFIG = {
  sheetName: 'Hoja1', // Nombre de la hoja dentro del spreadsheet

  // Mapeo de columnas (índice basado en 0)
  columns: {
    NUMERO_IDENTIFICACION: 0,
    ESTUDIANTE: 1,
    CORREO_ELECTRONICO: 2,
    TELEFONO_CONTACTO: 3,
    CELULAR: 4,
    PROGRAMA_ESTUDIANTE: 5,
    METODOLOGIA: 6,
    SEDE: 7,
    ESTADO_ESTUDIANTE: 8,
    PORCENTAJE: 9,
    AUXILIO: 10,
    CARTA: 11,
    LABOR_SOCIAL: 12,
    PROMEDIO: 13,
    TOTAL_CREDITOS_MATRICULADOS: 14,
    TOTAL_MATRICULADO_CANCELADO: 15,
    CREDITOS_REPROBADOS: 16,
    VALOR_DESCUENTO: 17,
    TIPO_DESCUENTO: 18,
    NOVEDAD: 19
  },

  // Encabezados (orden correcto)
  headers: [
    'NUMERO_IDENTIFICACION',
    'ESTUDIANTE',
    'CORREO_ELECTRONICO',
    'TELEFONO_CONTACTO',
    'CELULAR',
    'PROGRAMA_ESTUDIANTE',
    'METODOLOGIA',
    'SEDE',
    'ESTADO_ESTUDIANTE',
    'PORCENTAJE',
    'AUXILIO',
    'CARTA',
    'LABOR SOCIAL',
    'PROMEDIO',
    'TOTAL DE CREDITOS MATRICULADOS',
    'TOTAL_MATRICULADO_CANCELADO',
    'CREDITOS_REPROBADOS',
    'VALOR_DESCUENTO',
    'TIPO_DESCUENTO',
    'NOVEDAD'
  ]
};

/**
 * Configuración de la aplicación
 */
export const APP_CONFIG = {
  environment: process.env.NODE_ENV || 'development',
  pollingIntervalMinutes: parseInt(process.env.POLLING_INTERVAL_MINUTES) || 5,

  // Rutas del proyecto
  paths: {
    root: PROJECT_ROOT,
    data: join(PROJECT_ROOT, 'data'),
    logs: join(PROJECT_ROOT, 'logs'),
    processedFile: join(PROJECT_ROOT, 'data', 'procesadas.json')
  }
};

/**
 * Validar configuración requerida
 */
export function validateConfig() {
  const errors = [];

  if (!GOOGLE_CONFIG.formId) {
    errors.push('❌ GOOGLE_FORM_ID no está configurado en .env');
  }

  if (!GOOGLE_CONFIG.sheetId) {
    errors.push('❌ GOOGLE_SHEET_ID no está configurado en .env');
  }

  if (!DRIVE_CONFIG.adminEmail) {
    errors.push('❌ ADMIN_EMAIL no está configurado en .env');
  }

  if (errors.length > 0) {
    console.error('\n🚨 ERRORES DE CONFIGURACIÓN:\n');
    errors.forEach(error => console.error(error));
    console.error('\n📝 Por favor, configura las variables en el archivo .env\n');
    return false;
  }

  return true;
}

export default {
  GOOGLE_CONFIG,
  DRIVE_CONFIG,
  VALIDATION_CONFIG,
  SHEET_CONFIG,
  APP_CONFIG,
  validateConfig
};
