(() => {
  const switcher = document.getElementById("language");
  const form = document.getElementById("lc-form");
  const status = document.getElementById("lc-status");
  const packageField = form.elements.namedItem("package");
  const priority = form.elements.namedItem("priority");
  const requestedGoal = new URLSearchParams(window.location.search).get("goal");
  if (Array.from(priority.options).some(option => option.value === requestedGoal)) {
    priority.value = requestedGoal;
  }
  document.querySelectorAll("[data-goal]").forEach(link => {
    link.addEventListener("click", () => {
      priority.value = link.dataset.goal;
      priority.focus({ preventScroll: true });
    });
  });
  form.hidden = false;

  switcher.addEventListener("click", () => {
    const lang = document.documentElement.lang === "ar" ? "en" : "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "BEFOR9 | مدربك المهني" : "BEFOR9 | Live Coach";
    document.querySelectorAll("[data-ar][data-en]").forEach(element => {
      element.textContent = element.dataset[lang];
    });
    switcher.textContent = lang === "ar" ? "EN" : "عربي";
  });

  document.querySelectorAll("[data-package]").forEach(link => {
    link.addEventListener("click", () => {
      packageField.value = link.dataset.package;
    });
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const ar = document.documentElement.lang === "ar";
    const fields = new FormData(form);
    const body = [
      (ar ? "الاسم" : "Name") + ": " + fields.get("name"),
      (ar ? "البريد الإلكتروني" : "Email") + ": " + fields.get("email"),
      (ar ? "رقم التواصل" : "Contact number") + ": " + fields.get("phone").trim(),
      (ar ? "الباقة" : "Package") + ": " + packageField.selectedOptions[0].textContent
    ];
    if (priority.value) {
      body.push((ar ? "أولوية التدريب" : "Coaching priority") + ": " + priority.selectedOptions[0].textContent);
    }
    const goal = fields.get("goal").trim();
    if (goal) body.push((ar ? "الهدف الوظيفي أو التخصص" : "Career goal or major") + ": " + goal);
    const subject = ar ? "طلب مدربك المهني | BEFOR9" : "Live Coach request | BEFOR9";
    status.hidden = false;
    window.location.href = "mailto:info@befor9.com?subject=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(body.join("\r\n"));
  });
})();
