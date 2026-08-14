// Variable global para que cualquier script pueda verificar si auth ya se resolvió
window._authUser = null;
window._authReady = false; // Flag para detectar si authReady ya ocurrió (evita race condition)

auth.onAuthStateChanged((user) => {
    const isLoginPage = window.location.pathname.includes('login');

    // Si la página NO es el login y el usuario NO está logueado, expulsarlo al login
    if (!user && !isLoginPage) {
        window.location.href = 'login.html';
    }
    // Si la página ES el login y el usuario SÍ está logueado, mandarlo al inicio
    else if (user && isLoginPage) {
        window.location.href = 'index.html';
    }

    // Opcional: Mostrar nombre o correo del logueado en la UI (si existe el elemento)
    if (user) {
        const userInfoElement = document.getElementById('user-info');

        const renderUserInfo = () => {
            if (!userInfoElement) return;
            let nombreMostrado = user.displayName;

            // Si es una cuenta vieja que no tiene nombre, le preguntamos para actualizarla
            if (!nombreMostrado) {
                const promptMsg = (window.i18n && window.i18n.t('auth.prompt_name')) || "No tienes un nombre de usuario configurado. ¿Cómo te llamas?";
                nombreMostrado = prompt(promptMsg) || user.email.split('@')[0];
                user.updateProfile({ displayName: nombreMostrado }).then(() => {
                    window.location.reload();
                });
            }

            const helloText = (window.i18n && window.i18n.t('auth.hello')) || 'Hola,';
            const logoutText = (window.i18n && window.i18n.t('auth.logout')) || 'Cerrar sesión';

            userInfoElement.innerHTML = `
                <div style="text-align: center; margin-bottom: 20px; font-size: 0.9rem; color: var(--text-muted);">
                    ${helloText} <b>${nombreMostrado}</b> 
                    <a href="#" id="btnLogout" style="color: #ef4444; margin-left: 10px; text-decoration: none;">${logoutText}</a>
                </div>
            `;

            const btnLogout = document.getElementById('btnLogout');
            if (btnLogout) {
                btnLogout.addEventListener('click', (e) => {
                    e.preventDefault();
                    auth.signOut().then(() => {
                        window.location.href = 'login.html';
                    });
                });
            }
        };

        renderUserInfo();
        window.addEventListener('languageChanged', renderUserInfo);

        // Guardar globalmente ANTES de disparar el evento
        window._authUser = { uid: user.uid };
        window._authReady = true; // Marcar que auth ya se resolvió (para scripts que se inicializaron tarde)

        // Disparar el evento con setTimeout(0) para garantizar que todos los scripts
        // de la página hayan registrado sus listeners antes de que el evento se dispare.
        // Esto evita condiciones de carrera (race conditions), especialmente en móvil.
        setTimeout(() => {
            const event = new CustomEvent('authReady', { detail: { uid: user.uid } });
            window.dispatchEvent(event);
        }, 0);
    }
});

