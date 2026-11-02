(function () {
    "use strict";

    var languageKey = "gophish_ui_language";
    var themeKey = "gophish_ui_theme";
    var translating = false;
    var observer;

    var fa = {
        "Dashboard": "داشبورد",
        "Campaigns": "کمپین‌ها",
        "Users & Groups": "کاربران و گروه‌ها",
        "Email Templates": "قالب‌های ایمیل",
        "Landing Pages": "صفحات فرود",
        "Sending Profiles": "پروفایل‌های ارسال",
        "Account Settings": "تنظیمات حساب",
        "User Management": "مدیریت کاربران",
        "Webhooks": "وب‌هوک‌ها",
        "User Guide": "راهنمای کاربر",
        "API Documentation": "مستندات API",
        "Admin": "مدیر",
        "Login": "ورود",
        "Please sign in": "ورود به پنل مدیریت",
        "Sign in": "ورود",
        "Username": "نام کاربری",
        "Password": "رمز عبور",
        "Settings": "تنظیمات",
        "UI Settings": "تنظیمات رابط کاربری",
        "Reporting Settings": "تنظیمات گزارش‌دهی",
        "Appearance": "ظاهر و زبان",
        "Personalize the language and color theme of your dashboard.": "زبان و تم رنگی داشبورد را مطابق سلیقه خود تنظیم کنید.",
        "Interface language": "زبان رابط کاربری",
        "Color theme": "تم رنگی",
        "Light": "روشن",
        "Dark": "تیره",
        "System default": "مطابق سیستم",
        "Your preferences are saved automatically on this device.": "تنظیمات شما به‌صورت خودکار روی این دستگاه ذخیره می‌شود.",
        "Gophish version": "نسخه Gophish",
        "API Key:": "کلید API:",
        "Reset": "بازنشانی",
        "Username:": "نام کاربری:",
        "Old Password:": "رمز فعلی:",
        "New Password:": "رمز جدید:",
        "Confirm New Password:": "تکرار رمز جدید:",
        "Save": "ذخیره",
        "Show campaign results map": "نمایش نقشه نتایج کمپین",
        "Recent Campaigns": "کمپین‌های اخیر",
        "View All": "مشاهده همه",
        "Name": "نام",
        "Name:": "نام:",
        "Created Date": "تاریخ ایجاد",
        "Modified Date": "تاریخ ویرایش",
        "Last Modified Date": "آخرین ویرایش",
        "Status": "وضعیت",
        "Details": "جزئیات",
        "Results": "نتایج",
        "Raw Events": "رویدادهای خام",
        "Targets Map": "نقشه اهداف",
        "Result ID": "شناسه نتیجه",
        "First Name": "نام",
        "Last Name": "نام خانوادگی",
        "Email": "ایمیل",
        "Position": "سمت",
        "Reported": "گزارش‌شده",
        "New Campaign": "کمپین جدید",
        "Active Campaigns": "کمپین‌های فعال",
        "Archived Campaigns": "کمپین‌های بایگانی‌شده",
        "Email Template:": "قالب ایمیل:",
        "Landing Page:": "صفحه فرود:",
        "Launch Date": "زمان شروع",
        "Sending Profile:": "پروفایل ارسال:",
        "Groups:": "گروه‌ها:",
        "Launch Campaign": "اجرای کمپین",
        "New Group": "گروه جدید",
        "# of Members": "تعداد اعضا",
        "Group name": "نام گروه",
        "Download CSV Template": "دانلود قالب CSV",
        "Add": "افزودن",
        "Close": "بستن",
        "Save changes": "ذخیره تغییرات",
        "New Template": "قالب جدید",
        "Envelope Sender:": "فرستنده نمایشی:",
        "Subject:": "موضوع:",
        "Text": "متن",
        "Add Tracking Image": "افزودن تصویر رهگیری",
        "Save Template": "ذخیره قالب",
        "Import Email": "واردکردن ایمیل",
        "Email Content:": "محتوای ایمیل:",
        "Change Links to Point to Landing Page": "تغییر لینک‌ها به صفحه فرود",
        "Import": "واردکردن",
        "New Page": "صفحه جدید",
        "New Landing Page": "صفحه فرود جدید",
        "Capture Submitted Data": "ثبت داده‌های ارسال‌شده",
        "Capture Passwords": "ثبت رمزهای عبور",
        "Redirect to:": "انتقال به:",
        "Save Page": "ذخیره صفحه",
        "Import Site": "واردکردن سایت",
        "New Profile": "پروفایل جدید",
        "New Sending Profile": "پروفایل ارسال جدید",
        "Interface Type": "نوع رابط",
        "Interface Type:": "نوع رابط:",
        "SMTP From:": "فرستنده SMTP:",
        "Host:": "میزبان:",
        "Email Headers:": "هدرهای ایمیل:",
        "Header": "هدر",
        "Value": "مقدار",
        "Send Test Email": "ارسال ایمیل آزمایشی",
        "Save Profile": "ذخیره پروفایل",
        "Send Test Email to:": "ارسال ایمیل آزمایشی به:",
        "Send": "ارسال",
        "Cancel": "انصراف",
        "New User": "کاربر جدید",
        "Role": "نقش",
        "Role:": "نقش:",
        "Last Login": "آخرین ورود",
        "Confirm Password:": "تکرار رمز:",
        "Require the user to set a new password": "کاربر باید رمز جدید تعیین کند",
        "Account Locked": "حساب قفل شده",
        "User": "کاربر",
        "New Webhook": "وب‌هوک جدید",
        "Title": "عنوان",
        "Is active": "فعال است",
        "Add or Edit Webhook": "افزودن یا ویرایش وب‌هوک",
        "Secret:": "کلید محرمانه:",
        "Save Password": "ذخیره رمز",
        "Reset Your Password": "تغییر رمز عبور",
        "Enable Email Account Monitoring": "فعال‌سازی پایش حساب ایمیل",
        "IMAP Host:": "میزبان IMAP:",
        "IMAP Port:": "درگاه IMAP:",
        "IMAP Username:": "نام کاربری IMAP:",
        "IMAP Password:": "رمز IMAP:",
        "Use TLS:": "استفاده از TLS:",
        "Folder:": "پوشه:",
        "Polling frequency:": "تناوب بررسی:",
        "Restrict to domain:": "محدود به دامنه:",
        "Ignore Certificate Errors:": "نادیده‌گرفتن خطاهای گواهی:",
        "Delete campaigns emails:": "حذف ایمیل‌های کمپین:",
        "Last succesful login:": "آخرین ورود موفق:",
        "Advanced Settings": "تنظیمات پیشرفته",
        "Test Settings": "آزمایش تنظیمات",
        "No campaigns created yet. Let's create one!": "هنوز کمپینی ساخته نشده است؛ اولین کمپین را ایجاد کنید.",
        "No campaigns found.": "کمپینی پیدا نشد.",
        "No groups found.": "گروهی پیدا نشد.",
        "No templates found.": "قالبی پیدا نشد.",
        "No pages found.": "صفحه‌ای پیدا نشد.",
        "No profiles found.": "پروفایلی پیدا نشد."
    };

    var reverse = {};
    Object.keys(fa).forEach(function (key) { reverse[fa[key]] = key; });

    var placeholderFa = {
        "Username": "نام کاربری",
        "Password": "رمز عبور",
        "Confirm Password": "تکرار رمز عبور",
        "First Name": "نام",
        "Last Name": "نام خانوادگی",
        "Email": "ایمیل",
        "Position": "سمت",
        "Campaign name": "نام کمپین",
        "Group name": "نام گروه",
        "Template name": "نام قالب",
        "Page name": "نام صفحه",
        "Profile name": "نام پروفایل",
        "Email Subject": "موضوع ایمیل",
        "Plaintext": "متن ساده",
        "Raw Email Source": "منبع خام ایمیل",
        "Checking...": "در حال بررسی..."
    };
    var placeholderReverse = {};
    Object.keys(placeholderFa).forEach(function (key) { placeholderReverse[placeholderFa[key]] = key; });

    function storedLanguage() {
        return localStorage.getItem(languageKey) || "en";
    }

    function storedTheme() {
        return localStorage.getItem(themeKey) || "light";
    }

    function resolvedTheme(theme) {
        if (theme !== "system") return theme;
        return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    function applyTheme(theme, persist) {
        if (["light", "dark", "system"].indexOf(theme) === -1) theme = "light";
        if (persist !== false) localStorage.setItem(themeKey, theme);
        document.documentElement.setAttribute("data-theme", resolvedTheme(theme));
        document.querySelectorAll("[data-ui-theme]").forEach(function (control) { control.value = theme; });
        document.querySelectorAll("[data-ui-theme-toggle] i").forEach(function (icon) {
            icon.className = resolvedTheme(theme) === "dark" ? "fa fa-sun-o" : "fa fa-moon-o";
        });
    }

    function replaceTextNode(node, language) {
        var value = node.nodeValue;
        var trimmed = value.trim();
        if (!trimmed) return;
        var translated = language === "fa" ? fa[trimmed] : reverse[trimmed];
        if (translated) node.nodeValue = value.replace(trimmed, translated);
    }

    function translateElement(root, language) {
        if (!root || translating) return;
        translating = true;
        if (observer) observer.disconnect();

        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode: function (node) {
                var parent = node.parentNode;
                if (!parent || /^(SCRIPT|STYLE|TEXTAREA|CODE)$/i.test(parent.nodeName)) return NodeFilter.FILTER_REJECT;
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        var nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(function (node) { replaceTextNode(node, language); });

        var placeholders = language === "fa" ? placeholderFa : placeholderReverse;
        root.querySelectorAll("[placeholder]").forEach(function (element) {
            var value = element.getAttribute("placeholder");
            if (placeholders[value]) element.setAttribute("placeholder", placeholders[value]);
        });

        root.querySelectorAll("[data-i18n]").forEach(function (element) {
            var key = element.getAttribute("data-i18n");
            var english = {
                appearance: "Appearance",
                appearance_description: "Personalize the language and color theme of your dashboard.",
                interface_language: "Interface language",
                color_theme: "Color theme",
                light_theme: "Light",
                dark_theme: "Dark",
                system_theme: "System default",
                preferences_saved_automatically: "Your preferences are saved automatically on this device."
            }[key];
            if (english) element.textContent = language === "fa" ? fa[english] : english;
        });

        translating = false;
        startObserver();
    }

    function applyLanguage(language, persist) {
        if (["en", "fa"].indexOf(language) === -1) language = "en";
        if (persist !== false) localStorage.setItem(languageKey, language);
        document.documentElement.lang = language;
        document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
        document.body.classList.toggle("is-rtl", language === "fa");
        document.querySelectorAll("[data-ui-language]").forEach(function (control) { control.value = language; });
        document.querySelectorAll(".ui-language-label").forEach(function (label) { label.textContent = language === "fa" ? "EN" : "FA"; });
        translateElement(document.body, language);
    }

    function startObserver() {
        if (!window.MutationObserver || !document.body) return;
        if (!observer) {
            observer = new MutationObserver(function (mutations) {
                if (translating) return;
                mutations.forEach(function (mutation) {
                    mutation.addedNodes.forEach(function (node) {
                        if (node.nodeType === 1) translateElement(node, storedLanguage());
                        else if (node.nodeType === 3) replaceTextNode(node, storedLanguage());
                    });
                });
            });
        }
        observer.observe(document.body, { childList: true, subtree: true });
    }

    function bindControls() {
        document.addEventListener("change", function (event) {
            if (event.target.matches("[data-ui-language]")) applyLanguage(event.target.value, true);
            if (event.target.matches("[data-ui-theme]")) applyTheme(event.target.value, true);
        });
        document.addEventListener("click", function (event) {
            var languageButton = event.target.closest("[data-ui-language-toggle]");
            var themeButton = event.target.closest("[data-ui-theme-toggle]");
            if (languageButton) applyLanguage(storedLanguage() === "fa" ? "en" : "fa", true);
            if (themeButton) applyTheme(resolvedTheme(storedTheme()) === "dark" ? "light" : "dark", true);
        });
        if (window.matchMedia) {
            var media = window.matchMedia("(prefers-color-scheme: dark)");
            var handler = function () { if (storedTheme() === "system") applyTheme("system", false); };
            if (media.addEventListener) media.addEventListener("change", handler);
            else if (media.addListener) media.addListener(handler);
        }
    }

    function init() {
        applyTheme(storedTheme(), false);
        applyLanguage(storedLanguage(), false);
        bindControls();
        startObserver();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
