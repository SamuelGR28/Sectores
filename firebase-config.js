// Configuración de Firebase (consola de Firebase > Configuración del proyecto > Tus apps > App web > SDK "Config").
// Mientras sea null, la página funciona sin nube: datos de datos.js y botón "Publicar cambios".
// Estos valores no son secretos: la seguridad la dan las reglas de firestore.rules.
window.FIREBASE_CONFIG = null;
/* Ejemplo:
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "mi-proyecto.firebaseapp.com",
  projectId: "mi-proyecto",
  storageBucket: "mi-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
*/
