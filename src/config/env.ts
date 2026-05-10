import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  PORT: process.env.PORT ?? '3000',
  SUPABASE_URL: process.env.SUPABASE_URL ?? '',
  SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY ?? '',
  SUPABASE_SERVICE_KEY: process.env.SUPABASE_SERVICE_KEY ?? '',
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS ?? '*',
};

const required = ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'SUPABASE_SERVICE_KEY'] as const;

for (const key of required) {
  if (!ENV[key]) {
    throw new Error(`❌ Variable de entorno requerida no encontrada: ${key}`);
  }
}