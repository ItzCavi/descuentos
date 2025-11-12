/**
 * Servicio de Google Drive
 * Maneja creación de carpetas y subida de archivos
 */

import { google } from 'googleapis';
import { authService } from './authService.js';
import { GOOGLE_CONFIG, DRIVE_CONFIG } from '../config/config.js';
import { log } from '../utils/logger.js';

class DriveService {
  constructor() {
    this.drive = null;
    this.rootFolderId = null;
  }

  /**
   * Inicializar servicio de Drive
   */
  async initialize() {
    try {
      const auth = authService.getAuth();
      this.drive = google.drive({ version: 'v3', auth });
      log.debug('Servicio de Drive inicializado');

      // Crear o encontrar carpeta raíz
      await this.ensureRootFolder();
    } catch (error) {
      log.error('Error inicializando servicio de Drive', { error: error.message });
      throw error;
    }
  }

  /**
   * Asegurar que existe la carpeta raíz
   * "Legalizacion descuentos documentos"
   */
  async ensureRootFolder() {
    try {
      // Si ya está configurada en .env
      if (GOOGLE_CONFIG.driveRootFolderId) {
        this.rootFolderId = GOOGLE_CONFIG.driveRootFolderId;
        log.info(`📁 Usando carpeta raíz configurada: ${this.rootFolderId}`);
        return this.rootFolderId;
      }

      log.info(`🔍 Buscando carpeta: ${DRIVE_CONFIG.rootFolderName}`);

      // Buscar carpeta existente
      const response = await this.drive.files.list({
        q: `name='${DRIVE_CONFIG.rootFolderName}' and mimeType='application/vnd.google-apps.folder' and trashed=false`,
        fields: 'files(id, name)',
        spaces: 'drive'
      });

      if (response.data.files && response.data.files.length > 0) {
        this.rootFolderId = response.data.files[0].id;
        log.info(`📁 Carpeta raíz encontrada: ${DRIVE_CONFIG.rootFolderName} (${this.rootFolderId})`);
      } else {
        // Crear carpeta raíz
        const folder = await this.createFolder(DRIVE_CONFIG.rootFolderName);
        this.rootFolderId = folder.id;
        log.success(`Carpeta raíz creada: ${DRIVE_CONFIG.rootFolderName} (${this.rootFolderId})`);
      }

      return this.rootFolderId;
    } catch (error) {
      log.error('Error asegurando carpeta raíz', { error: error.message });
      throw error;
    }
  }

  /**
   * Crear una carpeta en Drive
   */
  async createFolder(folderName, parentFolderId = null) {
    try {
      if (!this.drive) {
        await this.initialize();
      }

      const fileMetadata = {
        name: folderName,
        mimeType: 'application/vnd.google-apps.folder'
      };

      if (parentFolderId) {
        fileMetadata.parents = [parentFolderId];
      }

      const folder = await this.drive.files.create({
        requestBody: fileMetadata,
        fields: 'id, name, webViewLink'
      });

      log.createdFolder(folderName, folder.data.id);

      return folder.data;
    } catch (error) {
      log.error('Error creando carpeta', {
        folderName,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Crear carpeta para un estudiante
   * Dentro de la carpeta raíz
   */
  async createStudentFolder(studentName, studentId) {
    try {
      if (!this.rootFolderId) {
        await this.ensureRootFolder();
      }

      // Nombre de la carpeta: "NombreEstudiante - Cedula"
      const folderName = `${studentName} - ${studentId}`;

      // Verificar si ya existe
      const existing = await this.findFolder(folderName, this.rootFolderId);
      if (existing) {
        log.info(`📁 Carpeta ya existe: ${folderName}`);
        return existing;
      }

      // Crear carpeta
      const folder = await this.createFolder(folderName, this.rootFolderId);

      return folder;
    } catch (error) {
      log.error('Error creando carpeta de estudiante', {
        studentName,
        studentId,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Buscar carpeta por nombre
   */
  async findFolder(folderName, parentFolderId = null) {
    try {
      let query = `name='${folderName}' and mimeType='application/vnd.google-apps.folder' and trashed=false`;

      if (parentFolderId) {
        query += ` and '${parentFolderId}' in parents`;
      }

      const response = await this.drive.files.list({
        q: query,
        fields: 'files(id, name, webViewLink)',
        spaces: 'drive'
      });

      return response.data.files && response.data.files.length > 0
        ? response.data.files[0]
        : null;
    } catch (error) {
      log.error('Error buscando carpeta', { folderName, error: error.message });
      return null;
    }
  }

  /**
   * Copiar archivo de Google Drive a otra ubicación
   * (Para archivos adjuntos del formulario que ya están en Drive)
   */
  async copyFile(fileId, destinationFolderId, newFileName = null) {
    try {
      if (!this.drive) {
        await this.initialize();
      }

      const fileMetadata = {
        parents: [destinationFolderId]
      };

      if (newFileName) {
        fileMetadata.name = newFileName;
      }

      const copiedFile = await this.drive.files.copy({
        fileId: fileId,
        requestBody: fileMetadata,
        fields: 'id, name, mimeType, webViewLink'
      });

      log.uploadedFile(copiedFile.data.name, copiedFile.data.id);

      return copiedFile.data;
    } catch (error) {
      log.error('Error copiando archivo', {
        fileId,
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Subir archivos del estudiante a su carpeta
   */
  async uploadStudentDocuments(studentFolderId, documents) {
    try {
      const uploadedFiles = [];

      for (const doc of documents) {
        try {
          // Los archivos del formulario vienen como IDs de Drive
          const copiedFile = await this.copyFile(
            doc.fileId,
            studentFolderId,
            doc.fileName
          );

          uploadedFiles.push(copiedFile);
        } catch (error) {
          log.error('Error subiendo documento individual', {
            fileName: doc.fileName,
            error: error.message
          });
        }
      }

      return uploadedFiles;
    } catch (error) {
      log.error('Error subiendo documentos del estudiante', {
        error: error.message
      });
      throw error;
    }
  }

  /**
   * Obtener ID de la carpeta raíz
   */
  getRootFolderId() {
    return this.rootFolderId;
  }

  /**
   * Compartir carpeta con usuario
   */
  async shareFolderWithUser(folderId, email, role = 'reader') {
    try {
      await this.drive.permissions.create({
        fileId: folderId,
        requestBody: {
          type: 'user',
          role: role,
          emailAddress: email
        },
        fields: 'id'
      });

      log.info(`📤 Carpeta compartida con: ${email}`);
    } catch (error) {
      log.error('Error compartiendo carpeta', {
        folderId,
        email,
        error: error.message
      });
    }
  }
}

// Exportar instancia singleton
export const driveService = new DriveService();
export default driveService;
