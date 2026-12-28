// El navegador ve un solo origen: así la cookie de sesión funciona sin configurar CORS.
export default {
  '/api': {
    target: process.env.API_PROXY ?? 'http://localhost:3000',
    pathRewrite: { '^/api': '' },
  },
};
