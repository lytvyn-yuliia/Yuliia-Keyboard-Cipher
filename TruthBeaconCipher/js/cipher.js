
// 1. Таблиця пар "українська літера - символ англійської розкладки"
const KEYBOARD_PAIRS = [
    // Верхній ряд (частково – тільки де є кирилиця)
    // Літери (ряд QWERTY)
    ['й', 'q'],
    ['ц', 'w'],
    ['у', 'e'],
    ['к', 'r'],
    ['е', 't'],
    ['н', 'y'],
    ['г', 'u'],
    ['ш', 'i'],
    ['щ', 'o'],
    ['з', 'p'],
    ['х', '['],
    ['ї', ']'],

    // Середній ряд (ASDF...)
    ['ф', 'a'],
    ['і', 's'],      // на S у нас "i"
    ['в', 'd'],
    ['а', 'f'],
    ['п', 'g'],
    ['р', 'h'],
    ['о', 'j'],
    ['л', 'k'],
    ['д', 'l'],
    ['ж', ';'],
    ['є', '\''],
    ['ё', '`'],

    // Нижній ряд (ZXCV...)
    ['я', 'z'],
    ['ч', 'x'],
    ['с', 'c'],
    ['м', 'v'],
    ['и', 'b'],
    ['т', 'n'],
    ['ь', 'm'],
    ['б', ','],
    ['ю', '>'],
    ['.', '/']       // крапка на клавіші зі слешем
];

// Створюємо мапу, яка працює в обидва боки (involution)
const keyboardMap = {};
KEYBOARD_PAIRS.forEach(([ua, en]) => {
    keyboardMap[ua] = en;
    keyboardMap[en] = ua;
    // Підтримка великих літер
    keyboardMap[ua.toUpperCase()] = en.toUpperCase();
    keyboardMap[en.toUpperCase()] = ua.toUpperCase();
});

// Функція клавіатурної заміни
function applyKeyboardMapping(text) {
    let result = "";
    for (let ch of text) {
        result += keyboardMap[ch] ?? ch;
    }
    return result;
}

// 2. Ключовий символьний зсув у просторі Юнікоду
// Використовуємо простий, але досить сильний варіант "Vigenere по charCode"

const UNICODE_MOD = 65535;

// шифрування
function yuliiaEncrypt(plainText, key) {
    if (!key || key.length === 0) return plainText;

    // 1) Клавіатурна заміна
    const mapped = applyKeyboardMapping(plainText);

    // 2) Ключовий зсув
    let result = "";
    for (let i = 0; i < mapped.length; i++) {
        const ch = mapped.charCodeAt(i);
        const k = key.charCodeAt(i % key.length);
        const encCode = (ch + k) % UNICODE_MOD;
        result += String.fromCharCode(encCode);
    }
    return result;
}

// дешифрування
function yuliiaDecrypt(cipherText, key) {
    if (!key || key.length === 0) return cipherText;

    // 1) Зворотній зсув
    let tmp = "";
    for (let i = 0; i < cipherText.length; i++) {
        const ch = cipherText.charCodeAt(i);
        const k = key.charCodeAt(i % key.length);
        let decCode = (ch - k);
        while (decCode < 0) decCode += UNICODE_MOD;
        decCode = decCode % UNICODE_MOD;
        tmp += String.fromCharCode(decCode);
    }

    // 2) Та сама клавіатурна заміна (оскільки вона симетрична)
    const original = applyKeyboardMapping(tmp);
    return original;
}
