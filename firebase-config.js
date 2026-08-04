// Firebase Credentials — Proyecto: cege-gym
const firebaseConfig = {
    apiKey: "AIzaSyB03U_05BT-RHKOpaZ28DEn8m-9sSlbhMM",
    authDomain: "cege-gym.firebaseapp.com",
    projectId: "cege-gym",
    storageBucket: "cege-gym.firebasestorage.app",
    messagingSenderId: "634485096385",
    appId: "1:634485096385:web:a0bf71303451ffb792f940",
    measurementId: "G-1276P7W7MF"
};

// Inicializar Firebase (Solo si no se ha inicializado ya)
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const db = firebase.firestore();

// Habilitar persistencia offline en Firestore
db.enablePersistence({ synchronizeTabs: true }).catch((err) => {
    if (err.code === 'failed-precondition') {
        console.warn("Múltiples pestañas abiertas, persistencia habilitada en la pestaña principal.");
    } else if (err.code === 'unimplemented') {
        console.warn("El navegador no soporta persistencia offline de Firestore.");
    }
});

// Almacenar globalmente para usar en otros scripts sin importación obligatoria
window.auth = auth;
window.db = db;

console.log("Firebase listo 🔥");