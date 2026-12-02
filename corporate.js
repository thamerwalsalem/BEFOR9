let language="ar";const switcher=document.getElementById("language");switcher.addEventListener("click",()=>{language=language==="ar"?"en":"ar";document.documentElement.lang=language;document.documentElement.dir=language==="ar"?"rtl":"ltr";document.querySelectorAll("[data-ar][data-en]").forEach(el=>{el.textContent=el.dataset[language]});switcher.textContent=language==="ar"?"EN":"عربي"});
const inquiry = document.getElementById("corp-inquiry");
inquiry.hidden = false;
inquiry.addEventListener("submit", event => {
  event.preventDefault();
  const details = new FormData(inquiry);
  const lines = [
    ["Organization", "organization"],
    ["Contact name", "contact_name"],
    ["Work email", "email"],
    ["Contact number", "phone"],
    ["Expected participants", "cohort_size"],
    ["Preferred delivery format", "delivery"],
    ["Training needs", "message"]
  ].flatMap(([label, name]) => {
    const field = inquiry.elements.namedItem(name);
    const value = String(details.get(name) ?? "").trim();
    if (!value) return [];
    const caption = field.closest("label").querySelector("span");
    const localizedLabel = caption.dataset[language] || label;
    const localizedValue = field instanceof HTMLSelectElement ? field.selectedOptions[0].textContent : value;
    return [localizedLabel + ": " + localizedValue];
  });
  const subject = language === "ar" ? "طلب تجربة BEFOR9 لمؤسسة" : "BEFOR9 pilot inquiry";
  document.getElementById("corp-inquiry-status").hidden = false;
  window.location.href = "mailto:info@befor9.com?subject=" + encodeURIComponent(subject)
    + "&body=" + encodeURIComponent(lines.join("\r\n"));
});
