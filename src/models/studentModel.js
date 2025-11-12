/**
 * Modelo de estudiante
 * Define estructura y validaciones
 */

import { VALIDATION_CONFIG } from '../config/config.js';

export class Student {
  constructor(formResponse) {
    // Datos básicos del estudiante
    this.responseId = formResponse.responseId;
    this.numeroIdentificacion = formResponse.numeroIdentificacion || '';
    this.nombreCompleto = formResponse.nombreCompleto || '';
    this.correoElectronico = formResponse.correoElectronico || '';
    this.telefonoContacto = formResponse.telefonoContacto || '';
    this.celular = formResponse.celular || '';
    this.programa = formResponse.programa || '';
    this.metodologia = formResponse.metodologia || '';
    this.sede = formResponse.sede || '';

    // Documentos adjuntos
    this.cartaRenovacion = formResponse.cartaRenovacion || [];
    this.compromisoAuxilio = formResponse.compromisoAuxilio || [];
    this.registroLaborSocial = formResponse.registroLaborSocial || [];

    // Metadata
    this.createTime = formResponse.createTime;
    this.lastSubmittedTime = formResponse.lastSubmittedTime;
  }

  /**
   * Validar datos del estudiante
   */
  validate() {
    const errors = [];

    // Validaciones obligatorias
    if (!this.numeroIdentificacion) {
      errors.push('Número de identificación es obligatorio');
    }

    if (!this.nombreCompleto) {
      errors.push('Nombre completo es obligatorio');
    }

    if (!this.correoElectronico) {
      errors.push('Correo electrónico es obligatorio');
    } else if (!VALIDATION_CONFIG.isValidEmail(this.correoElectronico)) {
      errors.push(`Correo debe ser del dominio @${VALIDATION_CONFIG.allowedDomain}`);
    }

    if (!this.programa) {
      errors.push('Programa académico es obligatorio');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Verificar documentos entregados
   */
  checkDocuments() {
    return {
      tieneCarta: this.cartaRenovacion && this.cartaRenovacion.length > 0,
      tieneCompromiso: this.compromisoAuxilio && this.compromisoAuxilio.length > 0,
      tieneLaborSocial: this.registroLaborSocial && this.registroLaborSocial.length > 0
    };
  }

  /**
   * Obtener todos los documentos
   */
  getAllDocuments() {
    const documents = [];

    if (this.cartaRenovacion && this.cartaRenovacion.length > 0) {
      documents.push(...this.cartaRenovacion.map(file => ({
        ...file,
        tipo: 'Carta de renovación'
      })));
    }

    if (this.compromisoAuxilio && this.compromisoAuxilio.length > 0) {
      documents.push(...this.compromisoAuxilio.map(file => ({
        ...file,
        tipo: 'Compromiso auxilio'
      })));
    }

    if (this.registroLaborSocial && this.registroLaborSocial.length > 0) {
      documents.push(...this.registroLaborSocial.map(file => ({
        ...file,
        tipo: 'Registro labor social'
      })));
    }

    return documents;
  }

  /**
   * Verificar si tiene todos los documentos requeridos
   */
  hasAllDocuments() {
    const docs = this.checkDocuments();
    return docs.tieneCarta && docs.tieneCompromiso && docs.tieneLaborSocial;
  }

  /**
   * Obtener resumen del estudiante
   */
  getSummary() {
    const docs = this.checkDocuments();

    return {
      nombre: this.nombreCompleto,
      cedula: this.numeroIdentificacion,
      correo: this.correoElectronico,
      programa: this.programa,
      documentos: {
        carta: docs.tieneCarta ? '✅' : '❌',
        compromiso: docs.tieneCompromiso ? '✅' : '❌',
        laborSocial: docs.tieneLaborSocial ? '✅' : '❌',
        completo: this.hasAllDocuments()
      }
    };
  }

  /**
   * Convertir a objeto plano para el sheet
   */
  toSheetData() {
    const docs = this.checkDocuments();

    return {
      numeroIdentificacion: this.numeroIdentificacion,
      nombreCompleto: this.nombreCompleto,
      correoElectronico: this.correoElectronico,
      telefonoContacto: this.telefonoContacto,
      celular: this.celular,
      programa: this.programa,
      metodologia: this.metodologia,
      sede: this.sede,
      tieneCarta: docs.tieneCarta,
      tieneCompromiso: docs.tieneCompromiso,
      tieneLaborSocial: docs.tieneLaborSocial
    };
  }

  /**
   * Obtener nombre de carpeta
   */
  getFolderName() {
    return `${this.nombreCompleto} - ${this.numeroIdentificacion}`;
  }
}

export default Student;
