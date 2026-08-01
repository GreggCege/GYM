// Firebase Credentials (from your setup)
const firebaseConfig = {
    apiKey: "AIzaSyBrBEHenCIL35YjuI-RUEqLjpDkSafrnIc",
    authDomain: "cg-gym.firebaseapp.com",
    projectId: "cg-gym",
    storageBucket: "cg-gym.firebasestorage.app",
    messagingSenderId: "272466969199",
    appId: "1:272466969199:web:2b9ab775572c05fe22039a"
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