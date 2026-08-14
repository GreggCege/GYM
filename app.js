// ============================================================
// app.js — Archivo principal unificado con Dual Storage (LocalStorage + Firestore)
// Contiene la lógica de: Comidas, Descanso y Entrenamientos.
// Cada sección se ejecuta solo si los elementos de su página
// existen en el DOM, así se puede cargar desde cualquier HTML.
// ============================================================

function getActiveUid() {
    return (window._authUser && window._authUser.uid) ||
        (window.auth && window.auth.currentUser && window.auth.currentUser.uid) ||
        null;
}

// ============================================================
// ==========  BASE DE DATOS DE ALIMENTOS (por 100g)  =========
// ============================================================
const FOOD_DATABASE = [
    // Proteínas
    { cat: 'Proteínas', name: 'Pechuga de pollo (cruda)', kcal: 120, pro: 22.5, car: 0, fat: 2.6, portions: [{ label: 'gramos', grams: 1 }, { label: 'filete (150 g)', grams: 150 }] },
    { cat: 'Proteínas', name: 'Pechuga de pollo (cocida)', kcal: 165, pro: 31.0, car: 0, fat: 3.6, portions: [{ label: 'gramos', grams: 1 }, { label: 'filete (150 g)', grams: 150 }] },
    { cat: 'Proteínas', name: 'Res magra 90/10 (cruda)', kcal: 176, pro: 20.0, car: 0, fat: 10.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'filete (150 g)', grams: 150 }] },
    { cat: 'Proteínas', name: 'Res magra 90/10 (cocida)', kcal: 217, pro: 26.0, car: 0, fat: 12.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'filete (150 g)', grams: 150 }] },
    { cat: 'Proteínas', name: 'Carne molida 85/15 (cruda)', kcal: 215, pro: 18.6, car: 0, fat: 15.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'porción (150 g)', grams: 150 }] },
    { cat: 'Proteínas', name: 'Carne molida 85/15 (cocida)', kcal: 250, pro: 26.0, car: 0, fat: 17.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'porción (150 g)', grams: 150 }] },
    { cat: 'Proteínas', name: 'Lomo de cerdo (crudo)', kcal: 143, pro: 21.0, car: 0, fat: 5.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'filete (150 g)', grams: 150 }] },
    { cat: 'Proteínas', name: 'Atún en agua (escurrido)', kcal: 116, pro: 26.0, car: 0, fat: 1.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'lata escurrida (130 g)', grams: 130 }] },
    { cat: 'Proteínas', name: 'Salmón (crudo)', kcal: 208, pro: 20.0, car: 0, fat: 13.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'filete (150 g)', grams: 150 }] },
    { cat: 'Proteínas', name: 'Tilapia (cruda)', kcal: 96, pro: 20.0, car: 0, fat: 1.7, portions: [{ label: 'gramos', grams: 1 }, { label: 'filete (120 g)', grams: 120 }] },
    { cat: 'Proteínas', name: 'Camarón (cocido)', kcal: 99, pro: 24.0, car: 0.2, fat: 0.3, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza (15 g)', grams: 15 }] },
    { cat: 'Proteínas', name: 'Jamón de pavo', kcal: 104, pro: 18.0, car: 3.0, fat: 2.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'rebanada (25 g)', grams: 25 }] },
    { cat: 'Proteínas', name: 'Chorizo (crudo)', kcal: 455, pro: 24.0, car: 2.0, fat: 38.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza (50 g)', grams: 50 }] },
    { cat: 'Proteínas', name: 'Huevo entero (crudo)', kcal: 143, pro: 12.6, car: 0.7, fat: 9.5, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza (50 g)', grams: 50 }] },
    { cat: 'Proteínas', name: 'Clara de huevo (cruda)', kcal: 52, pro: 11.0, car: 0.7, fat: 0.2, portions: [{ label: 'gramos', grams: 1 }, { label: 'clara/pieza (33 g)', grams: 33 }] },

    // Lácteos
    { cat: 'Lácteos', name: 'Leche descremada', kcal: 34, pro: 3.4, car: 5.0, fat: 0.2, portions: [{ label: 'gramos/ml', grams: 1 }, { label: 'taza (240 g)', grams: 240 }, { label: 'vaso (250 g)', grams: 250 }] },
    { cat: 'Lácteos', name: 'Leche entera', kcal: 61, pro: 3.2, car: 4.8, fat: 3.3, portions: [{ label: 'gramos/ml', grams: 1 }, { label: 'taza (240 g)', grams: 240 }, { label: 'vaso (250 g)', grams: 250 }] },
    { cat: 'Lácteos', name: 'Yogur griego natural', kcal: 59, pro: 10.3, car: 3.6, fat: 0.4, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (240 g)', grams: 240 }, { label: 'envase (150 g)', grams: 150 }] },
    { cat: 'Lácteos', name: 'Queso panela', kcal: 196, pro: 18.0, car: 3.0, fat: 13.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'rebanada (30 g)', grams: 30 }] },
    { cat: 'Lácteos', name: 'Queso Oaxaca', kcal: 356, pro: 25.0, car: 2.5, fat: 28.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'porción (30 g)', grams: 30 }] },

    // Carbohidratos
    { cat: 'Carbohidratos', name: 'Arroz blanco (cocido)', kcal: 130, pro: 2.7, car: 28.2, fat: 0.3, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (150 g)', grams: 150 }] },
    { cat: 'Carbohidratos', name: 'Arroz integral (cocido)', kcal: 111, pro: 2.6, car: 23.0, fat: 0.9, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (150 g)', grams: 150 }] },
    { cat: 'Carbohidratos', name: 'Avena (cruda)', kcal: 389, pro: 16.9, car: 66.3, fat: 6.9, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (90 g)', grams: 90 }, { label: 'cucharada (10 g)', grams: 10 }] },
    { cat: 'Carbohidratos', name: 'Pasta (cocida)', kcal: 131, pro: 5.0, car: 25.0, fat: 1.1, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (140 g)', grams: 140 }] },
    { cat: 'Carbohidratos', name: 'Papa (cocida)', kcal: 87, pro: 1.9, car: 20.1, fat: 0.1, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza mediana (150 g)', grams: 150 }] },
    { cat: 'Carbohidratos', name: 'Camote (cocido)', kcal: 90, pro: 2.0, car: 20.7, fat: 0.2, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza mediana (130 g)', grams: 130 }] },
    { cat: 'Carbohidratos', name: 'Tortilla de maíz', kcal: 218, pro: 5.7, car: 44.6, fat: 2.9, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza (24 g)', grams: 24 }] },
    { cat: 'Carbohidratos', name: 'Pan blanco', kcal: 265, pro: 9.0, car: 49.0, fat: 3.2, portions: [{ label: 'gramos', grams: 1 }, { label: 'rebanada (28 g)', grams: 28 }] },
    { cat: 'Carbohidratos', name: 'Pan integral', kcal: 247, pro: 13.0, car: 41.0, fat: 4.2, portions: [{ label: 'gramos', grams: 1 }, { label: 'rebanada (28 g)', grams: 28 }] },
    { cat: 'Carbohidratos', name: 'Pan Bimbo Cero', kcal: 240, pro: 12.0, car: 40.0, fat: 3.5, portions: [{ label: 'gramos', grams: 1 }, { label: 'rebanada (28 g)', grams: 28 }] },

    // Legumbres
    { cat: 'Legumbres', name: 'Frijol peruano (cocido)', kcal: 127, pro: 8.7, car: 22.8, fat: 0.5, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (170 g)', grams: 170 }] },
    { cat: 'Legumbres', name: 'Frijol bayo (cocido)', kcal: 127, pro: 8.7, car: 22.8, fat: 0.5, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (170 g)', grams: 170 }] },
    { cat: 'Legumbres', name: 'Frijol flor de mayo (cocido)', kcal: 127, pro: 8.7, car: 22.8, fat: 0.5, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (170 g)', grams: 170 }] },
    { cat: 'Legumbres', name: 'Lentejas (cocidas)', kcal: 116, pro: 9.0, car: 20.1, fat: 0.4, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (170 g)', grams: 170 }] },
    { cat: 'Legumbres', name: 'Garbanzos (cocidos)', kcal: 164, pro: 8.9, car: 27.4, fat: 2.6, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (170 g)', grams: 170 }] },

    // Frutas
    { cat: 'Frutas', name: 'Manzana', kcal: 52, pro: 0.3, car: 13.8, fat: 0.2, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza mediana (180 g)', grams: 180 }] },
    { cat: 'Frutas', name: 'Plátano', kcal: 89, pro: 1.1, car: 22.8, fat: 0.3, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza mediana (118 g)', grams: 118 }] },
    { cat: 'Frutas', name: 'Fresas', kcal: 32, pro: 0.7, car: 7.7, fat: 0.3, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (150 g)', grams: 150 }, { label: 'pieza (15 g)', grams: 15 }] },
    { cat: 'Frutas', name: 'Naranja', kcal: 47, pro: 0.9, car: 11.8, fat: 0.1, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza mediana (130 g)', grams: 130 }] },
    { cat: 'Frutas', name: 'Aguacate', kcal: 160, pro: 2.0, car: 8.5, fat: 14.7, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza mediana (170 g)', grams: 170 }, { label: 'mitad (85 g)', grams: 85 }] },

    // Verduras
    { cat: 'Verduras', name: 'Brócoli', kcal: 34, pro: 2.8, car: 6.6, fat: 0.4, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (100 g)', grams: 100 }] },
    { cat: 'Verduras', name: 'Zanahoria', kcal: 41, pro: 0.9, car: 9.6, fat: 0.2, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza (100 g)', grams: 100 }] },
    { cat: 'Verduras', name: 'Espinaca', kcal: 23, pro: 2.9, car: 3.6, fat: 0.4, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (60 g)', grams: 60 }] },
    { cat: 'Verduras', name: 'Jitomate', kcal: 18, pro: 0.9, car: 3.9, fat: 0.2, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza mediana (120 g)', grams: 120 }] },
    { cat: 'Verduras', name: 'Cebolla', kcal: 40, pro: 1.1, car: 9.3, fat: 0.1, portions: [{ label: 'gramos', grams: 1 }, { label: 'pieza mediana (110 g)', grams: 110 }] },
    { cat: 'Verduras', name: 'Lechuga', kcal: 15, pro: 1.4, car: 2.9, fat: 0.2, portions: [{ label: 'gramos', grams: 1 }, { label: 'taza (50 g)', grams: 50 }] },

    // Grasas
    { cat: 'Grasas', name: 'Almendras', kcal: 579, pro: 21.2, car: 21.6, fat: 49.9, portions: [{ label: 'gramos', grams: 1 }, { label: 'puñado (30 g)', grams: 30 }] },
    { cat: 'Grasas', name: 'Cacahuates', kcal: 567, pro: 25.8, car: 16.1, fat: 49.2, portions: [{ label: 'gramos', grams: 1 }, { label: 'puñado (30 g)', grams: 30 }] },
    { cat: 'Grasas', name: 'Nuez', kcal: 654, pro: 15.2, car: 13.7, fat: 65.2, portions: [{ label: 'gramos', grams: 1 }, { label: 'puñado (30 g)', grams: 30 }] },
    { cat: 'Grasas', name: 'Crema de cacahuate', kcal: 588, pro: 25.0, car: 20.0, fat: 50.0, portions: [{ label: 'gramos', grams: 1 }, { label: 'cucharada (16 g)', grams: 16 }] },
    { cat: 'Grasas', name: 'Aceite de oliva', kcal: 884, pro: 0.0, car: 0.0, fat: 100.0, portions: [{ label: 'gramos/ml', grams: 1 }, { label: 'cucharada (14 g)', grams: 14 }, { label: 'cucharadita (5 g)', grams: 5 }] },
    { cat: 'Grasas', name: 'Mantequilla', kcal: 717, pro: 0.9, car: 0.1, fat: 81.1, portions: [{ label: 'gramos', grams: 1 }, { label: 'cucharada (14 g)', grams: 14 }, { label: 'cucharadita (5 g)', grams: 5 }] }
];

// ============================================================
// ==================  SECCIÓN: COMIDAS  =======================
// ============================================================
(function initComidas() {
    const macroForm = document.getElementById('macroForm');
    if (!macroForm) return; // No estamos en la página de comidas

    const resultContainer = document.getElementById('resultContainer');
    const btnEditar = document.getElementById('btnEditar');

    let profileUnsubscribe = null;
    let weeklyUnsubscribe = null;

    const inputs = {
        peso: document.getElementById('peso'),
        estatura: document.getElementById('estatura'),
        edad: document.getElementById('edad'),
        genero: document.getElementById('genero'),
        actividad: document.getElementById('actividad'),
        objetivo: document.getElementById('objetivo')
    };

    const spans = {
        calorias: document.getElementById('caloriasTotal'),
        proteinas: document.getElementById('proteinasVal'),
        grasas: document.getElementById('grasasVal'),
        carbos: document.getElementById('carboVal')
    };

    const daysOfWeek = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

    // Construir la UI de las pestañas y tarjetas semanal inmediatamente
    function buildWeeklyUI() {
        const daysContainer = document.getElementById('days-container');
        const tabsContainer = document.getElementById('day-tabs');
        if (!daysContainer || daysContainer.dataset.initialized === 'true') return;
        daysContainer.dataset.initialized = 'true';

        const currentDayIndex = new Date().getDay();
        const initialDayIndex = currentDayIndex === 0 ? 6 : currentDayIndex - 1;

        if (tabsContainer) tabsContainer.innerHTML = '';
        daysContainer.innerHTML = '';

        const getT = (key, fallback) => (window.i18n ? window.i18n.t(key, fallback) : fallback);

        daysOfWeek.forEach((day, index) => {
            const dayId = day.toLowerCase().replace('é', 'e').replace('á', 'a');
            const dayNameTranslated = getT('day.' + dayId, day);

            // --- Generar Pestaña ---
            if (tabsContainer) {
                const tabBtn = document.createElement('button');
                tabBtn.type = 'button';
                tabBtn.className = 'day-tab-btn ' + (index === initialDayIndex ? 'active' : '');
                tabBtn.textContent = dayNameTranslated;
                tabBtn.setAttribute('data-target', dayId);
                tabBtn.setAttribute('data-i18n', 'day.' + dayId);
                tabsContainer.appendChild(tabBtn);

                tabBtn.addEventListener('click', () => {
                    document.querySelectorAll('.day-tab-btn').forEach(btn => btn.classList.remove('active'));
                    document.querySelectorAll('.day-tracker-card').forEach(card => card.classList.remove('active'));

                    tabBtn.classList.add('active');
                    const card = document.getElementById(`card-${dayId}`);
                    if (card) card.classList.add('active');
                });
            }

            // --- Generar Tarjeta ---
            const dayCard = document.createElement('div');
            dayCard.className = 'day-tracker-card ' + (index === initialDayIndex ? 'active' : '');
            dayCard.id = `card-${dayId}`;

            dayCard.innerHTML = `
                <div class="day-header">
                    <h3 data-i18n="day.${dayId}">${dayNameTranslated}</h3>
                    <button type="button" class="btn-add-meal" data-day="${dayId}" title="Añadir comida">+</button>
                </div>
                <div class="table-responsive-container">
                    <div class="meals-table-header">
                        <div class="col-alimento" data-i18n="meals.modal.custom_name">Alimento</div>
                        <div class="meal-header-macros">
                            <div data-i18n="meals.modal.quantity">Cantidad</div>
                            <div style="grid-column: span 2;" data-i18n="meals.modal.portion">Unidad</div>
                            <div>kcal</div>
                            <div data-i18n="meals.macro.protein">Proteína</div>
                            <div data-i18n="meals.macro.carb">Carbohidratos</div>
                            <div data-i18n="meals.macro.fat">Grasas</div>
                            <div data-i18n="workouts.btn.delete">Eliminar</div>
                        </div>
                    </div>
                    <div class="meals-list" id="meals-${dayId}"></div>
                </div>
                <div class="day-totals">
                    <h4 data-i18n="meals.tracker.total_day">Total del día:</h4>
                    <div class="macro-totals">
                        <div><span id="total-cal-${dayId}" class="val">0</span> <small>kcal</small></div>
                        <div><span id="total-pro-${dayId}" class="val">0</span> <small>Pro</small></div>
                        <div><span id="total-car-${dayId}" class="val">0</span> <small>Carb</small></div>
                        <div><span id="total-fat-${dayId}" class="val">0</span> <small>Gra</small></div>
                    </div>
                </div>
            `;
            daysContainer.appendChild(dayCard);
        });

        // Eventos para botones de añadir
        daysContainer.querySelectorAll('.btn-add-meal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const dayId = e.target.getAttribute('data-day');
                addMealRow(dayId);
            });
        });
    }

    buildWeeklyUI();

    window.addEventListener('languageChanged', () => {
        if (window.i18n) window.i18n.updatePage();
    });


    // --- CARGA DE PERFIL DE MACROS ---
    async function loadMacroProfile() {
        const uid = getActiveUid();
        const localKey = 'gym_macros_profile_' + (uid || 'guest');

        if (profileUnsubscribe) profileUnsubscribe();

        if (uid && window.db) {
            // Con usuario autenticado, Firestore es la fuente de verdad
            try {
                const doc = await db.collection('users').doc(uid).collection('macros').doc('profile').get();
                if (doc.exists) {
                    const cloudProfile = doc.data();
                    applyProfileData(cloudProfile);
                    localStorage.setItem(localKey, JSON.stringify(cloudProfile));
                } else {
                    // No hay datos en la nube — subir datos locales si existen
                    const savedLocal = localStorage.getItem(localKey);
                    if (savedLocal) {
                        try {
                            const profile = JSON.parse(savedLocal);
                            applyProfileData(profile);
                            db.collection('users').doc(uid).collection('macros').doc('profile').set(profile)
                                .catch(e => console.warn("Firestore profile upload error:", e));
                        } catch (e) { }
                    }
                }
            } catch (err) {
                console.warn("Firestore profile load error, usando localStorage:", err);
                const savedLocal = localStorage.getItem(localKey);
                if (savedLocal) {
                    try { applyProfileData(JSON.parse(savedLocal)); } catch (e) { }
                }
            }

            // Listener en tiempo real para detectar cambios desde otros dispositivos
            profileUnsubscribe = db.collection('users').doc(uid).collection('macros').doc('profile')
                .onSnapshot((doc) => {
                    if (doc.metadata && doc.metadata.hasPendingWrites) return;
                    if (doc.exists) {
                        const cloudProfile = doc.data();
                        applyProfileData(cloudProfile);
                        localStorage.setItem(localKey, JSON.stringify(cloudProfile));
                    }
                }, err => console.warn("Firestore profile listener error:", err));
        } else {
            // Sin autenticación — usar localStorage como fallback
            const savedLocal = localStorage.getItem(localKey);
            if (savedLocal) {
                try { applyProfileData(JSON.parse(savedLocal)); } catch (e) { }
            }
        }
    }

    function applyProfileData(profile) {
        if (!profile) return;
        inputs.peso.value = profile.peso || '';
        inputs.estatura.value = profile.estatura || '';
        inputs.edad.value = profile.edad || '';
        inputs.genero.value = profile.genero || 'hombre';
        inputs.actividad.value = profile.actividad || '1.2';
        inputs.objetivo.value = profile.objetivo || 'mantenimiento';

        if (profile.resultados) {
            renderResults(profile.resultados);
            macroForm.style.display = 'none';
        }
    }

    // --- CARGA DE SEGUIMIENTO SEMANAL ---
    async function loadWeeklyData() {
        buildWeeklyUI();
        const uid = getActiveUid();
        const localKey = 'gym_macros_weekly_' + (uid || 'guest');

        if (weeklyUnsubscribe) weeklyUnsubscribe();

        if (uid && window.db) {
            // Con usuario autenticado, Firestore es la fuente de verdad
            try {
                const doc = await db.collection('users').doc(uid).collection('macros').doc('weekly').get();
                if (doc.exists) {
                    const cloudData = doc.data();
                    renderWeeklyData(cloudData);
                    localStorage.setItem(localKey, JSON.stringify(cloudData));
                } else {
                    // No hay datos en la nube — subir datos locales si existen
                    const savedLocal = localStorage.getItem(localKey);
                    if (savedLocal) {
                        try {
                            const data = JSON.parse(savedLocal);
                            renderWeeklyData(data);
                            db.collection('users').doc(uid).collection('macros').doc('weekly').set(data)
                                .catch(e => console.warn("Firestore weekly upload error:", e));
                        } catch (e) { }
                    }
                }
            } catch (err) {
                console.warn("Firestore weekly load error, usando localStorage:", err);
                const savedLocal = localStorage.getItem(localKey);
                if (savedLocal) {
                    try { renderWeeklyData(JSON.parse(savedLocal)); } catch (e) { }
                }
            }

            // Listener en tiempo real para detectar cambios desde otros dispositivos
            weeklyUnsubscribe = db.collection('users').doc(uid).collection('macros').doc('weekly')
                .onSnapshot((doc) => {
                    // Si el cambio viene de una escritura local en este cliente, ignorar para no reiniciar el DOM/foco
                    if (doc.metadata && doc.metadata.hasPendingWrites) return;
                    if (doc.exists) {
                        const cloudData = doc.data();
                        renderWeeklyData(cloudData);
                        localStorage.setItem(localKey, JSON.stringify(cloudData));
                    }
                }, err => console.warn("Firestore weekly listener error:", err));
        } else {
            // Sin autenticación — usar localStorage como fallback
            const savedLocal = localStorage.getItem(localKey);
            if (savedLocal) {
                try { renderWeeklyData(JSON.parse(savedLocal)); } catch (e) { }
            }
        }
    }

    function renderWeeklyData(data) {
        if (!data) return;
        daysOfWeek.forEach(day => {
            const dayId = day.toLowerCase().replace('é', 'e').replace('á', 'a');
            const mealsList = document.getElementById(`meals-${dayId}`);
            if (mealsList) mealsList.innerHTML = '';

            if (data[dayId] && Array.isArray(data[dayId])) {
                data[dayId].forEach(meal => {
                    addMealRow(dayId, meal, false);
                });
                updateTotals(dayId);
            }
        });
    }

    let weeklySaveTimeout = null;
    function saveWeeklyData() {
        const uid = getActiveUid();
        const weeklyData = {};
        daysOfWeek.forEach(day => {
            const dayId = day.toLowerCase().replace('é', 'e').replace('á', 'a');
            const mealsList = document.getElementById(`meals-${dayId}`);
            if (!mealsList) return;

            const meals = [];
            mealsList.querySelectorAll('.meal-row').forEach(row => {
                const unitSelect = row.querySelector('.meal-unit');
                const selectedOpt = unitSelect?.options[unitSelect.selectedIndex];
                meals.push({
                    name: row.querySelector('.meal-name')?.value || '',
                    qty: row.querySelector('.meal-qty')?.value || '',
                    unitGrams: unitSelect?.value || '1',
                    unitLabel: selectedOpt?.text || 'gramos',
                    grams: row.dataset.calculatedGrams || row.querySelector('.meal-qty')?.value || '0',
                    cal: row.querySelector('.meal-cal')?.value || '',
                    pro: row.querySelector('.meal-pro')?.value || '',
                    car: row.querySelector('.meal-car')?.value || '',
                    fat: row.querySelector('.meal-fat')?.value || ''
                });
            });
            weeklyData[dayId] = meals;
        });

        // Guardar en localStorage de inmediato
        const localKey = 'gym_macros_weekly_' + (uid || 'guest');
        localStorage.setItem(localKey, JSON.stringify(weeklyData));
        localStorage.setItem('gym_macros_weekly_guest', JSON.stringify(weeklyData));

        // Guardar en Firestore con debounce para no saturar la BD ni interrumpir la escritura del usuario
        if (weeklySaveTimeout) clearTimeout(weeklySaveTimeout);
        weeklySaveTimeout = setTimeout(() => {
            if (uid && window.db) {
                db.collection('users').doc(uid).collection('macros').doc('weekly').set(weeklyData)
                    .catch(err => console.warn("Firestore weekly save error:", err));
            }
        }, 500);
    }

    function formatMacroVal(val) {
        if (!val || val === 0) return '0';
        const rounded = Math.round(val * 10) / 10;
        return Number.isInteger(rounded) ? rounded.toString() : rounded.toFixed(1);
    }

    function addMealRow(dayId, data = { name: '', cal: '', pro: '', car: '', fat: '', qty: '', unitGrams: '', grams: '' }, save = true) {
        buildWeeklyUI();
        const mealsList = document.getElementById(`meals-${dayId}`);
        if (!mealsList) return;

        const row = document.createElement('div');
        row.className = 'meal-row';

        row.innerHTML = `
            <div class="meal-selector-wrap">
                <input type="text" class="meal-name" placeholder="Buscar alimento o escribir..." value="${data.name || ''}" autocomplete="off">
                <div class="food-dropdown"></div>
            </div>
            <div class="meal-macros-inputs">
                <input type="number" class="meal-qty" placeholder="cant" value="${data.qty || (data.grams && !data.qty ? data.grams : '')}" min="0" step="0.1" title="Cantidad">
                <select class="meal-unit" title="Unidad de medida">
                    <option value="1">gramos</option>
                </select>
                <span class="meal-total-grams" title="Total en gramos">= ${data.grams || 0}g</span>
                <input type="number" class="meal-cal" placeholder="kcal" value="${data.cal || ''}" min="0" step="0.1">
                <input type="number" class="meal-pro" placeholder="pro" value="${data.pro || ''}" min="0" step="0.1">
                <input type="number" class="meal-car" placeholder="car" value="${data.car || ''}" min="0" step="0.1">
                <input type="number" class="meal-fat" placeholder="gra" value="${data.fat || ''}" min="0" step="0.1">
                <button type="button" class="btn-del-meal" title="Eliminar comida">×</button>
            </div>
        `;

        mealsList.appendChild(row);

        const nameInput = row.querySelector('.meal-name');
        const dropdown = row.querySelector('.food-dropdown');
        const qtyInput = row.querySelector('.meal-qty');
        const unitSelect = row.querySelector('.meal-unit');
        const gramsSpan = row.querySelector('.meal-total-grams');
        const calInput = row.querySelector('.meal-cal');
        const proInput = row.querySelector('.meal-pro');
        const carInput = row.querySelector('.meal-car');
        const fatInput = row.querySelector('.meal-fat');
        let selectedFood = null;

        function updateUnitSelect(food, targetUnitGrams = null) {
            unitSelect.innerHTML = '';
            if (food && food.portions && food.portions.length > 0) {
                food.portions.forEach(p => {
                    const opt = document.createElement('option');
                    opt.value = p.grams;
                    opt.textContent = p.label;
                    unitSelect.appendChild(opt);
                });
            } else {
                const opt = document.createElement('option');
                opt.value = 1;
                opt.textContent = 'gramos';
                unitSelect.appendChild(opt);
            }

            if (targetUnitGrams) {
                unitSelect.value = targetUnitGrams;
            } else if (food && food.portions && food.portions.length > 1) {
                unitSelect.selectedIndex = 1;
            }
        }

        // Si la comida cargada coincide con la base de datos
        if (data.name) {
            const match = FOOD_DATABASE.find(f => f.name === data.name);
            if (match) {
                selectedFood = match;
                updateUnitSelect(match, data.unitGrams);
            }
        }

        function renderDropdown(query) {
            dropdown.innerHTML = '';
            if (!query || query.length < 1) { dropdown.classList.remove('visible'); return; }

            const q = query.toLowerCase();
            const matches = FOOD_DATABASE.filter(f =>
                f.name.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q)
            ).slice(0, 12);

            if (matches.length === 0) { dropdown.classList.remove('visible'); return; }

            let currentCat = '';
            matches.forEach(food => {
                if (food.cat !== currentCat) {
                    currentCat = food.cat;
                    const catLabel = document.createElement('div');
                    catLabel.className = 'food-dropdown-cat';
                    catLabel.textContent = currentCat;
                    dropdown.appendChild(catLabel);
                }
                const opt = document.createElement('div');
                opt.className = 'food-dropdown-item';
                const portionText = (food.portions && food.portions.length > 1) ? ` (${food.portions[1].label})` : '';
                opt.innerHTML = `<span class="food-item-name">${food.name}${portionText}</span><span class="food-item-info">${food.kcal} kcal/100g · P${food.pro} · C${food.car} · G${food.fat}</span>`;
                opt.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                    selectedFood = food;
                    nameInput.value = food.name;
                    dropdown.classList.remove('visible');

                    updateUnitSelect(food);

                    const pGrams = parseFloat(unitSelect.value) || 1;
                    if (pGrams > 1) {
                        qtyInput.value = qtyInput.value || 1;
                    } else if (!qtyInput.value) {
                        qtyInput.value = 100;
                    }

                    recalcFromQty();
                });
                dropdown.appendChild(opt);
            });
            dropdown.classList.add('visible');
        }

        // formatMacroVal is now defined at initComidas scope level

        function recalcFromQty() {
            const qty = parseFloat(qtyInput.value) || 0;
            const portionGrams = parseFloat(unitSelect.value) || 1;
            const totalGrams = qty * portionGrams;

            row.dataset.calculatedGrams = totalGrams;
            gramsSpan.textContent = `= ${formatMacroVal(totalGrams)}g`;

            if (selectedFood) {
                const factor = totalGrams / 100;
                calInput.value = formatMacroVal(selectedFood.kcal * factor);
                proInput.value = formatMacroVal(selectedFood.pro * factor);
                carInput.value = formatMacroVal(selectedFood.car * factor);
                fatInput.value = formatMacroVal(selectedFood.fat * factor);
            }

            updateTotals(dayId);
            saveWeeklyData();
        }

        nameInput.addEventListener('input', () => {
            selectedFood = null;
            updateUnitSelect(null);
            renderDropdown(nameInput.value);
            updateTotals(dayId);
            saveWeeklyData();
        });

        nameInput.addEventListener('focus', () => {
            if (nameInput.value) renderDropdown(nameInput.value);
        });

        nameInput.addEventListener('blur', () => {
            setTimeout(() => dropdown.classList.remove('visible'), 150);
        });

        qtyInput.addEventListener('input', recalcFromQty);
        unitSelect.addEventListener('change', recalcFromQty);

        // Resize e inputs manuales
        const macroInputs = row.querySelectorAll('.meal-cal, .meal-pro, .meal-car, .meal-fat, .meal-qty');
        macroInputs.forEach(input => {
            const resize = () => {
                const len = Math.max(String(input.value).length, input.placeholder.length);
                input.style.width = (len + 1.5) + 'ch';
            };
            resize();

            if (!input.classList.contains('meal-qty')) {
                input.addEventListener('input', () => {
                    resize();
                    updateTotals(dayId);
                    saveWeeklyData();
                });
            } else {
                input.addEventListener('input', resize);
            }
        });

        row.querySelector('.btn-del-meal').addEventListener('click', () => {
            row.style.opacity = '0';
            setTimeout(() => {
                row.remove();
                updateTotals(dayId);
                saveWeeklyData();
            }, 200);
        });

        if (save) saveWeeklyData();
    }

    function updateTotals(dayId) {
        const mealsList = document.getElementById(`meals-${dayId}`);
        if (!mealsList) return;
        let totalCal = 0, totalPro = 0, totalCar = 0, totalFat = 0;

        mealsList.querySelectorAll('.meal-row').forEach(row => {
            totalCal += parseFloat(row.querySelector('.meal-cal').value) || 0;
            totalPro += parseFloat(row.querySelector('.meal-pro').value) || 0;
            totalCar += parseFloat(row.querySelector('.meal-car').value) || 0;
            totalFat += parseFloat(row.querySelector('.meal-fat').value) || 0;
        });

        const elCal = document.getElementById(`total-cal-${dayId}`);
        const elPro = document.getElementById(`total-pro-${dayId}`);
        const elCar = document.getElementById(`total-car-${dayId}`);
        const elFat = document.getElementById(`total-fat-${dayId}`);

        if (elCal) elCal.textContent = formatMacroVal(totalCal);
        if (elPro) elPro.textContent = formatMacroVal(totalPro);
        if (elCar) elCar.textContent = formatMacroVal(totalCar);
        if (elFat) elFat.textContent = formatMacroVal(totalFat);
    }

    if (btnEditar) {
        btnEditar.addEventListener('click', function () {
            macroForm.style.display = 'block';
            resultContainer.style.display = 'none';
            setTimeout(() => {
                macroForm.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        });
    }

    macroForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const currentProfile = {
            peso: parseFloat(inputs.peso.value),
            estatura: parseFloat(inputs.estatura.value),
            edad: parseInt(inputs.edad.value),
            genero: inputs.genero.value,
            actividad: parseFloat(inputs.actividad.value),
            objetivo: inputs.objetivo.value
        };

        let bmr = (10 * currentProfile.peso) + (6.25 * currentProfile.estatura) - (5 * currentProfile.edad);
        if (currentProfile.genero === 'hombre') {
            bmr += 5;
        } else {
            bmr -= 161;
        }

        let tdee = Math.round(bmr * currentProfile.actividad);

        if (currentProfile.objetivo === 'definicion') {
            tdee -= 500;
        } else if (currentProfile.objetivo === 'volumen') {
            tdee += 300;
        }

        const protMinGramos = Math.round(currentProfile.peso * 1.8);
        const protMaxGramos = Math.round(currentProfile.peso * 2.2);
        const protMinCalorias = protMinGramos * 4;
        const protMaxCalorias = protMaxGramos * 4;

        const grasasMinCalorias = Math.round(tdee * 0.20);
        const grasasMaxCalorias = Math.round(tdee * 0.30);
        const grasasMinGramos = Math.round(grasasMinCalorias / 9);
        const grasasMaxGramos = Math.round(grasasMaxCalorias / 9);

        const carbMinCalorias = Math.max(0, tdee - (protMaxCalorias + grasasMaxCalorias));
        const carbMaxCalorias = Math.max(0, tdee - (protMinCalorias + grasasMinCalorias));
        const carbMinGramos = Math.round(carbMinCalorias / 4);
        const carbMaxGramos = Math.round(carbMaxCalorias / 4);

        const resultados = {
            tdee: tdee,
            proteinas: `${protMinGramos}-${protMaxGramos}g`,
            grasas: `${grasasMinGramos}-${grasasMaxGramos}g`,
            carbos: `${carbMinGramos}-${carbMaxGramos}g`,
            pAvg: Math.round((protMinGramos + protMaxGramos) / 2),
            fAvg: Math.round((grasasMinGramos + grasasMaxGramos) / 2),
            cAvg: Math.round((carbMinGramos + carbMaxGramos) / 2)
        };

        currentProfile.resultados = resultados;

        const uid = getActiveUid();
        const localKey = 'gym_macros_profile_' + (uid || 'guest');
        localStorage.setItem(localKey, JSON.stringify(currentProfile));
        localStorage.setItem('gym_macros_profile_guest', JSON.stringify(currentProfile));

        if (uid && window.db) {
            db.collection('users').doc(uid).collection('macros').doc('profile').set(currentProfile)
                .catch(err => console.warn("Firestore profile save error:", err));
        }

        renderResults(resultados);
        macroForm.style.display = 'none';

        setTimeout(() => {
            resultContainer.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    });

    function renderResults(res) {
        spans.calorias.textContent = res.tdee;
        spans.proteinas.textContent = res.proteinas;
        spans.grasas.textContent = res.grasas;
        spans.carbos.textContent = res.carbos;
        resultContainer.style.display = 'block';
    }

    // Cargar datos cuando la autenticación esté lista (Firestore como fuente de verdad)
    // Con el setTimeout(0) en auth-guard.js, el evento siempre llega después del registro del listener
    if (window._authReady) {
        loadMacroProfile();
        loadWeeklyData();
    } else {
        window.addEventListener('authReady', () => {
            loadMacroProfile();
            loadWeeklyData();
        }, { once: true });
    }
})();


// ============================================================
// ==================  SECCIÓN: DESCANSO  ======================
// ============================================================
(function initDescanso() {
    const sleepForm = document.getElementById('sleepForm');
    if (!sleepForm) return; // No estamos en la página de descanso

    const sleepRecords = document.getElementById('sleepRecords');
    const sleepDateInput = document.getElementById('sleepDate');
    if (sleepDateInput && !sleepDateInput.value) {
        sleepDateInput.valueAsDate = new Date();
    }

    let records = [];
    let sleepUnsubscribe = null;

    async function loadRecords() {
        const uid = getActiveUid();
        const localKey = 'gym_sleep_records_' + (uid || 'guest');

        if (sleepUnsubscribe) sleepUnsubscribe();

        if (uid && window.db) {
            // Con usuario autenticado, Firestore es la fuente de verdad
            try {
                const doc = await db.collection('users').doc(uid).collection('sleep').doc('data').get();
                if (doc.exists && doc.data().records) {
                    records = doc.data().records;
                    renderRecords();
                    localStorage.setItem(localKey, JSON.stringify(records));
                } else {
                    // No hay datos en la nube — subir datos locales si existen
                    const savedLocal = localStorage.getItem(localKey);
                    if (savedLocal) {
                        try {
                            records = JSON.parse(savedLocal) || [];
                            renderRecords();
                            db.collection('users').doc(uid).collection('sleep').doc('data').set({ records })
                                .catch(e => console.warn("Firestore sleep upload error:", e));
                        } catch (e) { }
                    }
                }
            } catch (err) {
                console.warn("Firestore sleep load error, usando localStorage:", err);
                const savedLocal = localStorage.getItem(localKey);
                if (savedLocal) {
                    try {
                        records = JSON.parse(savedLocal) || [];
                        renderRecords();
                    } catch (e) { }
                }
            }

            // Listener en tiempo real para detectar cambios desde otros dispositivos
            sleepUnsubscribe = db.collection('users').doc(uid).collection('sleep').doc('data')
                .onSnapshot((doc) => {
                    if (doc.metadata && doc.metadata.hasPendingWrites) return;
                    if (doc.exists && doc.data().records) {
                        records = doc.data().records;
                        renderRecords();
                        localStorage.setItem(localKey, JSON.stringify(records));
                    }
                }, err => console.warn("Firestore sleep listener error:", err));
        } else {
            // Sin autenticación — usar localStorage como fallback
            const savedLocal = localStorage.getItem(localKey);
            if (savedLocal) {
                try {
                    records = JSON.parse(savedLocal) || [];
                    renderRecords();
                } catch (e) { }
            }
        }
    }

    function saveRecords() {
        const uid = getActiveUid();
        const localKey = 'gym_sleep_records_' + (uid || 'guest');
        localStorage.setItem(localKey, JSON.stringify(records));
        localStorage.setItem('gym_sleep_records_guest', JSON.stringify(records));

        if (uid && window.db) {
            db.collection('users').doc(uid).collection('sleep').doc('data').set({ records })
                .catch(err => console.warn("Firestore sleep save error:", err));
        }
    }

    function calculateSleepHours(sleepTime, wakeTime) {
        const [sleepHours, sleepMinutes] = sleepTime.split(':').map(Number);
        const [wakeHours, wakeMinutes] = wakeTime.split(':').map(Number);

        let sleepDate = new Date();
        sleepDate.setHours(sleepHours, sleepMinutes, 0);

        let wakeDate = new Date();
        wakeDate.setHours(wakeHours, wakeMinutes, 0);

        if (wakeDate < sleepDate) {
            wakeDate.setDate(wakeDate.getDate() + 1);
        }

        const diffMs = wakeDate - sleepDate;
        const totalHours = diffMs / (1000 * 60 * 60);

        return totalHours.toFixed(1);
    }

    function renderRecords() {
        if (!sleepRecords) return;
        sleepRecords.innerHTML = '';

        const getT = (key, fallback) => (window.i18n ? window.i18n.t(key, fallback) : fallback);
        const currentLang = window.i18n ? window.i18n.getLang() : 'es';

        if (records.length === 0) {
            const noRecordsText = getT('rest.no_records', 'Aún no tienes registros de sueño. ¡Empieza hoy!');
            sleepRecords.innerHTML = `<p style="color: var(--text-muted); text-align: center;">${noRecordsText}</p>`;
            return;
        }

        const sortedRecords = [...records].sort((a, b) => new Date(b.date) - new Date(a.date));
        const locale = currentLang === 'en' ? 'en-US' : 'es-ES';
        const sleptLabel = currentLang === 'en' ? 'Slept:' : 'Se durmió:';
        const wokeLabel = currentLang === 'en' ? 'Woke up:' : 'Se despertó:';
        const deleteLabel = getT('workouts.btn.delete', 'Eliminar');

        sortedRecords.forEach((record) => {
            const item = document.createElement('div');
            item.className = 'log-item';

            const recordDate = new Date(record.date);
            recordDate.setMinutes(recordDate.getMinutes() + recordDate.getTimezoneOffset());
            const dateString = recordDate.toLocaleDateString(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

            item.innerHTML = `
                <div style="flex: 1;">
                    <div style="font-size: 0.9rem; color: var(--text-muted); text-transform: capitalize; margin-bottom: 5px;">${dateString}</div>
                    <div style="font-size: 1rem;">${sleptLabel} <b>${record.sleepTime}</b> - ${wokeLabel} <b>${record.wakeTime}</b></div>
                </div>
                <div style="text-align: right; margin-left: 1rem;">
                    <strong>${record.hours}h</strong>
                    <br>
                    <button type="button" class="delete-btn" style="margin-top: 8px;">${deleteLabel}</button>
                </div>
            `;

            item.querySelector('.delete-btn').addEventListener('click', () => {
                deleteRecord(record.date);
            });

            sleepRecords.appendChild(item);
        });
    }

    window.addEventListener('languageChanged', () => {
        renderRecords();
    });

    function deleteRecord(dateToMatch) {
        records = records.filter(record => record.date !== dateToMatch);
        saveRecords();
        renderRecords();
    }

    sleepForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const date = document.getElementById('sleepDate').value;
        const sleepTime = document.getElementById('sleepTime').value;
        const wakeTime = document.getElementById('wakeTime').value;

        const existingIndex = records.findIndex(r => r.date === date);
        if (existingIndex !== -1) {
            const alertMsg = (window.i18n && window.i18n.getLang() === 'en')
                ? "You already have a log for this date. Delete it if you wish to replace it."
                : "Ya tienes un registro en esta fecha. Bórralo si deseas reemplazarlo.";
            alert(alertMsg);
            return;
        }

        const hours = calculateSleepHours(sleepTime, wakeTime);
        records.push({ date, sleepTime, wakeTime, hours });

        saveRecords();
        renderRecords();
    });

    // Cargar datos cuando la autenticación esté lista (Firestore como fuente de verdad)
    if (window._authReady) {
        loadRecords();
    } else {
        window.addEventListener('authReady', () => {
            loadRecords();
        }, { once: true });
    }
})();



// ============================================================
// ======== BASE DE DATOS DE EJERCICIOS (ENTRENAMIENTOS) =======
// ============================================================
const EXERCISE_DATABASE = [
    // Pecho
    { cat: 'Pecho', name: 'Press Banca con Barra', info: 'Empuje · Pecho mayor' },
    { cat: 'Pecho', name: 'Press Inclinado con Mancuernas', info: 'Empuje · Pecho superior' },
    { cat: 'Pecho', name: 'Press Declinado', info: 'Empuje · Pecho inferior' },
    { cat: 'Pecho', name: 'Aperturas con Mancuernas', info: 'Aislamiento · Pecho' },
    { cat: 'Pecho', name: 'Cruce de Poleas (Crossover)', info: 'Aislamiento · Pecho' },
    { cat: 'Pecho', name: 'Fondos en Paralelas (Dips)', info: 'Empuje · Pecho / Tríceps' },
    { cat: 'Pecho', name: 'Flexiones (Push-ups)', info: 'Peso corporal · Pecho' },

    // Espalda
    { cat: 'Espalda', name: 'Dominadas (Pull-ups)', info: 'Tracción · Dorsal ancho' },
    { cat: 'Espalda', name: 'Jalón al Pecho en Polea', info: 'Tracción · Dorsal ancho' },
    { cat: 'Espalda', name: 'Remo con Barra', info: 'Tracción · Espalda media' },
    { cat: 'Espalda', name: 'Remo con Mancuerna a una Mano', info: 'Tracción · Dorsal' },
    { cat: 'Espalda', name: 'Remo Gironda (Polea Baja)', info: 'Tracción · Espalda media' },
    { cat: 'Espalda', name: 'Peso Muerto Convencional', info: 'Multiarticular · Cadena posterior' },
    { cat: 'Espalda', name: 'Pullover en Polea Alta', info: 'Aislamiento · Dorsal' },

    // Piernas
    { cat: 'Piernas', name: 'Sentadilla Libre con Barra', info: 'Empuje · Cuádriceps / Glúteo' },
    { cat: 'Piernas', name: 'Prensa de Piernas (Leg Press)', info: 'Empuje · Cuádriceps' },
    { cat: 'Piernas', name: 'Extensión de Cuádriceps', info: 'Aislamiento · Cuádriceps' },
    { cat: 'Piernas', name: 'Peso Muerto Rumano', info: 'Tracción · Isquiotibiales / Glúteo' },
    { cat: 'Piernas', name: 'Curl Femoral Tumbado', info: 'Aislamiento · Isquiotibiales' },
    { cat: 'Piernas', name: 'Curl Femoral Sentado', info: 'Aislamiento · Isquiotibiales' },
    { cat: 'Piernas', name: 'Zancadas con Mancuernas (Lunges)', info: 'Unilateral · Cuádriceps / Glúteo' },
    { cat: 'Piernas', name: 'Hip Thrust con Barra', info: 'Empuje · Glúteo mayor' },
    { cat: 'Piernas', name: 'Elevación de Talones (Gemelos)', info: 'Aislamiento · Pantorrillas' },

    // Hombros
    { cat: 'Hombros', name: 'Press Militar con Barra', info: 'Empuje · Deltoides anterior' },
    { cat: 'Hombros', name: 'Press de Hombros con Mancuernas', info: 'Empuje · Deltoides anterior/medio' },
    { cat: 'Hombros', name: 'Elevaciones Laterales con Mancuernas', info: 'Aislamiento · Deltoides lateral' },
    { cat: 'Hombros', name: 'Elevaciones Laterales en Polea', info: 'Aislamiento · Deltoides lateral' },
    { cat: 'Hombros', name: 'Pájaros con Mancuernas', info: 'Aislamiento · Deltoides posterior' },
    { cat: 'Hombros', name: 'Face Pull en Polea', info: 'Tracción · Deltoides posterior' },

    // Bíceps
    { cat: 'Bíceps', name: 'Curl de Bíceps con Barra Z', info: 'Aislamiento · Bíceps' },
    { cat: 'Bíceps', name: 'Curl de Bíceps con Mancuernas', info: 'Aislamiento · Bíceps' },
    { cat: 'Bíceps', name: 'Curl Martillo (Hammer Curl)', info: 'Aislamiento · Braquial' },
    { cat: 'Bíceps', name: 'Curl Predicador (Scott)', info: 'Aislamiento · Bíceps' },

    // Tríceps
    { cat: 'Tríceps', name: 'Extensiones de Tríceps en Polea con Cuerda', info: 'Aislamiento · Tríceps' },
    { cat: 'Tríceps', name: 'Press Francés con Barra Z', info: 'Aislamiento · Tríceps' },
    { cat: 'Tríceps', name: 'Extensión Copita sobre la Cabeza', info: 'Aislamiento · Tríceps' },
    { cat: 'Tríceps', name: 'Fondos entre Bancos', info: 'Peso corporal · Tríceps' },

    // Abdomen / Core
    { cat: 'Abdomen', name: 'Crunch Abdominal en Polea', info: 'Flexión · Recto abdominal' },
    { cat: 'Abdomen', name: 'Elevación de Piernas Colgado', info: 'Flexión · Abdomen inferior' },
    { cat: 'Abdomen', name: 'Plancha Abdominal (Plank)', info: 'Isométrico · Core' },
    { cat: 'Abdomen', name: 'Rueda Abdominal (Ab Wheel)', info: 'Anti-extensión · Core' }
];

// ============================================================
// ===============  SECCIÓN: ENTRENAMIENTOS  ===================
// ============================================================
(function initEntrenamientos() {
    const exerciseList = document.getElementById('exercise-list');
    if (!exerciseList) return; // No estamos en la página de entrenamientos

    const days = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
    let routinesUnsubscribe = null;

    // --- LÓGICA DEL SELECTOR DE EJERCICIOS (DESPLEGABLE CON BUSCADOR) ---
    const btnToggleAdd = document.getElementById('btn-toggle-add-exercise');
    const selectorWrap = document.getElementById('exercise-selector-wrap');
    const searchInput = document.getElementById('exercise-search-input');
    const dropdown = document.getElementById('exercise-dropdown');
    const daySelect = document.getElementById('add-exercise-day-select');

    if (btnToggleAdd && selectorWrap && searchInput && dropdown && daySelect) {
        btnToggleAdd.addEventListener('click', () => {
            const isHidden = selectorWrap.style.display === 'none' || !selectorWrap.style.display;
            if (isHidden) {
                selectorWrap.style.display = 'block';
                searchInput.focus();
                renderExerciseDropdown(searchInput.value);
            } else {
                selectorWrap.style.display = 'none';
                dropdown.classList.remove('visible');
            }
        });

        searchInput.addEventListener('input', (e) => {
            renderExerciseDropdown(e.target.value);
        });

        searchInput.addEventListener('focus', () => {
            renderExerciseDropdown(searchInput.value);
        });

        document.addEventListener('click', (e) => {
            if (!selectorWrap.contains(e.target) && e.target !== btnToggleAdd) {
                dropdown.classList.remove('visible');
            }
        });

        function renderExerciseDropdown(query) {
            dropdown.innerHTML = '';
            const q = (query || '').trim().toLowerCase();

            const matches = EXERCISE_DATABASE.filter(ex =>
                !q || ex.name.toLowerCase().includes(q) || ex.cat.toLowerCase().includes(q) || (ex.info && ex.info.toLowerCase().includes(q))
            );

            if (matches.length === 0) {
                dropdown.classList.remove('visible');
                return;
            }

            const catMap = {
                'Pecho': { es: 'Pecho', en: 'Chest' },
                'Espalda': { es: 'Espalda', en: 'Back' },
                'Piernas': { es: 'Piernas', en: 'Legs' },
                'Hombros': { es: 'Hombros', en: 'Shoulders' },
                'Bíceps': { es: 'Bíceps', en: 'Biceps' },
                'Tríceps': { es: 'Tríceps', en: 'Triceps' },
                'Abdomen': { es: 'Abdomen', en: 'Abs / Core' }
            };

            let currentCat = '';
            matches.forEach(exercise => {
                if (exercise.cat !== currentCat) {
                    currentCat = exercise.cat;
                    const catLabel = document.createElement('div');
                    catLabel.className = 'exercise-dropdown-cat';
                    const currentLang = window.i18n ? window.i18n.getLang() : 'es';
                    catLabel.textContent = (catMap[currentCat] && catMap[currentCat][currentLang]) || currentCat;
                    dropdown.appendChild(catLabel);
                }

                const opt = document.createElement('div');
                opt.className = 'exercise-dropdown-item';
                opt.innerHTML = `<span class="exercise-item-name">${exercise.name}</span><span class="exercise-item-info">${exercise.info || ''}</span>`;
                opt.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                    const selectedDay = daySelect.value;
                    // Agregar el ejercicio al día seleccionado (sin guardar rutina en BD por ahora)
                    addExerciseToRoutine(`${exercise.name} (${exercise.cat})`, selectedDay, false);
                    searchInput.value = '';
                    dropdown.classList.remove('visible');
                });
                dropdown.appendChild(opt);
            });
            dropdown.classList.add('visible');
        }
    }

    async function loadRoutine() {
        const uid = getActiveUid();
        const localKey = 'gym_routines_' + (uid || 'guest');

        if (routinesUnsubscribe) routinesUnsubscribe();

        if (uid && window.db) {
            // Con usuario autenticado, Firestore es la fuente de verdad
            try {
                const doc = await db.collection('users').doc(uid).collection('routines').doc('data').get();
                if (doc.exists) {
                    const cloudRoutine = doc.data();
                    renderRoutine(cloudRoutine);
                    localStorage.setItem(localKey, JSON.stringify(cloudRoutine));
                } else {
                    // No hay datos en la nube — subir datos locales si existen
                    const savedLocal = localStorage.getItem(localKey);
                    if (savedLocal) {
                        try {
                            const routineData = JSON.parse(savedLocal);
                            renderRoutine(routineData);
                            db.collection('users').doc(uid).collection('routines').doc('data').set(routineData)
                                .catch(e => console.warn("Firestore routine upload error:", e));
                        } catch (e) { }
                    }
                }
            } catch (err) {
                console.warn("Firestore routine load error, usando localStorage:", err);
                const savedLocal = localStorage.getItem(localKey);
                if (savedLocal) {
                    try { renderRoutine(JSON.parse(savedLocal)); } catch (e) { }
                }
            }

            // Listener en tiempo real para detectar cambios desde otros dispositivos
            routinesUnsubscribe = db.collection('users').doc(uid).collection('routines').doc('data')
                .onSnapshot((doc) => {
                    if (doc.metadata && doc.metadata.hasPendingWrites) return;
                    if (doc.exists) {
                        const cloudRoutine = doc.data();
                        renderRoutine(cloudRoutine);
                        localStorage.setItem(localKey, JSON.stringify(cloudRoutine));
                    }
                }, err => console.warn("Firestore routine listener error:", err));
        } else {
            // Sin autenticación — usar localStorage como fallback
            const savedLocal = localStorage.getItem(localKey);
            if (savedLocal) {
                try { renderRoutine(JSON.parse(savedLocal)); } catch (e) { }
            }
        }
    }

    function renderRoutine(routineData) {
        if (!routineData) return;
        days.forEach(day => {
            const listElement = document.getElementById(`list-${day}`);
            if (listElement) listElement.innerHTML = '';
            if (routineData[day] && Array.isArray(routineData[day])) {
                routineData[day].forEach(exerciseName => {
                    addExerciseToRoutine(exerciseName, day, false);
                });
            }
        });
    }

    function saveRoutine() {
        const uid = getActiveUid();
        const routineData = {};
        days.forEach(day => {
            const listElement = document.getElementById(`list-${day}`);
            if (listElement) {
                const items = listElement.querySelectorAll('.routine-item span');
                routineData[day] = Array.from(items).map(span => span.textContent);
            }
        });

        const localKey = 'gym_routines_' + (uid || 'guest');
        localStorage.setItem(localKey, JSON.stringify(routineData));
        localStorage.setItem('gym_routines_guest', JSON.stringify(routineData));

        if (uid && window.db) {
            db.collection('users').doc(uid).collection('routines').doc('data').set(routineData)
                .catch(err => console.warn("Firestore routine save error:", err));
        }
    }

    // Inicializar SortableJS
    if (typeof Sortable !== 'undefined') {
        days.forEach(day => {
            const listElement = document.getElementById(`list-${day}`);
            if (listElement) {
                new Sortable(listElement, {
                    group: 'shared',
                    animation: 150,
                    ghostClass: 'sortable-ghost',
                    onSort: () => {
                        saveRoutine();
                    }
                });
            }
        });
    }

    // Lógica para añadir ejercicios usando botones
    const addButtons = document.querySelectorAll('.btn-add');
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const exerciseName = e.target.getAttribute('data-name');
            const selectElement = e.target.parentElement.querySelector('.day-select');
            const selectedDay = selectElement.value;

            addExerciseToRoutine(exerciseName, selectedDay, true);
        });
    });

    function addExerciseToRoutine(name, day, save = true) {
        const listElement = document.getElementById(`list-${day}`);
        if (!listElement) return;

        const item = document.createElement('div');
        item.className = 'routine-item';

        const textSpan = document.createElement('span');
        textSpan.textContent = name;

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn-delete';
        deleteBtn.innerHTML = '×';
        deleteBtn.title = 'Eliminar';
        deleteBtn.onclick = () => {
            item.remove();
            saveRoutine();
        };

        item.appendChild(textSpan);
        item.appendChild(deleteBtn);

        listElement.appendChild(item);

        if (save) {
            saveRoutine();
        }
    }

    // Cargar datos cuando la autenticación esté lista (Firestore como fuente de verdad)
    if (window._authReady) {
        loadRoutine();
    } else {
        window.addEventListener('authReady', () => {
            loadRoutine();
        }, { once: true });
    }
})();
