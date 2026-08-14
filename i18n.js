/**
 * i18n.js — Módulo de Internacionalización (Español / Inglés)
 * Administra el estado del idioma, el diccionario de traducción y actualiza el DOM automáticamente.
 */

(function () {
    const STORAGE_KEY = 'gym_lang';

    // Diccionario de traducciones
    const translations = {
        es: {
            // General & Navegación
            'app.title': 'Mi Progreso en el Gym',
            'nav.comidas': '🥗 Comidas',
            'nav.entrenamientos': '💪 Entrenamientos',
            'nav.descanso': '🛌 Descanso',
            'nav.back_menu': '🔙 Volver al Menú Principal',
            'auth.hello': 'Hola,',
            'auth.logout': 'Cerrar sesión',
            'auth.prompt_name': 'No tienes un nombre de usuario configurado. ¿Cómo te llamas?',

            // Página Inicio (index.html)
            'home.meals.title': 'Comidas',
            'home.meals.desc': 'Registra tu ingesta y sigue un plan de nutrición óptimo para potenciar tu recuperación y crecimiento.',
            'home.workouts.title': 'Entrenamientos',
            'home.workouts.desc': 'Monitorea tus rutinas, registra tus pesos máximos diarios y supera tus propios límites.',
            'home.rest.title': 'Descanso',
            'home.rest.desc': 'Controla tus horas de sueño y la recuperación muscular para prevenir lesiones a largo plazo.',

            // Página Comidas (comidas.html & app.js)
            'meals.title': '🥗 Comidas',
            'meals.calc.title': 'Calculadora de Calorías y Macros',
            'meals.calc.desc': 'Ingresa tus datos para descubrir tu requerimiento calórico diario de mantenimiento.',
            'meals.label.weight': 'Peso (kg):',
            'meals.label.height': 'Estatura (cm):',
            'meals.label.age': 'Edad (años):',
            'meals.label.gender': 'Género:',
            'meals.gender.male': 'Hombre',
            'meals.gender.female': 'Mujer',
            'meals.label.activity': 'Nivel de Actividad:',
            'meals.activity.sedentary': 'Sedentario (Poco o nulo ejercicio)',
            'meals.activity.light': 'Ligero (Ejercicio 1-3 días x semana)',
            'meals.activity.moderate': 'Moderado (Ejercicio 3-5 días x semana)',
            'meals.activity.heavy': 'Fuerte (Ejercicio 6-7 días x semana)',
            'meals.label.goal': 'Objetivo Físico:',
            'meals.goal.maintenance': 'Mantenimiento (Mantener peso)',
            'meals.goal.cutting': 'Definición (-500 kcal)',
            'meals.goal.bulking': 'Volumen (+300 kcal)',
            'meals.btn.calc': 'Calcular Macros',
            'meals.results.title': 'Tus Resultados Diarios',
            'meals.results.dist': 'Distribución recomendada de macronutrientes:',
            'meals.macro.protein': 'Proteínas',
            'meals.macro.fat': 'Grasas',
            'meals.macro.carb': 'Carbohidratos',
            'meals.btn.edit': '✏️ Editar Mis Datos',
            'meals.tracker.title': 'Seguimiento Alimenticio Semanal',
            'meals.tracker.desc': 'Selecciona un día, anota lo que comes y registra tus macros. Calcularemos el total por ti.',
            'meals.tracker.target_title': '🎯 Requerimiento Calórico Objetivo',
            'meals.tracker.total_day': 'Total Consumido del Día',
            'meals.tracker.add_food': '➕ Agregar Alimento',
            'meals.tracker.quick_add': '⚡ Alimento Personalizado / Rápido',
            'meals.tracker.no_foods': 'No has registrado alimentos para este día.',
            'meals.modal.title': 'Base de Datos de Alimentos',
            'meals.modal.search': 'Buscar alimento por nombre o categoría...',
            'meals.modal.all_cat': 'Todas las categorías',
            'meals.modal.portion': 'Porción:',
            'meals.modal.quantity': 'Cantidad:',
            'meals.modal.add_btn': 'Agregar a la comida',
            'meals.modal.close': 'Cerrar',
            'meals.modal.custom_title': 'Agregar Alimento Personalizado',
            'meals.modal.custom_name': 'Nombre del alimento / platillo',
            'meals.modal.custom_cal': 'Calorías (kcal)',
            'meals.modal.custom_pro': 'Proteínas (g)',
            'meals.modal.custom_carb': 'Carbohidratos (g)',
            'meals.modal.custom_fat': 'Grasas (g)',
            'meals.modal.custom_save': 'Guardar Alimento',

            // Página Entrenamientos (entrenamientos.html & app.js)
            'workouts.title': '💪 Entrenamientos',
            'workouts.sec.exercises': 'Ejercicios',
            'workouts.sec.exercises_desc': 'Selecciona el día y agrega ejercicios a tu rutina.',
            'workouts.label.day': 'Día:',
            'workouts.btn.add_exercise': '➕ Agregar ejercicio',
            'workouts.search_placeholder': 'Buscar ejercicio en la base de datos...',
            'workouts.sec.routine': 'Mi Rutina',
            'workouts.sec.routine_desc': 'Puedes arrastrar para acomodarlos o eliminarlos.',
            'workouts.sunday_rest': 'Recomendación: Día de descanso activo o total. 🛌',
            'workouts.btn.log_max': '🏋️ Registrar Peso Máximo',
            'workouts.btn.history': '📊 Historial',
            'workouts.btn.delete': '🗑️ Eliminar',
            'workouts.no_exercises_day': 'No hay ejercicios agregados para este día.',
            'workouts.max_prompt': 'Ingresa tu peso máximo alcanzado (kg) para',
            'workouts.history_title': 'Historial de Pesos Máximos -',
            'workouts.no_history': 'Aún no hay registros de peso máximo para este ejercicio.',
            'workouts.table.exercise': 'Ejercicio',
            'workouts.table.muscle': 'Grupo Muscular',
            'workouts.table.sets': 'Series',
            'workouts.table.reps': 'Repeticiones',
            'workouts.table.weight': 'Peso (kg)',
            'workouts.table.rir': 'RIR',
            'workouts.table.rest': 'Descanso',
            'workouts.table.actions': 'Acciones',
            'workouts.table.empty': 'No has agregado ejercicios para este día.',

            // Días de la semana
            'day.lunes': 'Lunes',
            'day.martes': 'Martes',
            'day.miercoles': 'Miércoles',
            'day.jueves': 'Jueves',
            'day.viernes': 'Viernes',
            'day.sabado': 'Sábado',
            'day.domingo': 'Domingo',

            // Página Descanso (descanso.html & app.js)
            'rest.title': '🛌 Descanso',
            'rest.card.title': 'Registro Diario de Sueño',
            'rest.card.desc': 'Ingresa a qué hora te dormiste y a qué hora te levantaste para sumar y visualizar el total de tus horas de descanso.',
            'rest.label.date': 'Fecha del registro:',
            'rest.label.sleep_time': 'Dormí a las:',
            'rest.label.wake_time': 'Desperté a las:',
            'rest.btn.submit': 'Registrar Sueño Hoy',
            'rest.history.title': 'Tu Historial de Descanso',
            'rest.no_records': 'Aún no tienes registros de sueño. ¡Empieza hoy!',
            'rest.hours_format': 'de descanso',

            // Página Login (login.html & login.js)
            'login.title': 'Iniciar Sesión - Gym Tracker',
            'login.subtitle': 'Guarda tu progreso en la nube',
            'login.tab.login': 'Iniciar Sesión',
            'login.tab.register': 'Registrarse',
            'login.label.username': 'Nombre de Usuario',
            'login.placeholder.username': '¿Cómo te llamas?',
            'login.label.email': 'Correo Electrónico',
            'login.placeholder.email': 'ejemplo@correo.com',
            'login.label.password': 'Contraseña',
            'login.btn.login': 'Entrar',
            'login.btn.register': 'Crear Cuenta',
            'login.err.invalid_email': 'El formato del correo electrónico no es válido.',
            'login.err.user_not_found': 'No existe una cuenta con este correo electrónico.',
            'login.err.wrong_password': 'La contraseña es incorrecta.',
            'login.err.email_in_use': 'Ya existe una cuenta registrada con este correo.',
            'login.err.weak_password': 'La contraseña debe tener al menos 6 caracteres.'
        },

        en: {
            // General & Navigation
            'app.title': 'My Gym Progress',
            'nav.comidas': '🥗 Meals',
            'nav.entrenamientos': '💪 Workouts',
            'nav.descanso': 'Rest',
            'nav.back_menu': '🔙 Back to Main Menu',
            'auth.hello': 'Hello,',
            'auth.logout': 'Log out',
            'auth.prompt_name': 'You do not have a username set. What is your name?',

            // Home Page (index.html)
            'home.meals.title': 'Meals',
            'home.meals.desc': 'Track your intake and follow an optimal nutrition plan to boost your recovery and growth.',
            'home.workouts.title': 'Workouts',
            'home.workouts.desc': 'Monitor your routines, log your daily max weights, and push past your limits.',
            'home.rest.title': 'Rest',
            'home.rest.desc': 'Track your sleep hours and muscle recovery to prevent long-term injuries.',

            // Meals Page (comidas.html & app.js)
            'meals.title': '🥗 Meals',
            'meals.calc.title': 'Calories & Macros Calculator',
            'meals.calc.desc': 'Enter your data to find your daily maintenance calorie requirement.',
            'meals.label.weight': 'Weight (kg):',
            'meals.label.height': 'Height (cm):',
            'meals.label.age': 'Age (years):',
            'meals.label.gender': 'Gender:',
            'meals.gender.male': 'Male',
            'meals.gender.female': 'Female',
            'meals.label.activity': 'Activity Level:',
            'meals.activity.sedentary': 'Sedentary (Little or no exercise)',
            'meals.activity.light': 'Light (Exercise 1-3 days/week)',
            'meals.activity.moderate': 'Moderate (Exercise 3-5 days/week)',
            'meals.activity.heavy': 'Heavy (Exercise 6-7 days/week)',
            'meals.label.goal': 'Physical Goal:',
            'meals.goal.maintenance': 'Maintenance (Maintain weight)',
            'meals.goal.cutting': 'Cutting (-500 kcal)',
            'meals.goal.bulking': 'Bulking (+300 kcal)',
            'meals.btn.calc': 'Calculate Macros',
            'meals.results.title': 'Your Daily Results',
            'meals.results.dist': 'Recommended macronutrient distribution:',
            'meals.macro.protein': 'Protein',
            'meals.macro.fat': 'Fats',
            'meals.macro.carb': 'Carbs',
            'meals.btn.edit': '✏️ Edit My Data',
            'meals.tracker.title': 'Weekly Nutrition Tracker',
            'meals.tracker.desc': 'Select a day, log what you eat, and record your macros. We will calculate the total for you.',
            'meals.tracker.target_title': '🎯 Target Calorie Requirement',
            'meals.tracker.total_day': 'Total Consumed Today',
            'meals.tracker.add_food': '➕ Add Food',
            'meals.tracker.quick_add': '⚡ Custom / Quick Add Food',
            'meals.tracker.no_foods': 'No food items logged for this day.',
            'meals.modal.title': 'Food Database',
            'meals.modal.search': 'Search food by name or category...',
            'meals.modal.all_cat': 'All categories',
            'meals.modal.portion': 'Portion:',
            'meals.modal.quantity': 'Quantity:',
            'meals.modal.add_btn': 'Add to meal',
            'meals.modal.close': 'Close',
            'meals.modal.custom_title': 'Add Custom Food',
            'meals.modal.custom_name': 'Food / Dish Name',
            'meals.modal.custom_cal': 'Calories (kcal)',
            'meals.modal.custom_pro': 'Protein (g)',
            'meals.modal.custom_carb': 'Carbs (g)',
            'meals.modal.custom_fat': 'Fats (g)',
            'meals.modal.custom_save': 'Save Food',

            // Workouts Page (entrenamientos.html & app.js)
            'workouts.title': '💪 Workouts',
            'workouts.sec.exercises': 'Exercises',
            'workouts.sec.exercises_desc': 'Select the day and add exercises to your routine.',
            'workouts.label.day': 'Day:',
            'workouts.btn.add_exercise': '➕ Add exercise',
            'workouts.search_placeholder': 'Search exercise in database...',
            'workouts.sec.routine': 'My Routine',
            'workouts.sec.routine_desc': 'You can drag to reorder them or remove them.',
            'workouts.sunday_rest': 'Recommendation: Active or total rest day. 🛌',
            'workouts.btn.log_max': '🏋️ Log Max Weight',
            'workouts.btn.history': '📊 History',
            'workouts.btn.delete': '🗑️ Remove',
            'workouts.no_exercises_day': 'No exercises added for this day.',
            'workouts.max_prompt': 'Enter your maximum achieved weight (kg) for',
            'workouts.history_title': 'Max Weight History -',
            'workouts.no_history': 'No max weight records for this exercise yet.',
            'workouts.table.exercise': 'Exercise',
            'workouts.table.muscle': 'Muscle Group',
            'workouts.table.sets': 'Sets',
            'workouts.table.reps': 'Reps',
            'workouts.table.weight': 'Weight (kg)',
            'workouts.table.rir': 'RIR',
            'workouts.table.rest': 'Rest',
            'workouts.table.actions': 'Actions',
            'workouts.table.empty': 'No exercises added for this day yet.',

            // Days of the week
            'day.lunes': 'Monday',
            'day.martes': 'Tuesday',
            'day.miercoles': 'Wednesday',
            'day.jueves': 'Thursday',
            'day.viernes': 'Friday',
            'day.sabado': 'Saturday',
            'day.domingo': 'Sunday',

            // Rest Page (descanso.html & app.js)
            'rest.title': '🛌 Rest',
            'rest.card.title': 'Daily Sleep Log',
            'rest.card.desc': 'Enter what time you went to sleep and woke up to calculate and view your total rest hours.',
            'rest.label.date': 'Log Date:',
            'rest.label.sleep_time': 'Slept at:',
            'rest.label.wake_time': 'Woke up at:',
            'rest.btn.submit': 'Log Sleep Today',
            'rest.history.title': 'Your Sleep History',
            'rest.no_records': 'You have no sleep logs yet. Start today!',
            'rest.hours_format': 'of rest',

            // Login Page (login.html & login.js)
            'login.title': 'Log In - Gym Tracker',
            'login.subtitle': 'Save your progress in the cloud',
            'login.tab.login': 'Log In',
            'login.tab.register': 'Sign Up',
            'login.label.username': 'Username',
            'login.placeholder.username': "What's your name?",
            'login.label.email': 'Email Address',
            'login.placeholder.email': 'example@email.com',
            'login.label.password': 'Password',
            'login.btn.login': 'Log In',
            'login.btn.register': 'Create Account',
            'login.err.invalid_email': 'The email format is invalid.',
            'login.err.user_not_found': 'No account exists with this email address.',
            'login.err.wrong_password': 'The password is incorrect.',
            'login.err.email_in_use': 'An account is already registered with this email.',
            'login.err.weak_password': 'Password must be at least 6 characters.'
        }
    };

    // Obtener idioma actual (por defecto 'es')
    function getLang() {
        return localStorage.getItem(STORAGE_KEY) || 'es';
    }

    // Traducir una clave
    function t(key, fallback = '') {
        const currentLang = getLang();
        if (translations[currentLang] && translations[currentLang][key] !== undefined) {
            return translations[currentLang][key];
        }
        if (translations.es && translations.es[key] !== undefined) {
            return translations.es[key];
        }
        return fallback || key;
    }

    // Actualizar todos los elementos con data-i18n y data-i18n-placeholder
    function updatePage() {
        const lang = getLang();
        document.documentElement.lang = lang;

        // Actualizar textos
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = t(key);
            if (translation) {
                if (el.children.length === 0) {
                    el.textContent = translation;
                } else {
                    el.innerHTML = translation;
                }
            }
        });

        // Actualizar placeholders de inputs
        const inputs = document.querySelectorAll('[data-i18n-placeholder]');
        inputs.forEach(input => {
            const key = input.getAttribute('data-i18n-placeholder');
            const translation = t(key);
            if (translation) {
                input.placeholder = translation;
            }
        });

        // Actualizar estado visual de los botones del selector
        const buttons = document.querySelectorAll('.lang-btn');
        buttons.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // Establecer un nuevo idioma
    function setLang(lang) {
        if (lang !== 'es' && lang !== 'en') return;
        localStorage.setItem(STORAGE_KEY, lang);
        updatePage();

        // Disparar evento para que scripts JS dinámicos re-rendericen sus vistas
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
    }

    // Crear y montar el widget del selector de idioma en el DOM
    function mountLanguageSwitcher() {
        if (document.getElementById('lang-switcher-widget')) return;

        const container = document.createElement('div');
        container.id = 'lang-switcher-widget';
        container.className = 'lang-switcher';

        container.innerHTML = `
            <button type="button" class="lang-btn" data-lang="es" title="Español">ES</button>
            <button type="button" class="lang-btn" data-lang="en" title="English">EN</button>
        `;

        document.body.appendChild(container);

        container.addEventListener('click', (e) => {
            const btn = e.target.closest('.lang-btn');
            if (btn) {
                const targetLang = btn.getAttribute('data-lang');
                setLang(targetLang);
            }
        });
    }

    // Exponer API i18n globalmente
    window.i18n = {
        getLang,
        setLang,
        t,
        updatePage,
        translations
    };

    // Inicializar al cargar el DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            mountLanguageSwitcher();
            updatePage();
        });
    } else {
        mountLanguageSwitcher();
        updatePage();
    }
})();
