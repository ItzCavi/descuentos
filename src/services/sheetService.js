/**
 * Servicio de Google Sheets
 * Maneja lectura y escritura en la matriz de seguimiento
 */

import { google } from 'googleapis';
import { authService } from './authService.js';
import { GOOGLE_CONFIG, SHEET_CONFIG } from '../config/config.js';
import { log } from '../utils/logger.js';

class SheetService {
  constructor() {
    this.sheets = null;
  }

  /**
   * Inicializar servicio de Sheets
   */
  async initialize() {
    try {
      const auth = authService.getAuth();
      this.sheets = google.sheets({ version: 'v4', auth });
      log.debug('Servicio de Sheets inicializado');
    } catch (error) {
      log.error('Error inicializando servicio de Sheets', { error: error.message });
      throw error;
    }
  }

  /**
   * Leer datos del sheet
   */
  async readSheet(range = 'A1:Z1000') {
    try {
      if (!this.sheets) {
        await this.initialize();
      }

      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId: GOOGLE_CONFIG.sheetId,
        range: `${SHEET_CONFIG.sheetName}!${range}`
      });

      return response.data.values || [];
    } catch (error) {
      log.error('Error leyendo sheet', { error: error.message });
      throw error;
    }
  }

  /**
   * Verificar si un estudiante ya existe en el sheet
   */
  async studentExists(numeroIdentificacion) {
    try {
      const data = await this.readSheet('A2:A1000'); // Columna de cédulas

      for (const row of data) {
        if (row[0] && row[0].toString() === numeroIdentificacion.toString()) {
          return true;
        }
      }

      return false;
    } catch (error) {
      log.error('Error verificando existencia de estudiante', {
        numeroIdentificacion,
        error: error.message
      });
      return false;
    }
  }

  /**
   * Agregar fila con datos del estudiante
   */
  async addStudentRow(studentData) {
    try {
      if (!this.sheets) {
        await this.initialize();
      }

      // Verificar si ya existe
      const exists = await this.studentExists(studentData.numeroIdentificacion);
      if (exists) {
        log.warn(`Estudiante ya existe en el sheet: ${studentData.nombreCompleto}`);
        return null;
      }

      // Preparar datos según las columnas del sheet
      const row = this.prepareStudentRow(studentData);

      // Agregar fila al final
      const response = await this.sheets.spreadsheets.values.append({
        spreadsheetId: GOOGLE_CONFIG.sheetId,
        range: `${SHEET_CONFIG.sheetName}!A2:Z2`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [row]
        }
      });

      log.sheetUpdated(studentData.nombreCompleto);

      return response.data;
    } catch (error) {
      log.error('Error agregando fila de estudiante', {
        student: studentData.nombreCompleto,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Preparar fila con datos del estudiante
   * Según las columnas definidas en SHEET_CONFIG
   */
  prepareStudentRow(studentData) {
    const row = new Array(SHEET_CONFIG.headers.length).fill('');

    // Mapear datos a columnas
    row[SHEET_CONFIG.columns.NUMERO_IDENTIFICACION] = studentData.numeroIdentificacion || '';
    row[SHEET_CONFIG.columns.ESTUDIANTE] = studentData.nombreCompleto || '';
    row[SHEET_CONFIG.columns.CORREO_ELECTRONICO] = studentData.correoElectronico || '';
    row[SHEET_CONFIG.columns.TELEFONO_CONTACTO] = studentData.telefonoContacto || '';
    row[SHEET_CONFIG.columns.CELULAR] = studentData.celular || '';
    row[SHEET_CONFIG.columns.PROGRAMA_ESTUDIANTE] = studentData.programa || '';
    row[SHEET_CONFIG.columns.METODOLOGIA] = studentData.metodologia || '';
    row[SHEET_CONFIG.columns.SEDE] = studentData.sede || '';
    row[SHEET_CONFIG.columns.ESTADO_ESTUDIANTE] = 'ACTIVO'; // Por defecto

    // Documentos entregados
    row[SHEET_CONFIG.columns.CARTA] = studentData.tieneCarta ? 'Sí' : 'No';
    row[SHEET_CONFIG.columns.AUXILIO] = studentData.tieneCompromiso ? 'Sí' : 'No';
    row[SHEET_CONFIG.columns.LABOR_SOCIAL] = studentData.tieneLaborSocial ? 'Sí' : 'No';

    // Campos que se llenarán manualmente después
    row[SHEET_CONFIG.columns.PORCENTAJE] = '';
    row[SHEET_CONFIG.columns.PROMEDIO] = '';
    row[SHEET_CONFIG.columns.TOTAL_CREDITOS_MATRICULADOS] = '';
    row[SHEET_CONFIG.columns.TOTAL_MATRICULADO_CANCELADO] = '';
    row[SHEET_CONFIG.columns.CREDITOS_REPROBADOS] = '';
    row[SHEET_CONFIG.columns.VALOR_DESCUENTO] = '';
    row[SHEET_CONFIG.columns.TIPO_DESCUENTO] = '';
    row[SHEET_CONFIG.columns.NOVEDAD] = 'Procesado automáticamente';

    return row;
  }

  /**
   * Actualizar fila existente
   */
  async updateStudentRow(numeroIdentificacion, newData) {
    try {
      if (!this.sheets) {
        await this.initialize();
      }

      // Buscar fila del estudiante
      const data = await this.readSheet('A2:A1000');

      let rowIndex = -1;
      for (let i = 0; i < data.length; i++) {
        if (data[i][0] && data[i][0].toString() === numeroIdentificacion.toString()) {
          rowIndex = i + 2; // +2 porque empezamos en A2
          break;
        }
      }

      if (rowIndex === -1) {
        log.warn(`Estudiante no encontrado para actualizar: ${numeroIdentificacion}`);
        return null;
      }

      // Preparar datos
      const row = this.prepareStudentRow(newData);

      // Actualizar fila
      const response = await this.sheets.spreadsheets.values.update({
        spreadsheetId: GOOGLE_CONFIG.sheetId,
        range: `${SHEET_CONFIG.sheetName}!A${rowIndex}:Z${rowIndex}`,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [row]
        }
      });

      log.info(`📊 Fila actualizada para: ${newData.nombreCompleto}`);

      return response.data;
    } catch (error) {
      log.error('Error actualizando fila de estudiante', {
        numeroIdentificacion,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Obtener todas las filas de estudiantes
   */
  async getAllStudents() {
    try {
      const data = await this.readSheet('A2:Z1000');
      return data;
    } catch (error) {
      log.error('Error obteniendo todos los estudiantes', { error: error.message });
      throw error;
    }
  }

  /**
   * Crear encabezados si no existen
   */
  async ensureHeaders() {
    try {
      if (!this.sheets) {
        await this.initialize();
      }

      // Leer primera fila
      const firstRow = await this.readSheet('A1:Z1');

      if (!firstRow || firstRow.length === 0 || firstRow[0].length === 0) {
        // Crear encabezados
        await this.sheets.spreadsheets.values.update({
          spreadsheetId: GOOGLE_CONFIG.sheetId,
          range: `${SHEET_CONFIG.sheetName}!A1:Z1`,
          valueInputOption: 'USER_ENTERED',
          requestBody: {
            values: [SHEET_CONFIG.headers]
          }
        });

        log.success('Encabezados creados en el sheet');
      }
    } catch (error) {
      log.error('Error asegurando encabezados', { error: error.message });
    }
  }
}

// Exportar instancia singleton
export const sheetService = new SheetService();
export default sheetService;
