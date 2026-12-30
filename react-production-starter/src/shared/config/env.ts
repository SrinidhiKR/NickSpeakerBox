/**
 * The only place that reads build-time environment variables.
 * Everything here ends up in the public bundle, so never put secrets in it.
 */
export const env = {
  apiUrl: import.meta.env.VITE_API_URL || '/api',
}
