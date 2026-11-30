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
    // Proteínas / Protein
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Pechuga de pollo (cruda)', name_en: 'Chicken breast (raw)', kcal: 120, pro: 22.5, car: 0, fat: 2.6, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'filete (150 g)', label_en: 'fillet (150 g)', grams: 150 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Pechuga de pollo (cocida)', name_en: 'Chicken breast (cooked)', kcal: 165, pro: 31.0, car: 0, fat: 3.6, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'filete (150 g)', label_en: 'fillet (150 g)', grams: 150 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Res magra 90/10 (cruda)', name_en: 'Lean beef 90/10 (raw)', kcal: 176, pro: 20.0, car: 0, fat: 10.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'filete (150 g)', label_en: 'steak (150 g)', grams: 150 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Res magra 90/10 (cocida)', name_en: 'Lean beef 90/10 (cooked)', kcal: 217, pro: 26.0, car: 0, fat: 12.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'filete (150 g)', label_en: 'steak (150 g)', grams: 150 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Carne molida 85/15 (cruda)', name_en: 'Ground beef 85/15 (raw)', kcal: 215, pro: 18.6, car: 0, fat: 15.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'porción (150 g)', label_en: 'serving (150 g)', grams: 150 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Carne molida 85/15 (cocida)', name_en: 'Ground beef 85/15 (cooked)', kcal: 250, pro: 26.0, car: 0, fat: 17.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'porción (150 g)', label_en: 'serving (150 g)', grams: 150 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Lomo de cerdo (crudo)', name_en: 'Pork loin (raw)', kcal: 143, pro: 21.0, car: 0, fat: 5.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'filete (150 g)', label_en: 'fillet (150 g)', grams: 150 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Atún en agua (escurrido)', name_en: 'Tuna in water (drained)', kcal: 116, pro: 26.0, car: 0, fat: 1.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'lata escurrida (130 g)', label_en: 'drained can (130 g)', grams: 130 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Salmón (crudo)', name_en: 'Salmon (raw)', kcal: 208, pro: 20.0, car: 0, fat: 13.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'filete (150 g)', label_en: 'fillet (150 g)', grams: 150 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Tilapia (cruda)', name_en: 'Tilapia (raw)', kcal: 96, pro: 20.0, car: 0, fat: 1.7, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'filete (120 g)', label_en: 'fillet (120 g)', grams: 120 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Camarón (cocido)', name_en: 'Shrimp (cooked)', kcal: 99, pro: 24.0, car: 0.2, fat: 0.3, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza (15 g)', label_en: 'piece (15 g)', grams: 15 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Jamón de pavo', name_en: 'Turkey ham', kcal: 104, pro: 18.0, car: 3.0, fat: 2.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'rebanada (25 g)', label_en: 'slice (25 g)', grams: 25 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Chorizo (crudo)', name_en: 'Chorizo (raw)', kcal: 455, pro: 24.0, car: 2.0, fat: 38.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza (50 g)', label_en: 'piece (50 g)', grams: 50 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Huevo entero (crudo)', name_en: 'Whole egg (raw)', kcal: 143, pro: 12.6, car: 0.7, fat: 9.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza (50 g)', label_en: 'piece (50 g)', grams: 50 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Clara de huevo (cruda)', name_en: 'Egg white (raw)', kcal: 52, pro: 11.0, car: 0.7, fat: 0.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'clara/pieza (33 g)', label_en: 'white/piece (33 g)', grams: 33 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Pechuga de pavo (cruda)', name_en: 'Turkey breast (raw)', kcal: 114, pro: 23.7, car: 0.1, fat: 1.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'filete (150 g)', label_en: 'fillet (150 g)', grams: 150 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Lomo de cerdo (cocido)', name_en: 'Pork tenderloin (cooked)', kcal: 143, pro: 26.2, car: 0, fat: 3.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'filete (150 g)', label_en: 'fillet (150 g)', grams: 150 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Bacalao (crudo)', name_en: 'Cod (raw)', kcal: 82, pro: 17.8, car: 0, fat: 0.7, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'filete (150 g)', label_en: 'fillet (150 g)', grams: 150 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Sardinas en aceite (escurridas)', name_en: 'Sardines in oil (drained)', kcal: 208, pro: 24.6, car: 0, fat: 11.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'lata escurrida (90 g)', label_en: 'drained can (90 g)', grams: 90 }] },
    { cat: 'Proteínas', cat_en: 'Protein', name: 'Tofu firme', name_en: 'Firm tofu', kcal: 144, pro: 17.3, car: 2.8, fat: 8.7, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'porción (100 g)', label_en: 'serving (100 g)', grams: 100 }] },

    // Lácteos / Dairy
    { cat: 'Lácteos', cat_en: 'Dairy', name: 'Leche descremada', name_en: 'Skim milk', kcal: 34, pro: 3.4, car: 5.0, fat: 0.2, portions: [{ label: 'gramos/ml', label_en: 'grams/ml', grams: 1 }, { label: 'taza (240 g)', label_en: 'cup (240 g)', grams: 240 }, { label: 'vaso (250 g)', label_en: 'glass (250 g)', grams: 250 }] },
    { cat: 'Lácteos', cat_en: 'Dairy', name: 'Leche entera', name_en: 'Whole milk', kcal: 61, pro: 3.2, car: 4.8, fat: 3.3, portions: [{ label: 'gramos/ml', label_en: 'grams/ml', grams: 1 }, { label: 'taza (240 g)', label_en: 'cup (240 g)', grams: 240 }, { label: 'vaso (250 g)', label_en: 'glass (250 g)', grams: 250 }] },
    { cat: 'Lácteos', cat_en: 'Dairy', name: 'Yogur griego natural', name_en: 'Plain Greek yogurt', kcal: 59, pro: 10.3, car: 3.6, fat: 0.4, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (240 g)', label_en: 'cup (240 g)', grams: 240 }, { label: 'envase (150 g)', label_en: 'container (150 g)', grams: 150 }] },
    { cat: 'Lácteos', cat_en: 'Dairy', name: 'Queso panela', name_en: 'Panela cheese', kcal: 196, pro: 18.0, car: 3.0, fat: 13.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'rebanada (30 g)', label_en: 'slice (30 g)', grams: 30 }] },
    { cat: 'Lácteos', cat_en: 'Dairy', name: 'Queso Oaxaca', name_en: 'Oaxaca cheese', kcal: 356, pro: 25.0, car: 2.5, fat: 28.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'porción (30 g)', label_en: 'serving (30 g)', grams: 30 }] },
    { cat: 'Lácteos', cat_en: 'Dairy', name: 'Queso cottage bajo en grasa', name_en: 'Low-fat cottage cheese', kcal: 81, pro: 10.5, car: 4.8, fat: 2.3, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (226 g)', label_en: 'cup (226 g)', grams: 226 }] },
    { cat: 'Lácteos', cat_en: 'Dairy', name: 'Queso mozzarella entero', name_en: 'Whole milk mozzarella', kcal: 300, pro: 22.2, car: 2.2, fat: 22.4, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'rebanada (28 g)', label_en: 'slice (28 g)', grams: 28 }] },

    // Carbohidratos / Carbohydrates
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Arroz blanco (cocido)', name_en: 'White rice (cooked)', kcal: 130, pro: 2.7, car: 28.2, fat: 0.3, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (150 g)', label_en: 'cup (150 g)', grams: 150 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Arroz integral (cocido)', name_en: 'Brown rice (cooked)', kcal: 111, pro: 2.6, car: 23.0, fat: 0.9, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (150 g)', label_en: 'cup (150 g)', grams: 150 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Avena (cruda)', name_en: 'Oats (raw)', kcal: 389, pro: 16.9, car: 66.3, fat: 6.9, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (90 g)', label_en: 'cup (90 g)', grams: 90 }, { label: 'cucharada (10 g)', label_en: 'tablespoon (10 g)', grams: 10 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Pasta (cocida)', name_en: 'Pasta (cooked)', kcal: 131, pro: 5.0, car: 25.0, fat: 1.1, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (140 g)', label_en: 'cup (140 g)', grams: 140 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Papa (cocida)', name_en: 'Potato (cooked)', kcal: 87, pro: 1.9, car: 20.1, fat: 0.1, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (150 g)', label_en: 'medium piece (150 g)', grams: 150 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Camote (cocido)', name_en: 'Sweet potato (cooked)', kcal: 90, pro: 2.0, car: 20.7, fat: 0.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (130 g)', label_en: 'medium piece (130 g)', grams: 130 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Tortilla de maíz', name_en: 'Corn tortilla', kcal: 218, pro: 5.7, car: 44.6, fat: 2.9, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza (24 g)', label_en: 'piece (24 g)', grams: 24 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Pan blanco', name_en: 'White bread', kcal: 265, pro: 9.0, car: 49.0, fat: 3.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'rebanada (28 g)', label_en: 'slice (28 g)', grams: 28 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Pan integral', name_en: 'Whole wheat bread', kcal: 247, pro: 13.0, car: 41.0, fat: 4.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'rebanada (28 g)', label_en: 'slice (28 g)', grams: 28 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Pan Bimbo Cero', name_en: 'Bimbo Zero Bread', kcal: 240, pro: 12.0, car: 40.0, fat: 3.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'rebanada (28 g)', label_en: 'slice (28 g)', grams: 28 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Arroz blanco (crudo)', name_en: 'White rice (raw)', kcal: 365, pro: 7.13, car: 79.95, fat: 0.66, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'porción (50 g)', label_en: 'serving (50 g)', grams: 50 }, { label: 'taza (185 g)', label_en: 'cup (185 g)', grams: 185 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Quinoa (cruda)', name_en: 'Quinoa (raw)', kcal: 368, pro: 14.1, car: 64.2, fat: 6.1, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'porción (50 g)', label_en: 'serving (50 g)', grams: 50 }, { label: 'taza (170 g)', label_en: 'cup (170 g)', grams: 170 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Pasta (seca)', name_en: 'Pasta (dry)', kcal: 371, pro: 13.0, car: 74.7, fat: 1.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'porción (80 g)', label_en: 'serving (80 g)', grams: 80 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Elote amarillo (cocido)', name_en: 'Yellow sweet corn (cooked)', kcal: 96, pro: 3.4, car: 21.0, fat: 1.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (100 g)', label_en: 'medium ear (100 g)', grams: 100 }, { label: 'taza (165 g)', label_en: 'cup (165 g)', grams: 165 }] },
    { cat: 'Carbohidratos', cat_en: 'Carbohydrates', name: 'Tortilla de harina', name_en: 'Flour tortilla', kcal: 312, pro: 8.3, car: 52.1, fat: 8.3, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (45 g)', label_en: 'medium tortilla (45 g)', grams: 45 }] },

    // Legumbres / Legumes
    { cat: 'Legumbres', cat_en: 'Legumes', name: 'Frijol peruano (cocido)', name_en: 'Peruvian bean (cooked)', kcal: 127, pro: 8.7, car: 22.8, fat: 0.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (170 g)', label_en: 'cup (170 g)', grams: 170 }] },
    { cat: 'Legumbres', cat_en: 'Legumes', name: 'Frijol bayo (cocido)', name_en: 'Bayo bean (cooked)', kcal: 127, pro: 8.7, car: 22.8, fat: 0.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (170 g)', label_en: 'cup (170 g)', grams: 170 }] },
    { cat: 'Legumbres', cat_en: 'Legumes', name: 'Frijol flor de mayo (cocido)', name_en: 'Flor de mayo bean (cooked)', kcal: 127, pro: 8.7, car: 22.8, fat: 0.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (170 g)', label_en: 'cup (170 g)', grams: 170 }] },
    { cat: 'Legumbres', cat_en: 'Legumes', name: 'Lentejas (cocidas)', name_en: 'Lentils (cooked)', kcal: 116, pro: 9.0, car: 20.1, fat: 0.4, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (170 g)', label_en: 'cup (170 g)', grams: 170 }] },
    { cat: 'Legumbres', cat_en: 'Legumes', name: 'Garbanzos (cocidos)', name_en: 'Chickpeas (cooked)', kcal: 164, pro: 8.9, car: 27.4, fat: 2.6, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (170 g)', label_en: 'cup (170 g)', grams: 170 }] },
    { cat: 'Legumbres', cat_en: 'Legumes', name: 'Frijol negro (cocido)', name_en: 'Black beans (cooked)', kcal: 132, pro: 8.9, car: 23.7, fat: 0.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (172 g)', label_en: 'cup (172 g)', grams: 172 }] },
    { cat: 'Legumbres', cat_en: 'Legumes', name: 'Edamame (cocido)', name_en: 'Edamame (cooked)', kcal: 121, pro: 11.9, car: 8.9, fat: 5.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (155 g)', label_en: 'cup (155 g)', grams: 155 }] },

    // Frutas / Fruits
    { cat: 'Frutas', cat_en: 'Fruits', name: 'Manzana', name_en: 'Apple', kcal: 52, pro: 0.3, car: 13.8, fat: 0.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (180 g)', label_en: 'medium piece (180 g)', grams: 180 }] },
    { cat: 'Frutas', cat_en: 'Fruits', name: 'Plátano', name_en: 'Banana', kcal: 89, pro: 1.1, car: 22.8, fat: 0.3, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (118 g)', label_en: 'medium piece (118 g)', grams: 118 }] },
    { cat: 'Frutas', cat_en: 'Fruits', name: 'Fresas', name_en: 'Strawberries', kcal: 32, pro: 0.7, car: 7.7, fat: 0.3, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (150 g)', label_en: 'cup (150 g)', grams: 150 }, { label: 'pieza (15 g)', label_en: 'piece (15 g)', grams: 15 }] },
    { cat: 'Frutas', cat_en: 'Fruits', name: 'Naranja', name_en: 'Orange', kcal: 47, pro: 0.9, car: 11.8, fat: 0.1, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (130 g)', label_en: 'medium piece (130 g)', grams: 130 }] },
    { cat: 'Frutas', cat_en: 'Fruits', name: 'Aguacate', name_en: 'Avocado', kcal: 160, pro: 2.0, car: 8.5, fat: 14.7, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (170 g)', label_en: 'medium piece (170 g)', grams: 170 }, { label: 'mitad (85 g)', label_en: 'half (85 g)', grams: 85 }] },
    { cat: 'Frutas', cat_en: 'Fruits', name: 'Mango', name_en: 'Mango', kcal: 60, pro: 0.8, car: 15.0, fat: 0.4, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (200 g)', label_en: 'medium piece (200 g)', grams: 200 }] },
    { cat: 'Frutas', cat_en: 'Fruits', name: 'Papaya', name_en: 'Papaya', kcal: 43, pro: 0.5, car: 10.8, fat: 0.3, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (145 g)', label_en: 'cup (145 g)', grams: 145 }] },
    { cat: 'Frutas', cat_en: 'Fruits', name: 'Uvas', name_en: 'Grapes', kcal: 69, pro: 0.7, car: 18.1, fat: 0.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (151 g)', label_en: 'cup (151 g)', grams: 151 }] },
    { cat: 'Frutas', cat_en: 'Fruits', name: 'Kiwi', name_en: 'Kiwi', kcal: 61, pro: 1.1, car: 14.7, fat: 0.5, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza (69 g)', label_en: 'piece (69 g)', grams: 69 }] },
    { cat: 'Frutas', cat_en: 'Fruits', name: 'Piña', name_en: 'Pineapple', kcal: 50, pro: 0.5, car: 13.1, fat: 0.1, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (165 g)', label_en: 'cup (165 g)', grams: 165 }] },

    // Verduras / Vegetables
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Brócoli', name_en: 'Broccoli', kcal: 34, pro: 2.8, car: 6.6, fat: 0.4, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (100 g)', label_en: 'cup (100 g)', grams: 100 }] },
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Zanahoria', name_en: 'Carrot', kcal: 41, pro: 0.9, car: 9.6, fat: 0.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza (100 g)', label_en: 'piece (100 g)', grams: 100 }] },
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Espinaca', name_en: 'Spinach', kcal: 23, pro: 2.9, car: 3.6, fat: 0.4, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (60 g)', label_en: 'cup (60 g)', grams: 60 }] },
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Jitomate', name_en: 'Tomato', kcal: 18, pro: 0.9, car: 3.9, fat: 0.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (120 g)', label_en: 'medium piece (120 g)', grams: 120 }] },
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Cebolla', name_en: 'Onion', kcal: 40, pro: 1.1, car: 9.3, fat: 0.1, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (110 g)', label_en: 'medium piece (110 g)', grams: 110 }] },
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Lechuga', name_en: 'Lettuce', kcal: 15, pro: 1.4, car: 2.9, fat: 0.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (50 g)', label_en: 'cup (50 g)', grams: 50 }] },
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Coliflor', name_en: 'Cauliflower', kcal: 25, pro: 1.9, car: 5.0, fat: 0.3, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (100 g)', label_en: 'cup (100 g)', grams: 100 }] },
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Pepino', name_en: 'Cucumber', kcal: 15, pro: 0.7, car: 3.6, fat: 0.1, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (200 g)', label_en: 'medium cucumber (200 g)', grams: 200 }] },
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Pimiento rojo', name_en: 'Red bell pepper', kcal: 31, pro: 1.0, car: 6.0, fat: 0.3, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'pieza mediana (119 g)', label_en: 'medium pepper (119 g)', grams: 119 }] },
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Champiñones', name_en: 'White mushrooms', kcal: 22, pro: 3.1, car: 3.3, fat: 0.3, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (70 g)', label_en: 'cup (70 g)', grams: 70 }] },
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Espárragos', name_en: 'Asparagus', kcal: 20, pro: 2.2, car: 3.9, fat: 0.1, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (134 g)', label_en: 'cup (134 g)', grams: 134 }] },
    { cat: 'Verduras', cat_en: 'Vegetables', name: 'Col verde', name_en: 'Green cabbage', kcal: 25, pro: 1.3, car: 5.8, fat: 0.1, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'taza (89 g)', label_en: 'cup (89 g)', grams: 89 }] },

    // Grasas / Fats
    { cat: 'Grasas', cat_en: 'Fats', name: 'Almendras', name_en: 'Almonds', kcal: 579, pro: 21.2, car: 21.6, fat: 49.9, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'puñado (30 g)', label_en: 'handful (30 g)', grams: 30 }] },
    { cat: 'Grasas', cat_en: 'Fats', name: 'Cacahuates', name_en: 'Peanuts', kcal: 567, pro: 25.8, car: 16.1, fat: 49.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'puñado (30 g)', label_en: 'handful (30 g)', grams: 30 }] },
    { cat: 'Grasas', cat_en: 'Fats', name: 'Nuez', name_en: 'Walnut', kcal: 654, pro: 15.2, car: 13.7, fat: 65.2, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'puñado (30 g)', label_en: 'handful (30 g)', grams: 30 }] },
    { cat: 'Grasas', cat_en: 'Fats', name: 'Crema de cacahuate', name_en: 'Peanut butter', kcal: 588, pro: 25.0, car: 20.0, fat: 50.0, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'cucharada (16 g)', label_en: 'tablespoon (16 g)', grams: 16 }] },
    { cat: 'Grasas', cat_en: 'Fats', name: 'Aceite de oliva', name_en: 'Olive oil', kcal: 884, pro: 0.0, car: 0.0, fat: 100.0, portions: [{ label: 'gramos/ml', label_en: 'grams/ml', grams: 1 }, { label: 'cucharada (14 g)', label_en: 'tablespoon (14 g)', grams: 14 }, { label: 'cucharadita (5 g)', label_en: 'teaspoon (5 g)', grams: 5 }] },
    { cat: 'Grasas', cat_en: 'Fats', name: 'Mantequilla', name_en: 'Butter', kcal: 717, pro: 0.9, car: 0.1, fat: 81.1, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'cucharada (14 g)', label_en: 'tablespoon (14 g)', grams: 14 }, { label: 'cucharadita (5 g)', label_en: 'teaspoon (5 g)', grams: 5 }] },
    { cat: 'Grasas', cat_en: 'Fats', name: 'Semillas de chía', name_en: 'Chia seeds', kcal: 486, pro: 16.5, car: 42.1, fat: 30.7, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'cucharada (12 g)', label_en: 'tablespoon (12 g)', grams: 12 }] },
    { cat: 'Grasas', cat_en: 'Fats', name: 'Nuez de la India', name_en: 'Cashews', kcal: 553, pro: 18.2, car: 30.2, fat: 43.9, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'puñado (30 g)', label_en: 'handful (30 g)', grams: 30 }] },
    { cat: 'Grasas', cat_en: 'Fats', name: 'Semillas de calabaza', name_en: 'Pumpkin seeds', kcal: 559, pro: 30.2, car: 10.7, fat: 49.1, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'cucharada (10 g)', label_en: 'tablespoon (10 g)', grams: 10 }, { label: 'puñado (30 g)', label_en: 'handful (30 g)', grams: 30 }] },
    { cat: 'Grasas', cat_en: 'Fats', name: 'Pistaches', name_en: 'Pistachios', kcal: 560, pro: 20.2, car: 27.2, fat: 45.3, portions: [{ label: 'gramos', label_en: 'grams', grams: 1 }, { label: 'puñado (30 g)', label_en: 'handful (30 g)', grams: 30 }] }
];

// Helpers para obtener nombre/categoría/porción traducidos
function getFoodName(food) {
    const lang = window.i18n ? window.i18n.getLang() : 'es';
    return (lang === 'en' && food.name_en) ? food.name_en : food.name;
}
function getFoodCat(food) {
    const lang = window.i18n ? window.i18n.getLang() : 'es';
    return (lang === 'en' && food.cat_en) ? food.cat_en : food.cat;
}
function getPortionLabel(portion) {
    const lang = window.i18n ? window.i18n.getLang() : 'es';
    return (lang === 'en' && portion.label_en) ? portion.label_en : portion.label;
}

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
                    opt.textContent = getPortionLabel(p);
                    unitSelect.appendChild(opt);
                });
            } else {
                const opt = document.createElement('option');
                opt.value = 1;
                const lang = window.i18n ? window.i18n.getLang() : 'es';
                opt.textContent = lang === 'en' ? 'grams' : 'gramos';
                unitSelect.appendChild(opt);
            }

            if (targetUnitGrams) {
                unitSelect.value = targetUnitGrams;
            } else if (food && food.portions && food.portions.length > 1) {
                unitSelect.selectedIndex = 1;
            }
        }

        // Si la comida cargada coincide con la base de datos (buscar en ambos idiomas)
        if (data.name) {
            const match = FOOD_DATABASE.find(f => f.name === data.name || f.name_en === data.name);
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
                f.name.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q) ||
                (f.name_en && f.name_en.toLowerCase().includes(q)) || (f.cat_en && f.cat_en.toLowerCase().includes(q))
            ).slice(0, 12);

            if (matches.length === 0) { dropdown.classList.remove('visible'); return; }

            let currentCat = '';
            matches.forEach(food => {
                const foodCatDisplay = getFoodCat(food);
                if (foodCatDisplay !== currentCat) {
                    currentCat = foodCatDisplay;
                    const catLabel = document.createElement('div');
                    catLabel.className = 'food-dropdown-cat';
                    catLabel.textContent = currentCat;
                    dropdown.appendChild(catLabel);
                }
                const opt = document.createElement('div');
                opt.className = 'food-dropdown-item';
                const displayName = getFoodName(food);
                const portionText = (food.portions && food.portions.length > 1) ? ` (${getPortionLabel(food.portions[1])})` : '';
                opt.innerHTML = `<span class="food-item-name">${displayName}${portionText}</span><span class="food-item-info">${food.kcal} kcal/100g · P${food.pro} · C${food.car} · G${food.fat}</span>`;
                opt.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                    selectedFood = food;
                    nameInput.value = getFoodName(food);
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
    // Pecho / Chest
    { cat: 'Pecho', cat_en: 'Chest', name: 'Press Banca con Barra', name_en: 'Barbell Bench Press', info: 'Empuje · Pecho mayor', info_en: 'Push · Major pectoralis' },
    { cat: 'Pecho', cat_en: 'Chest', name: 'Press Inclinado con Mancuernas', name_en: 'Incline Dumbbell Press', info: 'Empuje · Pecho superior', info_en: 'Push · Upper chest' },
    { cat: 'Pecho', cat_en: 'Chest', name: 'Press Declinado', name_en: 'Decline Press', info: 'Empuje · Pecho inferior', info_en: 'Push · Lower chest' },
    { cat: 'Pecho', cat_en: 'Chest', name: 'Aperturas con Mancuernas', name_en: 'Dumbbell Flyes', info: 'Aislamiento · Pecho', info_en: 'Isolation · Chest' },
    { cat: 'Pecho', cat_en: 'Chest', name: 'Cruce de Poleas (Crossover)', name_en: 'Cable Crossover', info: 'Aislamiento · Pecho', info_en: 'Isolation · Chest' },
    { cat: 'Pecho', cat_en: 'Chest', name: 'Fondos en Paralelas (Dips)', name_en: 'Parallel Bar Dips', info: 'Empuje · Pecho / Tríceps', info_en: 'Push · Chest / Triceps' },
    { cat: 'Pecho', cat_en: 'Chest', name: 'Flexiones (Push-ups)', name_en: 'Push-ups', info: 'Peso corporal · Pecho', info_en: 'Bodyweight · Chest' },

    // Espalda / Back
    { cat: 'Espalda', cat_en: 'Back', name: 'Dominadas (Pull-ups)', name_en: 'Pull-ups', info: 'Tracción · Dorsal ancho', info_en: 'Pull · Latissimus dorsi' },
    { cat: 'Espalda', cat_en: 'Back', name: 'Jalón al Pecho en Polea', name_en: 'Lat Pulldown', info: 'Tracción · Dorsal ancho', info_en: 'Pull · Latissimus dorsi' },
    { cat: 'Espalda', cat_en: 'Back', name: 'Remo con Barra', name_en: 'Barbell Row', info: 'Tracción · Espalda media', info_en: 'Pull · Mid back' },
    { cat: 'Espalda', cat_en: 'Back', name: 'Remo con Mancuerna a una Mano', name_en: 'Single-arm Dumbbell Row', info: 'Tracción · Dorsal', info_en: 'Pull · Lats' },
    { cat: 'Espalda', cat_en: 'Back', name: 'Remo Gironda (Polea Baja)', name_en: 'Seated Cable Row', info: 'Tracción · Espalda media', info_en: 'Pull · Mid back' },
    { cat: 'Espalda', cat_en: 'Back', name: 'Peso Muerto Convencional', name_en: 'Conventional Deadlift', info: 'Multiarticular · Cadena posterior', info_en: 'Compound · Posterior chain' },
    { cat: 'Espalda', cat_en: 'Back', name: 'Pullover en Polea Alta', name_en: 'Cable Pullover', info: 'Aislamiento · Dorsal', info_en: 'Isolation · Lats' },

    // Piernas / Legs
    { cat: 'Piernas', cat_en: 'Legs', name: 'Sentadilla Libre con Barra', name_en: 'Barbell Back Squat', info: 'Empuje · Cuádriceps / Glúteo', info_en: 'Push · Quads / Glutes' },
    { cat: 'Piernas', cat_en: 'Legs', name: 'Prensa de Piernas (Leg Press)', name_en: 'Leg Press', info: 'Empuje · Cuádriceps', info_en: 'Push · Quads' },
    { cat: 'Piernas', cat_en: 'Legs', name: 'Extensión de Cuádriceps', name_en: 'Leg Extension', info: 'Aislamiento · Cuádriceps', info_en: 'Isolation · Quads' },
    { cat: 'Piernas', cat_en: 'Legs', name: 'Peso Muerto Rumano', name_en: 'Romanian Deadlift', info: 'Tracción · Isquiotibiales / Glúteo', info_en: 'Pull · Hamstrings / Glutes' },
    { cat: 'Piernas', cat_en: 'Legs', name: 'Curl Femoral Tumbado', name_en: 'Lying Leg Curl', info: 'Aislamiento · Isquiotibiales', info_en: 'Isolation · Hamstrings' },
    { cat: 'Piernas', cat_en: 'Legs', name: 'Curl Femoral Sentado', name_en: 'Seated Leg Curl', info: 'Aislamiento · Isquiotibiales', info_en: 'Isolation · Hamstrings' },
    { cat: 'Piernas', cat_en: 'Legs', name: 'Zancadas con Mancuernas (Lunges)', name_en: 'Dumbbell Lunges', info: 'Unilateral · Cuádriceps / Glúteo', info_en: 'Unilateral · Quads / Glutes' },
    { cat: 'Piernas', cat_en: 'Legs', name: 'Hip Thrust con Barra', name_en: 'Barbell Hip Thrust', info: 'Empuje · Glúteo mayor', info_en: 'Push · Gluteus maximus' },
    { cat: 'Piernas', cat_en: 'Legs', name: 'Elevación de Talones (Gemelos)', name_en: 'Calf Raises', info: 'Aislamiento · Pantorrillas', info_en: 'Isolation · Calves' },

    // Hombros / Shoulders
    { cat: 'Hombros', cat_en: 'Shoulders', name: 'Press Militar con Barra', name_en: 'Overhead Barbell Press', info: 'Empuje · Deltoides anterior', info_en: 'Push · Anterior deltoid' },
    { cat: 'Hombros', cat_en: 'Shoulders', name: 'Press de Hombros con Mancuernas', name_en: 'Dumbbell Shoulder Press', info: 'Empuje · Deltoides anterior/medio', info_en: 'Push · Anterior/lateral deltoid' },
    { cat: 'Hombros', cat_en: 'Shoulders', name: 'Elevaciones Laterales con Mancuernas', name_en: 'Dumbbell Lateral Raises', info: 'Aislamiento · Deltoides lateral', info_en: 'Isolation · Lateral deltoid' },
    { cat: 'Hombros', cat_en: 'Shoulders', name: 'Elevaciones Laterales en Polea', name_en: 'Cable Lateral Raises', info: 'Aislamiento · Deltoides lateral', info_en: 'Isolation · Lateral deltoid' },
    { cat: 'Hombros', cat_en: 'Shoulders', name: 'Pájaros con Mancuernas', name_en: 'Reverse Dumbbell Flyes', info: 'Aislamiento · Deltoides posterior', info_en: 'Isolation · Rear deltoid' },
    { cat: 'Hombros', cat_en: 'Shoulders', name: 'Face Pull en Polea', name_en: 'Cable Face Pull', info: 'Tracción · Deltoides posterior', info_en: 'Pull · Rear deltoid' },

    // Bíceps / Biceps
    { cat: 'Bíceps', cat_en: 'Biceps', name: 'Curl de Bíceps con Barra Z', name_en: 'EZ Bar Bicep Curl', info: 'Aislamiento · Bíceps', info_en: 'Isolation · Biceps' },
    { cat: 'Bíceps', cat_en: 'Biceps', name: 'Curl de Bíceps con Mancuernas', name_en: 'Dumbbell Bicep Curl', info: 'Aislamiento · Bíceps', info_en: 'Isolation · Biceps' },
    { cat: 'Bíceps', cat_en: 'Biceps', name: 'Curl Martillo (Hammer Curl)', name_en: 'Hammer Curl', info: 'Aislamiento · Braquial', info_en: 'Isolation · Brachialis' },
    { cat: 'Bíceps', cat_en: 'Biceps', name: 'Curl Predicador (Scott)', name_en: 'Preacher Curl (Scott)', info: 'Aislamiento · Bíceps', info_en: 'Isolation · Biceps' },

    // Tríceps / Triceps
    { cat: 'Tríceps', cat_en: 'Triceps', name: 'Extensiones de Tríceps en Polea con Cuerda', name_en: 'Cable Rope Tricep Pushdown', info: 'Aislamiento · Tríceps', info_en: 'Isolation · Triceps' },
    { cat: 'Tríceps', cat_en: 'Triceps', name: 'Press Francés con Barra Z', name_en: 'EZ Bar Skull Crusher', info: 'Aislamiento · Tríceps', info_en: 'Isolation · Triceps' },
    { cat: 'Tríceps', cat_en: 'Triceps', name: 'Extensión Copita sobre la Cabeza', name_en: 'Overhead Tricep Extension', info: 'Aislamiento · Tríceps', info_en: 'Isolation · Triceps' },
    { cat: 'Tríceps', cat_en: 'Triceps', name: 'Fondos entre Bancos', name_en: 'Bench Dips', info: 'Peso corporal · Tríceps', info_en: 'Bodyweight · Triceps' },

    // Abdomen / Abs & Core
    { cat: 'Abdomen', cat_en: 'Abs / Core', name: 'Crunch Abdominal en Polea', name_en: 'Cable Crunch', info: 'Flexión · Recto abdominal', info_en: 'Flexion · Rectus abdominis' },
    { cat: 'Abdomen', cat_en: 'Abs / Core', name: 'Elevación de Piernas Colgado', name_en: 'Hanging Leg Raise', info: 'Flexión · Abdomen inferior', info_en: 'Flexion · Lower abs' },
    { cat: 'Abdomen', cat_en: 'Abs / Core', name: 'Plancha Abdominal (Plank)', name_en: 'Plank', info: 'Isométrico · Core', info_en: 'Isometric · Core' },
    { cat: 'Abdomen', cat_en: 'Abs / Core', name: 'Rueda Abdominal (Ab Wheel)', name_en: 'Ab Wheel Rollout', info: 'Anti-extensión · Core', info_en: 'Anti-extension · Core' }
];

// Helpers para obtener nombre/categoría/info traducidos de ejercicios
function getExerciseName(ex) {
    const lang = window.i18n ? window.i18n.getLang() : 'es';
    return (lang === 'en' && ex.name_en) ? ex.name_en : ex.name;
}
function getExerciseCat(ex) {
    const lang = window.i18n ? window.i18n.getLang() : 'es';
    return (lang === 'en' && ex.cat_en) ? ex.cat_en : ex.cat;
}
function getExerciseInfo(ex) {
    const lang = window.i18n ? window.i18n.getLang() : 'es';
    return (lang === 'en' && ex.info_en) ? ex.info_en : ex.info;
}

// ============================================================
// ===============  SECCIÓN: ENTRENAMIENTOS  ===================
// ============================================================
(function initEntrenamientos() {
    const selectorWrap = document.getElementById('exercise-selector-wrap');
    if (!selectorWrap) return; // No estamos en la página de entrenamientos

    const daysOfWeek = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    const days = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
    let routinesUnsubscribe = null;
    let routineSaveTimeout = null;

    // --- CONSTRUIR LA UI DE PESTAÑAS Y TABLAS SEMANALES DE ENTRENAMIENTOS ---
    function buildWorkoutsWeeklyUI() {
        const daysContainer = document.getElementById('routine-days-container');
        const tabsContainer = document.getElementById('routine-day-tabs');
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
                    activateDayTab(dayId);
                });
            }

            // --- Generar Tarjeta de Día con Tabla Moderna ---
            const dayCard = document.createElement('div');
            dayCard.className = 'day-tracker-card ' + (index === initialDayIndex ? 'active' : '');
            dayCard.id = `routine-card-${dayId}`;

            const isSunday = dayId === 'domingo';
            const sundayNoticeHtml = isSunday
                ? `<div class="rest-recommendation" data-i18n="workouts.sunday_rest">${getT('workouts.sunday_rest', 'Recomendación: Día de descanso activo o total. 🛌')}</div>`
                : '';

            dayCard.innerHTML = `
                <div class="day-header">
                    <h3 data-i18n="day.${dayId}">${dayNameTranslated}</h3>
                </div>
                ${sundayNoticeHtml}
                <div class="table-responsive-container">
                    <div class="workouts-table-header">
                        <div class="col-workout-name" data-i18n="workouts.table.exercise">${getT('workouts.table.exercise', 'Ejercicio')}</div>
                        <div class="col-workout-muscle" data-i18n="workouts.table.muscle">${getT('workouts.table.muscle', 'Grupo Muscular')}</div>
                        <div class="col-workout-sets" data-i18n="workouts.table.sets">${getT('workouts.table.sets', 'Series')}</div>
                        <div class="col-workout-reps" data-i18n="workouts.table.reps">${getT('workouts.table.reps', 'Repeticiones')}</div>
                        <div class="col-workout-weight" data-i18n="workouts.table.weight">${getT('workouts.table.weight', 'Peso (kg)')}</div>
                        <div class="col-workout-rir" data-i18n="workouts.table.rir">${getT('workouts.table.rir', 'RIR')}</div>
                        <div class="col-workout-rest" data-i18n="workouts.table.rest">${getT('workouts.table.rest', 'Descanso')}</div>
                        <div class="col-workout-actions" data-i18n="workouts.table.actions">${getT('workouts.table.actions', 'Acciones')}</div>
                    </div>
                    <div class="routine-list" id="list-${dayId}"></div>
                </div>
            `;
            daysContainer.appendChild(dayCard);
        });

        initAllSortables();
    }

    function activateDayTab(dayId) {
        document.querySelectorAll('#routine-day-tabs .day-tab-btn').forEach(btn => {
            if (btn.getAttribute('data-target') === dayId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        document.querySelectorAll('#routine-days-container .day-tracker-card').forEach(card => {
            if (card.id === `routine-card-${dayId}`) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });
    }

    function initAllSortables() {
        if (typeof Sortable === 'undefined') return;
        days.forEach(day => {
            const listElement = document.getElementById(`list-${day}`);
            if (listElement && !listElement.dataset.sortableInitialized) {
                listElement.dataset.sortableInitialized = 'true';
                new Sortable(listElement, {
                    group: 'workouts-shared',
                    animation: 150,
                    handle: '.workout-drag-handle',
                    ghostClass: 'sortable-ghost',
                    onSort: () => {
                        saveRoutine();
                    }
                });
            }
        });
    }

    buildWorkoutsWeeklyUI();

    window.addEventListener('languageChanged', () => {
        if (window.i18n) window.i18n.updatePage();
    });

    // --- LÓGICA DEL SELECTOR DE EJERCICIOS (DESPLEGABLE CON BUSCADOR) ---
    const btnToggleAdd = document.getElementById('btn-toggle-add-exercise');
    const searchInput = document.getElementById('exercise-search-input');
    const dropdown = document.getElementById('exercise-dropdown');
    const daySelect = document.getElementById('add-exercise-day-select');

    if (daySelect) {
        daySelect.addEventListener('change', () => {
            activateDayTab(daySelect.value);
        });
    }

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
                !q || ex.name.toLowerCase().includes(q) || ex.cat.toLowerCase().includes(q) || (ex.info && ex.info.toLowerCase().includes(q)) ||
                (ex.name_en && ex.name_en.toLowerCase().includes(q)) || (ex.cat_en && ex.cat_en.toLowerCase().includes(q)) || (ex.info_en && ex.info_en.toLowerCase().includes(q))
            );

            if (matches.length === 0) {
                dropdown.classList.remove('visible');
                return;
            }

            let currentCat = '';
            matches.forEach(exercise => {
                const exerciseCatDisplay = getExerciseCat(exercise);
                if (exerciseCatDisplay !== currentCat) {
                    currentCat = exerciseCatDisplay;
                    const catLabel = document.createElement('div');
                    catLabel.className = 'exercise-dropdown-cat';
                    catLabel.textContent = currentCat;
                    dropdown.appendChild(catLabel);
                }

                const displayName = getExerciseName(exercise);
                const displayInfo = getExerciseInfo(exercise);
                const opt = document.createElement('div');
                opt.className = 'exercise-dropdown-item';
                opt.innerHTML = `<span class="exercise-item-name">${displayName}</span><span class="exercise-item-info">${displayInfo || ''}</span>`;
                opt.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                    const selectedDay = daySelect.value;

                    // Agregar el ejercicio con su grupo muscular y valores por defecto a la tabla
                    addExerciseToRoutine({
                        name: displayName,
                        muscle: exerciseCatDisplay,
                        sets: 3,
                        reps: '10-12',
                        weight: '',
                        rir: '2',
                        rest: '90s'
                    }, selectedDay, true);

                    // Activar la pestaña del día seleccionado para visualizar la adición inmediatamente
                    activateDayTab(selectedDay);

                    searchInput.value = '';
                    dropdown.classList.remove('visible');
                });
                dropdown.appendChild(opt);
            });
            dropdown.classList.add('visible');
        }
    }

    async function loadRoutine() {
        buildWorkoutsWeeklyUI();
        const uid = getActiveUid();
        const localKey = 'gym_routines_' + (uid || 'guest');

        // Renderizado inmediato desde caché local para evitar pantalla vacía al recargar
        const initialCached = localStorage.getItem(localKey) || localStorage.getItem('gym_routines_guest');
        if (initialCached) {
            try { renderRoutine(JSON.parse(initialCached)); } catch (e) { }
        }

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
                routineData[day].forEach(exerciseItem => {
                    addExerciseToRoutine(exerciseItem, day, false);
                });
            }
        });
    }

    function saveRoutine() {
        const uid = getActiveUid();
        const routineData = {};
        days.forEach(day => {
            const listElement = document.getElementById(`list-${day}`);
            if (!listElement) return;

            const exercises = [];
            listElement.querySelectorAll('.workout-row').forEach(row => {
                exercises.push({
                    name: row.querySelector('.workout-name-text')?.textContent || '',
                    muscle: row.querySelector('.workout-muscle-badge')?.textContent || '',
                    sets: row.querySelector('.workout-sets')?.value || '',
                    reps: row.querySelector('.workout-reps')?.value || '',
                    weight: row.querySelector('.workout-weight')?.value || '',
                    rir: row.querySelector('.workout-rir')?.value || '',
                    rest: row.querySelector('.workout-rest')?.value || ''
                });
            });
            routineData[day] = exercises;
        });

        const localKey = 'gym_routines_' + (uid || 'guest');
        localStorage.setItem(localKey, JSON.stringify(routineData));
        localStorage.setItem('gym_routines_guest', JSON.stringify(routineData));

        if (routineSaveTimeout) clearTimeout(routineSaveTimeout);
        routineSaveTimeout = setTimeout(() => {
            if (uid && window.db) {
                db.collection('users').doc(uid).collection('routines').doc('data').set(routineData)
                    .catch(err => console.warn("Firestore routine save error:", err));
            }
        }, 500);
    }

    function addExerciseToRoutine(data, day, save = true) {
        buildWorkoutsWeeklyUI();
        const listElement = document.getElementById(`list-${day}`);
        if (!listElement) return;

        // Normalizar estructura de datos (compatibilidad con strings viejos u objetos nuevos)
        let exerciseObj = {
            name: '',
            muscle: '',
            sets: 3,
            reps: '10-12',
            weight: '',
            rir: '2',
            rest: '90s'
        };

        if (typeof data === 'string') {
            const match = data.match(/^(.*?)(?:\s*\((.*?)\))?$/);
            if (match) {
                exerciseObj.name = match[1].trim();
                exerciseObj.muscle = match[2] ? match[2].trim() : '';
            } else {
                exerciseObj.name = data;
            }
        } else if (typeof data === 'object' && data !== null) {
            exerciseObj = Object.assign(exerciseObj, data);
        }

        const getT = (key, fallback) => (window.i18n ? window.i18n.t(key, fallback) : fallback);
        const delTitle = getT('workouts.btn.delete', 'Eliminar');

        const row = document.createElement('div');
        row.className = 'workout-row';

        row.innerHTML = `
            <div class="workout-name-cell">
                <span class="workout-drag-handle" title="Arrastrar para reordenar">⋮⋮</span>
                <span class="workout-name-text">${exerciseObj.name || ''}</span>
            </div>
            <div class="workout-muscle-cell">
                <span class="workout-muscle-badge">${exerciseObj.muscle || '-'}</span>
            </div>
            <div>
                <input type="number" class="workout-input workout-sets" min="1" max="99" placeholder="3" value="${exerciseObj.sets !== undefined ? exerciseObj.sets : 3}" title="Series">
            </div>
            <div>
                <input type="text" class="workout-input workout-reps" placeholder="10-12" value="${exerciseObj.reps || '10-12'}" title="Repeticiones">
            </div>
            <div>
                <input type="number" step="0.5" class="workout-input workout-weight" min="0" placeholder="kg" value="${exerciseObj.weight !== undefined ? exerciseObj.weight : ''}" title="Peso en kg">
            </div>
            <div>
                <input type="text" class="workout-input workout-rir" placeholder="2" value="${exerciseObj.rir !== undefined ? exerciseObj.rir : '2'}" title="RIR (Repeticiones en reserva)">
            </div>
            <div>
                <input type="text" class="workout-input workout-rest" placeholder="90s" value="${exerciseObj.rest || '90s'}" title="Tiempo de descanso">
            </div>
            <div>
                <button type="button" class="btn-del-workout" title="${delTitle}">🗑️</button>
            </div>
        `;

        // Eventos para auto-guardar al editar cualquier celda
        row.querySelectorAll('.workout-input').forEach(input => {
            input.addEventListener('input', () => {
                saveRoutine();
            });
            input.addEventListener('change', () => {
                saveRoutine();
            });
        });

        // Evento para eliminar fila
        row.querySelector('.btn-del-workout').addEventListener('click', () => {
            row.style.opacity = '0';
            setTimeout(() => {
                row.remove();
                saveRoutine();
            }, 180);
        });

        listElement.appendChild(row);

        if (save) {
            saveRoutine();
        }
    }

    // Cargar datos inmediatamente desde caché local y sincronizar con Firestore cuando auth esté listo
    loadRoutine();
    if (!window._authReady) {
        window.addEventListener('authReady', () => {
            loadRoutine();
        }, { once: true });
    }
})();
