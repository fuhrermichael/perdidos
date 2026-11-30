// Plantilla opcional para conectar Firebase (Auth + Firestore + Storage)
// cuando quieras sincronizar fichas y aprobaciones de administrador entre varios celulares.
// 1. Crea un proyecto gratuito en https://console.firebase.google.com/
// 2. Activa Authentication (Correo/Contraseña para administradores), Firestore y Storage.
// 3. Copia tus credenciales aquí y renombra este archivo a firebase-config.js.

export const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:xxxxxxxxxxxxxx"
};
