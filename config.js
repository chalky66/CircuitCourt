/*
 * Runtime configuration for static hosts.
 *
 * Leave this empty for builds that embed VITE_API_BASE_URL, including the
 * GitHub Pages integration build. A production static host can edit the
 * deployed config.js instead of rebuilding:
 *
 * window.__CIRCUITCOURT_CONFIG__ = {
 *   apiBaseUrl: 'https://api.yourdomain.example',
 *   appEnv: 'production',
 * }
 */
window.__CIRCUITCOURT_CONFIG__ = window.__CIRCUITCOURT_CONFIG__ || {}
