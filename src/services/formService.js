/**
 * Servicio de Google Forms
 * Lee respuestas del formulario y extrae información de estudiantes
 */

import { google } from 'googleapis';
import { authService } from './authService.js';
import { GOOGLE_CONFIG, VALIDATION_CONFIG } from '../config/config.js';
import { log } from '../utils/logger.js';

class FormService {
  constructor() {
    this.forms = null;
  }

  /**
   * Inicializar servicio de Forms
   */
  async initialize() {
    try {
      const auth = authService.getAuth();
      this.forms = google.forms({ version: 'v1', auth });
      log.debug('Servicio de Forms inicializado');
    } catch (error) {
      log.error('Error inicializando servicio de Forms', { error: error.message });
      throw error;
    }
  }

  /**
   * Obtener todas las respuestas del formulario
   */
  async getResponses() {
    try {
      if (!this.forms) {
        await this.initialize();
      }

      log.info('📥 Obteniendo respuestas del formulario...');

      // Obtener estructura del formulario primero
      const form = await this.forms.forms.get({
        formId: GOOGLE_CONFIG.formId
      });

      // Obtener respuestas
      const responses = await this.forms.forms.responses.list({
        formId: GOOGLE_CONFIG.formId
      });

      if (!responses.data.responses || responses.data.responses.length === 0) {
        log.info('No hay respuestas en el formulario');
        return [];
      }

      log.info(`📊 Se encontraron ${responses.data.responses.length} respuestas`);

      // Parsear respuestas
      const parsedResponses = this.parseResponses(form.data, responses.data.responses);

      return parsedResponses;
    } catch (error) {
      log.error('Error obteniendo respuestas del formulario', {
        error: error.message,
        stack: error.stack
      });
      throw error;
    }
  }

  /**
   * Parsear respuestas del formulario
   */
  parseResponses(formStructure, responses) {
    const parsedResponses = [];

    // Crear mapeo de preguntas
    const questionMap = this.createQuestionMap(formStructure);

    for (const response of responses) {
      try {
        const parsedResponse = this.parseResponse(response, questionMap);

        // Validar correo
        if (!VALIDATION_CONFIG.isValidEmail(parsedResponse.correoElectronico)) {
          log.validationError(
            `Correo no válido o no pertenece al dominio ${VALIDATION_CONFIG.allowedDomain}`,
            { email: parsedResponse.correoElectronico }
          );
          continue;
        }

        parsedResponses.push(parsedResponse);
      } catch (error) {
        log.error('Error parseando respuesta individual', {
          responseId: response.responseId,
          error: error.message
        });
      }
    }

    return parsedResponses;
  }

  /**
   * Crear mapeo de preguntas del formulario
   */
  createQuestionMap(formStructure) {
    const map = {};

    if (!formStructure.items) return map;

    for (const item of formStructure.items) {
      if (item.title) {
        map[item.questionItem?.question?.questionId] = {
          title: item.title,
          type: this.getQuestionType(item)
        };
      }
    }

    return map;
  }

  /**
   * Obtener tipo de pregunta
   */
  getQuestionType(item) {
    if (item.questionItem?.question?.textQuestion) return 'text';
    if (item.questionItem?.question?.choiceQuestion) return 'choice';
    if (item.questionItem?.question?.fileUploadQuestion) return 'file';
    return 'unknown';
  }

  /**
   * Parsear una respuesta individual
   */
  parseResponse(response, questionMap) {
    const answers = response.answers || {};
    const parsed = {
      responseId: response.responseId,
      createTime: response.createTime,
      lastSubmittedTime: response.lastSubmittedTime
    };

    // Mapeo de campos esperados (ajustar según tu formulario real)
    const fieldMapping = {
      'Número de identificación': 'numeroIdentificacion',
      'Nombre completo': 'nombreCompleto',
      'Correo electrónico': 'correoElectronico',
      'Teléfono de contacto': 'telefonoContacto',
      'Celular': 'celular',
      'Programa': 'programa',
      'Metodología': 'metodologia',
      'Sede': 'sede',
      'Carta de renovación': 'cartaRenovacion',
      'Compromiso auxilio': 'compromisoAuxilio',
      'Registro labor social': 'registroLaborSocial'
    };

    // Extraer respuestas
    for (const [questionId, answer] of Object.entries(answers)) {
      const question = questionMap[questionId];
      if (!question) continue;

      const questionTitle = question.title;
      const fieldName = fieldMapping[questionTitle];

      if (fieldName) {
        if (question.type === 'file' && answer.fileUploadAnswers) {
          // Archivos adjuntos
          parsed[fieldName] = answer.fileUploadAnswers.answers.map(file => ({
            fileId: file.fileId,
            fileName: file.fileName,
            mimeType: file.mimeType
          }));
        } else if (answer.textAnswers) {
          // Respuestas de texto
          parsed[fieldName] = answer.textAnswers.answers[0]?.value || '';
        }
      }
    }

    return parsed;
  }

  /**
   * Obtener respuestas nuevas (desde cierta fecha)
   */
  async getNewResponses(sinceDate = null) {
    const allResponses = await this.getResponses();

    if (!sinceDate) {
      return allResponses;
    }

    const since = new Date(sinceDate);
    return allResponses.filter(response => {
      const responseDate = new Date(response.lastSubmittedTime);
      return responseDate > since;
    });
  }
}

// Exportar instancia singleton
export const formService = new FormService();
export default formService;
