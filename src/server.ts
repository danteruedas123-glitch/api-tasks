import { createApp } from './app';
import { ENV } from './config/env';

const app = createApp();

app.listen(ENV.PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${ENV.PORT}`);
  console.log(`🏥 Health check: http://localhost:${ENV.PORT}/health`);
});