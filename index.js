import { GladysIntegration, logger } from '@gladysassistant/integration-sdk';
import { registerHandlers } from './src/handlers.js';

const gladys = new GladysIntegration();

registerHandlers(gladys);
gladys.handleShutdown();

gladys.connect().catch((error) => {
  logger.error('Initial connection failed', error);
  process.exit(1);
});
