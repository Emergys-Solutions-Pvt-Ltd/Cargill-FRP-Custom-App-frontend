export const getEnvVar = (key, fallback = '') => import.meta.env[key] ?? fallback;
