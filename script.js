// انتظر تحميل الصفحة بالكامل
document.addEventListener("DOMContentLoaded", function () {
    var welcomeBtn = document.getElementById("welcomeBtn");
    var welcomeMsg = document.getElementById("welcomeMsg");
    var themeBtn = document.getElementById("themeBtn");
    var toggleBtn = document.getElementById("toggleBtn");
    var tableSection = document.getElementById("tableSection");

    // 1) زر رسالة الترحيب: تظهر رسالة حسب وقت اليوم داخل الصفحة
    welcomeBtn.addEventListener("click", function () {
        var hour = new Date().getHours();
        var greeting = hour < 12 ? "صباح الخير" : "مساء الخير";
        welcomeMsg.textContent =
            "👋 " + greeting + "! أهلاً بك في تقرير منصات التعليم الإلكتروني، نتمنى لك قراءة ممتعة.";
        welcomeMsg.classList.remove("show");
        void welcomeMsg.offsetWidth; // لإعادة تشغيل الحركة عند كل ضغطة
        welcomeMsg.classList.add("show");
    });

    // 2) زر تغيير لون الخلفية (الوضع الليلي / النهاري)
    themeBtn.addEventListener("click", function () {
        var isDark = document.body.classList.toggle("dark");
        themeBtn.textContent = isDark ? "☀️ الوضع النهاري" : "🌙 الوضع الليلي";
    });

    // 3) زر إظهار/إخفاء جدول المقارنة
    toggleBtn.addEventListener("click", function () {
        var isHidden = tableSection.classList.toggle("hidden");
        toggleBtn.textContent = isHidden ? "📊 إظهار الجدول" : "📊 إخفاء الجدول";
    });
});
