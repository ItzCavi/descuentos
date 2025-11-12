/**
 * Punto de entrada principal de la aplicación
 * Sistema de Legalización de Descuentos Estudiantiles
 * Universidad Católica Luis Amigó
 */

import { mvpController } from './controllers/mvpController.js';
import { validateConfig, APP_CONFIG } from './config/config.js';
import { log } from './utils/logger.js';
import { mkdirSync, existsSync } from 'fs';

// Banner de la aplicación
function showBanner() {
  console.log('\n╔═══════════════════════════════════════════════════════════════╗');
  console.log('║                                                               ║');
  console.log('║   📚 SISTEMA DE LEGALIZACIÓN DE DESCUENTOS ESTUDIANTILES     ║');
  console.log('║   Universidad Católica Luis Amigó                            ║');
  console.log('║                                                               ║');
  console.log('╚═══════════════════════════════════════════════════════════════╝\n');
}

// Crear carpetas necesarias
function ensureDirectories() {
  const directories = [
    APP_CONFIG.paths.data,
    APP_CONFIG.paths.logs
  ];

  for (const dir of directories) {
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
      log.debug(`Directorio creado: ${dir}`);
    }
  }
}

/**
 * Modo normal: Procesar solo respuestas nuevas
 */
async function normalMode() {
  try {
    log.info('🔄 Modo normal: Procesando respuestas nuevas...\n');

    const result = await mvpController.processNewResponses();

    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('📊 RESUMEN DEL PROCESAMIENTO');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log(`✅ Procesados:  ${result.processed}`);
    console.log(`⏭️  Omitidos:    ${result.skipped}`);
    console.log(`❌ Errores:     ${result.errors}`);
    console.log('═══════════════════════════════════════════════════════════════\n');

    // Mostrar estadísticas
    const stats = mvpController.getStats();
    console.log('📈 ESTADÍSTICAS GENERALES');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log(`Total procesados histórico: ${stats.totalProcessed}`);
    console.log(`Última ejecución:          ${stats.lastProcessedDate || 'Nunca'}`);
    console.log('═══════════════════════════════════════════════════════════════\n');
  } catch (error) {
    log.error('Error en modo normal', { error: error.message });
    process.exit(1);
  }
}

/**
 * Modo watch: Ejecutar cada X minutos
 */
async function watchMode() {
  try {
    log.info(`👀 Modo watch: Ejecutando cada ${APP_CONFIG.pollingIntervalMinutes} minutos...\n`);

    // Ejecutar inmediatamente
    await normalMode();

    // Luego ejecutar cada X minutos
    const intervalMs = APP_CONFIG.pollingIntervalMinutes * 60 * 1000;

    setInterval(async () => {
      log.info('\n🔄 Ejecutando verificación periódica...');
      await normalMode();
    }, intervalMs);

    console.log(`⏰ Sistema en espera. Próxima ejecución en ${APP_CONFIG.pollingIntervalMinutes} minutos...`);
    console.log('   Presiona Ctrl+C para detener.\n');
  } catch (error) {
    log.error('Error en modo watch', { error: error.message });
    process.exit(1);
  }
}

/**
 * Modo all: Procesar todas las respuestas
 */
async function processAllMode() {
  try {
    console.log('\n⚠️  ADVERTENCIA: Procesarás TODAS las respuestas del formulario');
    console.log('   Esto incluye respuestas ya procesadas anteriormente.\n');

    log.info('🔄 Modo all: Procesando todas las respuestas...\n');

    const result = await mvpController.processAllResponses();

    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('📊 RESUMEN DEL PROCESAMIENTO TOTAL');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log(`✅ Procesados:  ${result.processed}`);
    console.log(`❌ Errores:     ${result.errors}`);
    console.log('═══════════════════════════════════════════════════════════════\n');
  } catch (error) {
    log.error('Error en modo all', { error: error.message });
    process.exit(1);
  }
}

/**
 * Modo test: Verificar configuración y conexión
 */
async function testMode() {
  try {
    log.info('🧪 Modo test: Verificando configuración y conexión...\n');

    // Inicializar servicios
    await mvpController.initialize();

    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log('✅ CONFIGURACIÓN VERIFICADA');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log('✅ Autenticación con Google APIs');
    console.log('✅ Conexión con Google Forms');
    console.log('✅ Conexión con Google Sheets');
    console.log('✅ Conexión con Google Drive');
    console.log('═══════════════════════════════════════════════════════════════\n');

    log.success('Todas las verificaciones pasaron correctamente');
  } catch (error) {
    console.log('\n❌ ERROR EN LA CONFIGURACIÓN\n');
    log.error('Error en modo test', { error: error.message });
    process.exit(1);
  }
}

/**
 * Función principal
 */
async function main() {
  showBanner();

  // Crear carpetas necesarias
  ensureDirectories();

  // Validar configuración
  if (!validateConfig()) {
    process.exit(1);
  }

  // Obtener argumentos de línea de comandos
  const args = process.argv.slice(2);
  const mode = args[0] || '';

  try {
    switch (mode) {
      case '--watch':
        await watchMode();
        break;

      case '--all':
        await processAllMode();
        break;

      case '--test':
        await testMode();
        break;

      default:
        await normalMode();
        break;
    }
  } catch (error) {
    log.error('Error fatal en la aplicación', {
      error: error.message,
      stack: error.stack
    });
    process.exit(1);
  }
}

// Manejo de errores no capturados
process.on('unhandledRejection', (error) => {
  log.error('Promesa rechazada no manejada', { error: error.message });
  process.exit(1);
});

process.on('uncaughtException', (error) => {
  log.error('Excepción no capturada', { error: error.message });
  process.exit(1);
});

// Ejecutar aplicación
main();
