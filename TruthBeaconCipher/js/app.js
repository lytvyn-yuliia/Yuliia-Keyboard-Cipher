let currentLang = "uk";
let currentUser = null;

// Елементи DOM
const loginScreen = document.getElementById("loginScreen");
const cipherScreen = document.getElementById("cipherScreen");

const loginTitle = document.getElementById("loginTitle");
const loginSubtitle = document.getElementById("loginSubtitle");
const loginLabel = document.getElementById("loginLabel");
const passwordLabel = document.getElementById("passwordLabel");
const loginButton = document.getElementById("loginButton");
const loginError = document.getElementById("loginError");

const cipherTitle = document.getElementById("cipherTitle");
const welcomeText = document.getElementById("welcomeText");
const keyLabel = document.getElementById("keyLabel");
const textLabel = document.getElementById("textLabel");
const fileLabel = document.getElementById("fileLabel");
const encryptButton = document.getElementById("encryptButton");
const decryptButton = document.getElementById("decryptButton");
const saveButton = document.getElementById("saveButton");
const resultLabel = document.getElementById("resultLabel");
const logoutButton = document.getElementById("logoutButton");
const fileNameSpan = document.getElementById("fileName");

const loginInput = document.getElementById("loginInput");
const passwordInput = document.getElementById("passwordInput");
const keyInput = document.getElementById("keyInput");
const textInput = document.getElementById("textInput");
const resultOutput = document.getElementById("resultOutput");
const fileInput = document.getElementById("fileInput");
const languageSelect = document.getElementById("languageSelect");

function applyLanguage() {
    const t = I18N[currentLang];

    loginTitle.textContent = t.loginTitle;
    loginSubtitle.textContent = t.loginSubtitle;
    loginLabel.textContent = t.loginLabel;
    passwordLabel.textContent = t.passwordLabel;
    loginButton.textContent = t.loginButton;

    cipherTitle.textContent = t.cipherTitle;
    if (currentUser) {
        welcomeText.textContent = t.welcomeText(currentUser.room);
    }
    keyLabel.textContent = t.keyLabel;
    textLabel.textContent = t.textLabel;
    fileLabel.textContent = t.fileLabel;
    encryptButton.textContent = t.encryptButton;
    decryptButton.textContent = t.decryptButton;
    saveButton.textContent = t.saveButton;
    resultLabel.textContent = t.resultLabel;
    logoutButton.textContent = t.logoutButton;

    if (!fileInput.files.length) {
        fileNameSpan.textContent = t.noFile;
    }
}

// Зміна мови
languageSelect.addEventListener("change", () => {
    currentLang = languageSelect.value;
    applyLanguage();
});

// Обробка логіну
loginButton.addEventListener("click", () => {
    const login = loginInput.value.trim();
    const password = passwordInput.value;

    const user = findUser(login, password);
    if (!user) {
        loginError.textContent = I18N[currentLang].loginError;
        return;
    }

    // Успіх
    currentUser = user;
    loginError.textContent = "";
    loginInput.value = "";
    passwordInput.value = "";

    loginScreen.classList.add("hidden");
    cipherScreen.classList.remove("hidden");

    welcomeText.textContent = I18N[currentLang].welcomeText(user.room);
});

// Вихід
logoutButton.addEventListener("click", () => {
    currentUser = null;
    cipherScreen.classList.add("hidden");
    loginScreen.classList.remove("hidden");
    resultOutput.value = "";
    textInput.value = "";
    keyInput.value = "";
});

// Обробка файлу
fileInput.addEventListener("change", () => {
    const t = I18N[currentLang];
    if (!fileInput.files.length) {
        fileNameSpan.textContent = t.noFile;
        return;
    }
    const file = fileInput.files[0];
    fileNameSpan.textContent = file.name;

    const reader = new FileReader();
    reader.onload = function (e) {
        textInput.value = e.target.result;
    };
    reader.readAsText(file, "utf-8");
});

// Кнопка "Зашифрувати"
encryptButton.addEventListener("click", () => {
    const key = keyInput.value;
    const text = textInput.value;
    const t = I18N[currentLang];

    if (!key || key.length < 5) {
        alert(t.keyError);
        return;
    }
    if (!text || text.length === 0) {
        alert(t.textError);
        return;
    }

    const cipher = yuliiaEncrypt(text, key);
    resultOutput.value = cipher;
});

// Кнопка "Розшифрувати"
decryptButton.addEventListener("click", () => {
    const key = keyInput.value;
    const text = textInput.value;
    const t = I18N[currentLang];

    if (!key || key.length < 5) {
        alert(t.keyError);
        return;
    }
    if (!text || text.length === 0) {
        alert(t.textError);
        return;
    }

    const plain = yuliiaDecrypt(text, key);
    resultOutput.value = plain;
});

// Зберегти результат у файл
saveButton.addEventListener("click", () => {
    const content = resultOutput.value;
    if (!content) return;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "cipher.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Стартова мова
applyLanguage();
