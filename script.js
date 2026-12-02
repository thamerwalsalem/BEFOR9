let language = "ar";
const languageButton = document.getElementById("language");

languageButton.addEventListener("click", () => {
  language = language === "ar" ? "en" : "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-ar][data-en]").forEach(element => {
    element.textContent = element.dataset[language];
  });
  languageButton.textContent = language === "ar" ? "EN" : "عربي";
});
