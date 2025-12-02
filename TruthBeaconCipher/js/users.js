
// Масив користувачів згідно таблиці
// login = "Логін (назва комп'ютера)", password = "Пароль"

const USERS = [
    // Сервер, адміністратор, керівництво
    { room: "Серверна кімната", login: "serverroom", password: "18SERVERroom46" },
    { room: "Системний адміністратор", login: "system", password: "administrator22" },
    { room: "Директор", login: "director", password: "Boss001" },
    { room: "Секретар", login: "secretarx", password: "Secr1001" },
    { room: "Начальник студії", login: "studio", password: "TruthBeacon" },

    // Головні спеціалісти
    { room: "Головний інженер", login: "genural01", password: "ce404" },
    { room: "Головний редактор", login: "genural02", password: "eic587" },
    { room: "Режисер монтажу", login: "genural03", password: "ed178" },
    { room: "Режисер телебачення", login: "genural04", password: "td935" },

    // Відділ кадрів
    { room: "Начальник відділу кадрів", login: "chr0", password: "hr254" },
    { room: "Відділ кадрів", login: "hr01", password: "hr689" },
    { room: "Відділ кадрів", login: "hr02", password: "hr027" },
    { room: "Відділ кадрів", login: "hr03", password: "hr113" },

    // Відділ роботи з громадою
    { room: "Начальник відділу роботи з громадою", login: "cpr", password: "pr472" },
    { room: "Відділ роботи з громадою", login: "pr01", password: "pr614" },
    { room: "Відділ роботи з громадою", login: "pr02", password: "pr327" },
    { room: "Відділ роботи з громадою", login: "pr03", password: "pr502" },

    // Відділ охорони
    { room: "Відділ охорони", login: "so01", password: "so987" },
    { room: "Відділ охорони", login: "so02", password: "so641" },
    { room: "Відділ охорони", login: "so03", password: "so506" },
    { room: "Відділ охорони", login: "so04", password: "so683" },

    // Юридичний відділ
    { room: "Начальник юридичного відділу", login: "Gl", password: "1941" },
    { room: "Юридичний відділ", login: "101", password: "1614" },
    { room: "Юридичний відділ", login: "102", password: "1598" },
    { room: "Юридичний відділ", login: "103", password: "1448" },

    // Бухгалтерія
    { room: "Головний бухгалтер", login: "sa", password: "a093" },
    { room: "Бухгалтерія", login: "a01", password: "a790" },
    { room: "Бухгалтерія", login: "a02", password: "a201" },
    { room: "Бухгалтерія", login: "a03", password: "a710" },

    // Архіваріус
    { room: "Архіваріус", login: "ar01", password: "ar098" },
    { room: "Архіваріус", login: "ar02", password: "ar570" },

    // Технічний відділ
    { room: "Технічний відділ", login: "to01", password: "to357" },
    { room: "Технічний відділ", login: "to02", password: "to987" },

    // IT-відділ
    { room: "IT-спеціаліст", login: "it01", password: "it024" },
    { room: "IT-спеціаліст", login: "it02", password: "it934" },

    // Кореспонденти
    { room: "Кореспондент", login: "j01", password: "j457" },
    { room: "Кореспондент", login: "j02", password: "j930" },
    { room: "Кореспондент", login: "j03", password: "j191" },
    { room: "Кореспондент", login: "j04", password: "j496" },
    { room: "Кореспондент", login: "j05", password: "j571" },
    { room: "Кореспондент", login: "j06", password: "j630" },

    // Монтажники
    { room: "Монтажер", login: "ed01", password: "ed640" },
    { room: "Монтажер", login: "ed02", password: "ed509" },
    { room: "Монтажер", login: "ed03", password: "ed749" },
    { room: "Монтажер", login: "ed04", password: "ed617" },

    // Оператори
    { room: "Оператор", login: "op01", password: "op697" },
    { room: "Оператор", login: "op02", password: "op019" },
    { room: "Оператор", login: "op03", password: "op380" },
    { room: "Оператор", login: "op04", password: "op770" },
    { room: "Оператор", login: "op05", password: "op188" },
    { room: "Оператор", login: "op06", password: "op654" }
];

// Пошук користувача
function findUser(login, password) {
    return USERS.find(
        u => u.login.toLowerCase() === login.toLowerCase() && u.password === password
    ) || null;
}
