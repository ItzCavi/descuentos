/**
 * Sistema de seguimiento de respuestas procesadas
 * Evita reprocesar estudiantes que ya fueron registrados
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { APP_CONFIG } from '../config/config.js';
import { log } from './logger.js';

class ProcessedTracker {
  constructor() {
    this.filePath = APP_CONFIG.paths.processedFile;
    this.processedResponses = this.loadProcessed();
  }

  /**
   * Cargar respuestas procesadas desde archivo
   */
  loadProcessed() {
    try {
      if (existsSync(this.filePath)) {
        const data = readFileSync(this.filePath, 'utf-8');
        return JSON.parse(data);
      }
    } catch (error) {
      log.warn('No se pudo cargar archivo de procesadas, iniciando nuevo', { error: error.message });
    }

    return {
      lastProcessedDate: null,
      responses: [],
      studentIds: new Set()
    };
  }

  /**
   * Guardar respuestas procesadas en archivo
   */
  saveProcessed() {
    try {
      // Convertir Set a Array para JSON
      const dataToSave = {
        ...this.processedResponses,
        studentIds: Array.from(this.processedResponses.studentIds)
      };

      writeFileSync(this.filePath, JSON.stringify(dataToSave, null, 2), 'utf-8');
      log.debug('Archivo de procesadas actualizado');
    } catch (error) {
      log.error('Error guardando archivo de procesadas', { error: error.message });
    }
  }

  /**
   * Verificar si una respuesta ya fue procesada
   * @param {string} responseId - ID de la respuesta del formulario
   * @returns {boolean}
   */
  isProcessed(responseId) {
    if (!this.processedResponses.studentIds) {
      this.processedResponses.studentIds = new Set();
    }

    // Convertir a Set si es Array (al cargar desde JSON)
    if (Array.isArray(this.processedResponses.studentIds)) {
      this.processedResponses.studentIds = new Set(this.processedResponses.studentIds);
    }

    return this.processedResponses.studentIds.has(responseId);
  }

  /**
   * Marcar respuesta como procesada
   * @param {string} responseId - ID de la respuesta
   * @param {Object} metadata - Datos adicionales del estudiante
   */
  markAsProcessed(responseId, metadata = {}) {
    // Asegurar que studentIds es un Set
    if (!this.processedResponses.studentIds) {
      this.processedResponses.studentIds = new Set();
    }
    if (Array.isArray(this.processedResponses.studentIds)) {
      this.processedResponses.studentIds = new Set(this.processedResponses.studentIds);
    }

    this.processedResponses.studentIds.add(responseId);
    this.processedResponses.responses.push({
      responseId,
      processedAt: new Date().toISOString(),
      ...metadata
    });

    this.processedResponses.lastProcessedDate = new Date().toISOString();
    this.saveProcessed();

    log.debug(`Respuesta marcada como procesada: ${responseId}`);
  }

  /**
   * Obtener estadísticas de procesamiento
   */
  getStats() {
    // Asegurar que studentIds es un Set o Array
    let count = 0;
    if (this.processedResponses.studentIds) {
      if (this.processedResponses.studentIds instanceof Set) {
        count = this.processedResponses.studentIds.size;
      } else if (Array.isArray(this.processedResponses.studentIds)) {
        count = this.processedResponses.studentIds.length;
      }
    }

    return {
      totalProcessed: count,
      lastProcessedDate: this.processedResponses.lastProcessedDate,
      responses: this.processedResponses.responses.slice(-10) // Últimas 10
    };
  }

  /**
   * Limpiar todas las respuestas procesadas (usar con cuidado)
   */
  reset() {
    this.processedResponses = {
      lastProcessedDate: null,
      responses: [],
      studentIds: new Set()
    };
    this.saveProcessed();
    log.warn('Registro de procesadas reiniciado');
  }
}

// Exportar instancia singleton
export const tracker = new ProcessedTracker();
export default tracker;
