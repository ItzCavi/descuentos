/**
 * Servicio de autenticación con Google APIs
 * Maneja la autenticación usando Service Account o OAuth2
 */

import { google } from 'googleapis';
import { readFileSync } from 'fs';
import { GOOGLE_CONFIG } from '../config/config.js';
import { log } from '../utils/logger.js';

class AuthService {
  constructor() {
    this.auth = null;
  }

  /**
   * Inicializar autenticación con Google
   * Usa Service Account (recomendado para automatización)
   */
  async authenticate() {
    try {
      log.info('🔐 Iniciando autenticación con Google APIs...');

      // Leer credenciales
      const credentials = JSON.parse(
        readFileSync(GOOGLE_CONFIG.credentials, 'utf-8')
      );

      // Crear cliente de autenticación
      this.auth = new google.auth.GoogleAuth({
        credentials,
        scopes: GOOGLE_CONFIG.scopes
      });

      // Obtener cliente autenticado
      const client = await this.auth.getClient();

      // Verificar autenticación
      const tokenInfo = await client.getAccessToken();

      if (tokenInfo.token) {
        log.success('Autenticación exitosa con Google APIs');
        return this.auth;
      } else {
        throw new Error('No se pudo obtener token de acceso');
      }
    } catch (error) {
      log.error('Error en autenticación', {
        error: error.message,
        stack: error.stack
      });

      if (error.message.includes('ENOENT')) {
        console.error('\n❌ No se encontró el archivo credentials.json');
        console.error('📝 Pasos para obtener credenciales:');
        console.error('1. Ve a https://console.cloud.google.com/');
        console.error('2. Crea o selecciona un proyecto');
        console.error('3. Habilita las APIs: Forms, Sheets, Drive');
        console.error('4. Crea una Service Account');
        console.error('5. Descarga las credenciales JSON');
        console.error('6. Guarda el archivo como credentials.json en la raíz del proyecto\n');
      }

      throw error;
    }
  }

  /**
   * Obtener cliente autenticado
   */
  getAuth() {
    if (!this.auth) {
      throw new Error('Autenticación no inicializada. Llama a authenticate() primero');
    }
    return this.auth;
  }

  /**
   * Verificar si está autenticado
   */
  isAuthenticated() {
    return this.auth !== null;
  }
}

// Exportar instancia singleton
export const authService = new AuthService();
export default authService;
