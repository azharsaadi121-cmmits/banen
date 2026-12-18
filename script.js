// ===== 1) القائمة المنسدلة بالجوال =====
const menuBtn = document.getElementById("menuBtn");
const mainMenu = document.getElementById("mainMenu");

menuBtn.addEventListener("click", function () {
  // إذا القائمة مفتوحة نغلقها، وإذا مغلقة نفتحها
  const isOpen = mainMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// ===== 2) السنة التلقائية بالفوتر =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== 3) التحقق من نموذج الاتصال (يشتغل فقط بصفحة Contact) =====
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // نمنع إرسال الصفحة لحد ما نتحقق

    let valid = true;
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // نفرّغ رسائل الخطأ القديمة
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("subjectError").textContent = "";
    document.getElementById("messageError").textContent = "";
    document.getElementById("formOk").classList.add("hidden");

    if (name === "") {
      document.getElementById("nameError").textContent = "اكتب اسمك.";
      valid = false;
    }

    // نمط بسيط للبريد: شيء@شيء.شيء
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      document.getElementById("emailError").textContent = "اكتب بريداً صحيحاً مثل name@example.com";
      valid = false;
    }

    if (subject === "") {
      document.getElementById("subjectError").textContent = "اكتب موضوع الرسالة.";
      valid = false;
    }

    if (message.length < 10) {
      document.getElementById("messageError").textContent = "الرسالة قصيرة، اكتب 10 أحرف على الأقل.";
      valid = false;
    }

    // إذا كل شيء صحيح نظهر رسالة النجاح ونفرّغ النموذج
    if (valid) {
      document.getElementById("formOk").classList.remove("hidden");
      form.reset();
    }
  });
}
