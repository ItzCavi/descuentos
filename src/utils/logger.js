/**
 * Sistema de logging usando Winston
 * Registra eventos importantes en consola y archivo
 */

import winston from 'winston';
import { join } from 'path';
import { APP_CONFIG } from '../config/config.js';

// Formato personalizado para los logs
const customFormat = winston.format.printf(({ level, message, timestamp, ...metadata }) => {
  let msg = `${timestamp} [${level}]: ${message}`;

  // Agregar metadata si existe
  if (Object.keys(metadata).length > 0) {
    msg += ` ${JSON.stringify(metadata)}`;
  }

  return msg;
});

// Crear logger
const logger = winston.createLogger({
  level: APP_CONFIG.environment === 'production' ? 'info' : 'debug',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    customFormat
  ),
  transports: [
    // Escribir logs en consola
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        customFormat
      )
    }),
    // Escribir logs en archivo
    new winston.transports.File({
      filename: join(APP_CONFIG.paths.logs, 'error.log'),
      level: 'error'
    }),
    new winston.transports.File({
      filename: join(APP_CONFIG.paths.logs, 'combined.log')
    })
  ]
});

/**
 * Wrapper con métodos convenientes
 */
export const log = {
  info: (message, meta = {}) => logger.info(message, meta),
  error: (message, meta = {}) => logger.error(message, meta),
  warn: (message, meta = {}) => logger.warn(message, meta),
  debug: (message, meta = {}) => logger.debug(message, meta),
  success: (message, meta = {}) => logger.info(`✅ ${message}`, meta),

  // Métodos específicos para el proyecto
  processingStudent: (studentName) => {
    logger.info(`📋 Procesando estudiante: ${studentName}`);
  },

  createdFolder: (folderName, folderId) => {
    logger.info(`📁 Carpeta creada: ${folderName}`, { folderId });
  },

  uploadedFile: (fileName, fileId) => {
    logger.info(`📤 Archivo subido: ${fileName}`, { fileId });
  },

  sheetUpdated: (studentName) => {
    logger.info(`📊 Excel actualizado para: ${studentName}`);
  },

  validationError: (message, details = {}) => {
    logger.warn(`⚠️ Error de validación: ${message}`, details);
  }
};

export default logger;
