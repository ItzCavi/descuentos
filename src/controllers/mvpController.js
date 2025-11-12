/**
 * Controlador principal del MVP
 * Orquesta el procesamiento de estudiantes
 */

import { authService } from '../services/authService.js';
import { formService } from '../services/formService.js';
import { driveService } from '../services/driveService.js';
import { sheetService } from '../services/sheetService.js';
import { Student } from '../models/studentModel.js';
import { tracker } from '../utils/tracker.js';
import { log } from '../utils/logger.js';

class MVPController {
  constructor() {
    this.initialized = false;
  }

  /**
   * Inicializar todos los servicios
   */
  async initialize() {
    try {
      log.info('🚀 Inicializando servicios...');

      // Autenticación
      await authService.authenticate();

      // Inicializar servicios
      await formService.initialize();
      await driveService.initialize();
      await sheetService.initialize();

      // Asegurar encabezados en el sheet
      await sheetService.ensureHeaders();

      this.initialized = true;
      log.success('Todos los servicios inicializados correctamente');

      return true;
    } catch (error) {
      log.error('Error inicializando servicios', {
        error: error.message,
        stack: error.stack
      });
      throw error;
    }
  }

  /**
   * Procesar nuevas respuestas del formulario
   */
  async processNewResponses() {
    try {
      if (!this.initialized) {
        await this.initialize();
      }

      log.info('📋 Buscando nuevas respuestas...');

      // Obtener respuestas del formulario
      const responses = await formService.getResponses();

      if (!responses || responses.length === 0) {
        log.info('No hay respuestas nuevas para procesar');
        return { processed: 0, skipped: 0, errors: 0 };
      }

      log.info(`📊 Total de respuestas obtenidas: ${responses.length}`);

      // Filtrar respuestas no procesadas
      const newResponses = responses.filter(response => {
        return !tracker.isProcessed(response.responseId);
      });

      log.info(`🆕 Respuestas nuevas: ${newResponses.length}`);

      if (newResponses.length === 0) {
        log.info('Todas las respuestas ya fueron procesadas');
        return { processed: 0, skipped: responses.length, errors: 0 };
      }

      // Procesar cada respuesta
      let processed = 0;
      let errors = 0;

      for (const response of newResponses) {
        try {
          await this.processStudent(response);
          processed++;
        } catch (error) {
          log.error('Error procesando estudiante', {
            responseId: response.responseId,
            error: error.message
          });
          errors++;
        }
      }

      const summary = {
        processed,
        skipped: responses.length - newResponses.length,
        errors
      };

      log.success(`Procesamiento completado: ${processed} procesados, ${summary.skipped} omitidos, ${errors} errores`);

      return summary;
    } catch (error) {
      log.error('Error en processNewResponses', {
        error: error.message,
        stack: error.stack
      });
      throw error;
    }
  }

  /**
   * Procesar un estudiante individual
   */
  async processStudent(formResponse) {
    try {
      // Crear modelo de estudiante
      const student = new Student(formResponse);

      log.processingStudent(student.nombreCompleto);

      // Validar datos
      const validation = student.validate();
      if (!validation.isValid) {
        log.validationError('Estudiante con datos inválidos', {
          nombre: student.nombreCompleto,
          errores: validation.errors
        });
        throw new Error(`Validación fallida: ${validation.errors.join(', ')}`);
      }

      // Mostrar resumen
      const summary = student.getSummary();
      log.info('📄 Resumen del estudiante:', summary);

      // 1. Crear carpeta del estudiante en Drive
      const studentFolder = await driveService.createStudentFolder(
        student.nombreCompleto,
        student.numeroIdentificacion
      );

      // 2. Subir documentos a la carpeta
      const documents = student.getAllDocuments();
      if (documents.length > 0) {
        await driveService.uploadStudentDocuments(studentFolder.id, documents);
        log.success(`${documents.length} documentos subidos correctamente`);
      } else {
        log.warn('No se encontraron documentos para subir');
      }

      // 3. Agregar fila en el Excel
      const sheetData = student.toSheetData();
      await sheetService.addStudentRow(sheetData);

      // 4. Marcar como procesado
      tracker.markAsProcessed(student.responseId, {
        nombre: student.nombreCompleto,
        cedula: student.numeroIdentificacion,
        carpetaId: studentFolder.id
      });

      log.success(`Estudiante procesado exitosamente: ${student.nombreCompleto}`);

      return {
        success: true,
        student: student.nombreCompleto,
        folderId: studentFolder.id,
        documentsUploaded: documents.length
      };
    } catch (error) {
      log.error('Error procesando estudiante', {
        error: error.message,
        stack: error.stack
      });
      throw error;
    }
  }

  /**
   * Procesar todas las respuestas (incluso ya procesadas)
   */
  async processAllResponses() {
    try {
      if (!this.initialized) {
        await this.initialize();
      }

      log.warn('⚠️ Procesando TODAS las respuestas (incluyendo ya procesadas)');

      // Obtener todas las respuestas
      const responses = await formService.getResponses();

      if (!responses || responses.length === 0) {
        log.info('No hay respuestas para procesar');
        return { processed: 0, errors: 0 };
      }

      log.info(`📊 Total de respuestas: ${responses.length}`);

      let processed = 0;
      let errors = 0;

      for (const response of responses) {
        try {
          await this.processStudent(response);
          processed++;
        } catch (error) {
          log.error('Error procesando estudiante', {
            responseId: response.responseId,
            error: error.message
          });
          errors++;
        }
      }

      log.success(`Procesamiento completado: ${processed} procesados, ${errors} errores`);

      return { processed, errors };
    } catch (error) {
      log.error('Error en processAllResponses', {
        error: error.message,
        stack: error.stack
      });
      throw error;
    }
  }

  /**
   * Obtener estadísticas de procesamiento
   */
  getStats() {
    return tracker.getStats();
  }

  /**
   * Reiniciar registro de procesadas
   */
  resetProcessed() {
    tracker.reset();
    log.warn('⚠️ Registro de procesadas reiniciado');
  }
}

// Exportar instancia singleton
export const mvpController = new MVPController();
export default mvpController;
