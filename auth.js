
/* FRONTEND-ONLY ACCOUNT DEMO. Passwords are PBKDF2 hashes, never stored as plain text. */
(() => {
    const USERS_KEY = "nextshop-users";
    const SESSION_KEY = "nextshop-current-user";
    const overlay = document.getElementById("authOverlay");
    const panel = document.getElementById("authPanel");
    const entry = document.getElementById("authEntry");
    const languageSelect = document.getElementById("languageSelect");
    if (!overlay || !panel || !entry) return;

    const copy = {
        uz: {
            account:"Kirish / Ro‘yxatdan o‘tish", profile:"Profil", register:"Ro‘yxatdan o‘tish", login:"Kirish",
            welcome:"Next Shop AI hisobingiz", subtitle:"Hisobingizga kiring yoki yangi hisob yarating.",
            fullName:"Ism va familiya", email:"Email manzil", password:"Parol", confirm:"Parolni tasdiqlang",
            create:"Hisob yaratish", signIn:"Kirish", haveAccount:"Hisobingiz bormi?", noAccount:"Hisobingiz yo‘qmi?",
            logout:"Hisobdan chiqish", edit:"Profilni tahrirlash", save:"Saqlash", cancel:"Bekor qilish",
            hello:"Xush kelibsiz!", invalid:"Email yoki parol noto‘g‘ri.", exists:"Bu email bilan hisob mavjud.",
            mismatch:"Parollar mos kelmadi.", weak:"Parol kamida 8 ta belgidan iborat bo‘lsin.",
            required:"Barcha maydonlarni to‘ldiring.", registered:"Hisob muvaffaqiyatli yaratildi.",
            saved:"Profil yangilandi.", loggedOut:"Hisobdan chiqdingiz.", emailUsed:"Bu email boshqa hisobda ishlatilgan.",
            profileTitle:"Shaxsiy profilingiz", security:"Bu demo hisob faqat ushbu brauzerda saqlanadi.",
            close:"Yopish", nameError:"Ism va familiyani kiriting.", emailError:"To‘g‘ri email kiriting."
        },
        ru: {
            account:"Войти / Регистрация", profile:"Профиль", register:"Регистрация", login:"Войти",
            welcome:"Аккаунт Next Shop AI", subtitle:"Войдите в аккаунт или создайте новый.",
            fullName:"Имя и фамилия", email:"Электронная почта", password:"Пароль", confirm:"Подтвердите пароль",
            create:"Создать аккаунт", signIn:"Войти", haveAccount:"Уже есть аккаунт?", noAccount:"Нет аккаунта?",
            logout:"Выйти из аккаунта", edit:"Редактировать профиль", save:"Сохранить", cancel:"Отмена",
            hello:"Добро пожаловать!", invalid:"Неверная почта или пароль.", exists:"Аккаунт с этой почтой уже существует.",
            mismatch:"Пароли не совпадают.", weak:"Пароль должен содержать не менее 8 символов.",
            required:"Заполните все поля.", registered:"Аккаунт успешно создан.",
            saved:"Профиль обновлён.", loggedOut:"Вы вышли из аккаунта.", emailUsed:"Эта почта уже используется.",
            profileTitle:"Ваш профиль", security:"Демо-аккаунт хранится только в этом браузере.",
            close:"Закрыть", nameError:"Введите имя и фамилию.", emailError:"Введите корректную почту."
        }
    };
    let view = "login";
    let editing = false;
    let currentLanguage = languageSelect?.value || localStorage.getItem("nextshop-language") || "uz";
    const t = key => (copy[currentLanguage] || copy.uz)[key] || key;
    const getUsers = () => {
        try { const value = JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); return Array.isArray(value) ? value : []; }
        catch { return []; }
    };
    const setUsers = users => localStorage.setItem(USERS_KEY, JSON.stringify(users));
    const getCurrentUser = () => {
        const id = localStorage.getItem(SESSION_KEY);
        return getUsers().find(user => user.id === id) || null;
    };
    const initials = name => (name || "?").trim().split(/\s+/).slice(0,2).map(part => part[0] || "").join("").toUpperCase();
    const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
    const showMessage = (message, type="error") => {
        const box = panel.querySelector(".auth-message");
        if (!box) return;
        box.textContent = message;
        box.className = "auth-message show " + type;
    };
    const hideMessage = () => {
        const box = panel.querySelector(".auth-message");
        if (box) box.className = "auth-message";
    };
    const open = nextView => {
        view = nextView || (getCurrentUser() ? "profile" : "login");
        editing = false;
        render();
        overlay.classList.add("is-open");
        document.body.style.overflow = "hidden";
        panel.querySelector("input")?.focus();
    };
    const close = () => {
        overlay.classList.remove("is-open");
        document.body.style.overflow = "";
    };
    const avatar = name => '<div class="profile-avatar" aria-hidden="true">' + escapeHtml(initials(name)) + '</div>';

    async function hashPassword(password, salt) {
        if (!window.crypto?.subtle) throw new Error("SECURE_CRYPTO_UNAVAILABLE");
        const encoder = new TextEncoder();
        const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
        const bits = await crypto.subtle.deriveBits({name:"PBKDF2",salt:encoder.encode(salt),iterations:150000,hash:"SHA-256"},key,256);
        return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2,"0")).join("");
    }
    function renderEntry() {
        const user = getCurrentUser();
        entry.innerHTML = user
            ? '<button class="profile-trigger" type="button" id="profileTrigger">' + avatar(user.name) + '<span>' + escapeHtml(user.name.split(/\s+/)[0]) + '</span></button>'
            : '<button class="auth-open-btn" type="button" id="authOpen">' + t("account") + '</button>';
        entry.querySelector("#authOpen")?.addEventListener("click", () => open("login"));
        entry.querySelector("#profileTrigger")?.addEventListener("click", () => open("profile"));
    }
    function render() {
        const user = getCurrentUser();
        let body = "";
        if (view === "profile" && user) {
            body = '<div class="auth-brand">NEXT SHOP AI</div><h2>' + t("profileTitle") + '</h2>' +
                '<div class="profile-summary">' + avatar(user.name) + '<div><strong>' + escapeHtml(user.name) + '</strong><p>' + escapeHtml(user.email) + '</p></div></div>' +
                (editing ? '<form class="auth-form" id="profileForm"><div class="auth-field"><label for="profileName">' + t("fullName") + '</label><input id="profileName" name="name" required maxlength="70" value="' + escapeHtml(user.name) + '"></div><div class="auth-field"><label for="profileEmail">' + t("email") + '</label><input id="profileEmail" name="email" type="email" required maxlength="120" value="' + escapeHtml(user.email) + '"></div><div class="auth-message"></div><button class="auth-submit" type="submit">' + t("save") + '</button><button class="auth-secondary" type="button" id="cancelEdit">' + t("cancel") + '</button></form>'
                : '<p class="auth-subtitle">' + t("security") + '</p><div class="profile-actions"><button class="auth-secondary" type="button" id="editProfile">' + t("edit") + '</button><button class="auth-secondary danger" type="button" id="logout">' + t("logout") + '</button></div>');
        } else {
            const isRegister = view === "register";
            body = '<div class="auth-brand">NEXT SHOP AI</div><h2>' + t("welcome") + '</h2><p class="auth-subtitle">' + t("subtitle") + '</p>' +
                '<div class="auth-tabs"><button class="auth-tab ' + (isRegister ? "" : "active") + '" type="button" data-view="login">' + t("login") + '</button><button class="auth-tab ' + (isRegister ? "active" : "") + '" type="button" data-view="register">' + t("register") + '</button></div>' +
                '<form class="auth-form" id="authForm">' +
                (isRegister ? '<div class="auth-field"><label for="authName">' + t("fullName") + '</label><input id="authName" name="name" autocomplete="name" required maxlength="70"></div>' : '') +
                '<div class="auth-field"><label for="authEmail">' + t("email") + '</label><input id="authEmail" name="email" type="email" autocomplete="email" required maxlength="120"></div>' +
                '<div class="auth-field"><label for="authPassword">' + t("password") + '</label><input id="authPassword" name="password" type="password" autocomplete="' + (isRegister ? "new-password" : "current-password") + '" minlength="8" required></div>' +
                (isRegister ? '<div class="auth-field"><label for="authConfirm">' + t("confirm") + '</label><input id="authConfirm" name="confirm" type="password" autocomplete="new-password" minlength="8" required></div>' : '') +
                '<div class="auth-message"></div><button class="auth-submit" type="submit">' + (isRegister ? t("create") : t("signIn")) + '</button></form>' +
                '<p class="auth-switch">' + (isRegister ? t("haveAccount") + ' <button class="auth-link" type="button" data-view="login">' + t("login") + '</button>' : t("noAccount") + ' <button class="auth-link" type="button" data-view="register">' + t("register") + '</button>') + '</p>';
        }
        panel.innerHTML = '<button class="auth-close" type="button" id="authClose" aria-label="' + t("close") + '">×</button>' + body;
        panel.querySelector("#authClose").addEventListener("click", close);
        panel.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => { view = button.dataset.view; render(); }));
        panel.querySelector("#authForm")?.addEventListener("submit", handleAuth);
        panel.querySelector("#editProfile")?.addEventListener("click", () => { editing = true; render(); });
        panel.querySelector("#cancelEdit")?.addEventListener("click", () => { editing = false; render(); });
        panel.querySelector("#profileForm")?.addEventListener("submit", saveProfile);
        panel.querySelector("#logout")?.addEventListener("click", () => {
            localStorage.removeItem(SESSION_KEY); view = "login"; close(); renderEntry();
        });
    }
    async function handleAuth(event) {
        event.preventDefault();
        hideMessage();
        const data = new FormData(event.currentTarget);
        const email = String(data.get("email") || "").trim().toLowerCase();
        const password = String(data.get("password") || "");
        if (!email || !password) return showMessage(t("required"));
        try {
            if (view === "register") {
                const name = String(data.get("name") || "").trim();
                const confirm = String(data.get("confirm") || "");
                if (!name || !email.includes("@")) return showMessage(!name ? t("nameError") : t("emailError"));
                if (password.length < 8) return showMessage(t("weak"));
                if (password !== confirm) return showMessage(t("mismatch"));
                const users = getUsers();
                if (users.some(user => user.email === email)) return showMessage(t("exists"));
                const salt = crypto.randomUUID();
                const passwordHash = await hashPassword(password, salt);
                const user = {id:crypto.randomUUID(),name,email,salt,passwordHash,createdAt:new Date().toISOString()};
                users.push(user); setUsers(users); localStorage.setItem(SESSION_KEY,user.id);
                view = "profile"; renderEntry(); render(); showMessage(t("registered"),"success");
            } else {
                const user = getUsers().find(item => item.email === email);
                if (!user || await hashPassword(password,user.salt) !== user.passwordHash) return showMessage(t("invalid"));
                localStorage.setItem(SESSION_KEY,user.id); view = "profile"; renderEntry(); render();
            }
        } catch (error) {
            showMessage(error.message === "SECURE_CRYPTO_UNAVAILABLE" ? "Secure password hashing is unavailable in this browser context. Open the site over HTTPS." : t("required"));
        }
    }
    function saveProfile(event) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = String(data.get("name") || "").trim();
        const email = String(data.get("email") || "").trim().toLowerCase();
        const users = getUsers();
        const user = getCurrentUser();
        if (!user) return;
        if (!name || !email.includes("@")) return showMessage(!name ? t("nameError") : t("emailError"));
        if (users.some(item => item.id !== user.id && item.email === email)) return showMessage(t("emailUsed"));
        const updated = users.map(item => item.id === user.id ? {...item,name,email} : item);
        setUsers(updated); renderEntry(); render(); showMessage(t("saved"),"success");
    }
    document.getElementById("authEntry").addEventListener("click", event => {
        if (event.target.closest("#authOpen")) open("login");
        if (event.target.closest("#profileTrigger")) open("profile");
    });
    overlay.addEventListener("click", event => { if (event.target === overlay) close(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape" && overlay.classList.contains("is-open")) close(); });
    languageSelect?.addEventListener("change", event => {
        currentLanguage = event.target.value === "ru" ? "ru" : "uz";
        renderEntry();
        if (overlay.classList.contains("is-open")) render();
    });
    renderEntry();
})();
