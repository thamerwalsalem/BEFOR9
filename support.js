(()=>{
if (document.getElementById("befor9-support")) return;
const chatOnly = document.currentScript.hasAttribute("data-chat-only");
const dict={ar:{contact:"تواصل معنا",subscribe:"اشترك في جديد BEFOR9",updates:"كن أول من يعرف بالدورات والخدمات الجديدة.",email:"البريد الإلكتروني",phone:"رقم التواصل",kind:"نوع الطلب",menu:"القائمة",inquiry:"استفسار",registration:"استفسار عن التسجيل",name:"الاسم (اختياري)",message:"تفاصيل الطلب",complaint:"شكوى",suggestion:"اقتراح",issue:"مشكلة",other:"أخرى",send:"إرسال الطلب",join:"اشترك",soon:"تعذّر إرسال الطلب. حاول مرة أخرى أو راسلنا على info@befor9.com.",location:"المملكة العربية السعودية — الرياض، حي الياسمين",assistant:"مساعد BEFOR9",chatName:"ريما · مساعد BEFOR9",ask:"اكتب سؤالك هنا...",askButton:"اسأل",notice:"تُرسل طلبات التواصل عبر Formspree.",linkedin:"لينكدإن (الرابط الرسمي قريبًا)"},en:{contact:"Contact us",subscribe:"Get BEFOR9 updates",updates:"Be first to hear about new courses and services.",email:"Email address",phone:"Contact number",kind:"Request type",menu:"Menu",inquiry:"General inquiry",registration:"Registration inquiry",name:"Name (optional)",message:"Describe your request",complaint:"Complaint",suggestion:"Suggestion",issue:"Problem",other:"Other",send:"Send request",join:"Subscribe",soon:"Your request could not be sent. Please try again or email info@befor9.com.",location:"Saudi Arabia — Riyadh, Al Yasmin",assistant:"BEFOR9 Assistant",chatName:"Reema · BEFOR9 Assistant",ask:"Ask your question...",askButton:"Ask",notice:"Contact requests are handled through Formspree.",linkedin:"LinkedIn (official link coming soon)"}};let lang=()=>document.documentElement.lang==="en"?"en":"ar";let t=k=>dict[lang()][k];const host=document.createElement("div");host.id="befor9-support";document.body.append(host);host.innerHTML=`
${chatOnly ? "" : `<section class="bf-support" id="support"><div class="bf-support-grid"><div><h2 data-support="subscribe"></h2><p data-support="updates"></p><form id="bf-subscribe"><label for="bf-email" data-support="email"></label><div class="bf-inline"><input id="bf-email" type="email" required autocomplete="email" placeholder="name@example.com"><button type="submit" data-support="join"></button></div><p class="bf-status" id="bf-subscribe-status" role="status"></p></form></div><div><h2 data-support="contact"></h2><p><a href="#bf-contact" data-support="contact"></a> · <span data-support="location"></span></p><p class="bf-official"><a href="mailto:info@befor9.com">info@befor9.com</a></p><span class="bf-linkedin" role="img" aria-label="LinkedIn" title="LinkedIn — coming soon"><svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.602 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.12 20.452H3.554V9H7.12v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0Z"/></svg><span data-support="linkedin"></span></span></div></div><div class="bf-contact-panel" id="bf-contact"><h2 data-support="contact"></h2><form id="bf-contact-form"><div class="bf-form-grid"><label><span data-support="name"></span><input name="name" autocomplete="name" maxlength="100"></label><label><span data-support="kind"></span><select required id="bf-kind"><option value="inquiry" data-support="inquiry"></option><option value="registration" data-support="registration"></option><option value="complaint" data-support="complaint"></option><option value="suggestion" data-support="suggestion"></option><option value="issue" data-support="issue"></option><option value="other" data-support="other"></option></select></label><label><span data-support="email"></span><input type="email" required autocomplete="email" placeholder="name@example.com"></label><label><span data-support="phone"></span><input type="tel" required autocomplete="tel" placeholder="+966 5X XXX XXXX"></label></div><label><span data-support="message"></span><textarea rows="5" required minlength="10"></textarea></label><button type="submit" data-support="send"></button><p class="bf-status" id="bf-contact-status" role="status"></p></form></div><p class="bf-disclaimer" data-support="notice"></p></section>`}
<aside class="bf-chat" id="bf-chat" aria-labelledby="bf-chat-name" hidden><div class="bf-chat-head"><strong id="bf-chat-name" data-support="chatName"></strong><button type="button" id="bf-close" aria-label="Close">×</button></div><div class="bf-chat-messages" id="bf-chat-messages" aria-live="polite"></div><div id="bf-chat-choices" class="bf-chat-choices" role="group"></div><form id="bf-chat-form"><input id="bf-chat-input" required maxlength="500" autocomplete="off" data-support-placeholder="ask" data-support-label="ask"><button type="submit" data-support="askButton"></button></form></aside><button type="button" id="bf-chat-toggle" class="bf-chat-toggle" aria-controls="bf-chat" aria-expanded="false" data-support="assistant"></button>`;
function translate(){host.querySelectorAll("[data-support]").forEach(el=>el.textContent=t(el.dataset.support));host.querySelectorAll("[data-support-placeholder]").forEach(el=>el.placeholder=t(el.dataset.supportPlaceholder));host.querySelectorAll("[data-support-label]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.supportLabel)));}translate();const obs=new MutationObserver(translate);obs.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
const nav = document.querySelector(".site-header nav");
if (nav && !document.getElementById("bf-mobile-menu")) {
  if (!nav.id) nav.id = "bf-primary-navigation";
  const menu = document.createElement("button");
  menu.type = "button";
  menu.id = "bf-mobile-menu";
  menu.className = "bf-mobile-menu";
  menu.setAttribute("aria-controls", nav.id);
  menu.setAttribute("aria-expanded", "false");
  const updateLabel = () => { menu.textContent = t("menu"); };
  updateLabel();
  new MutationObserver(updateLabel).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  nav.before(menu);
  nav.classList.add("bf-collapsible-nav");
  const setMenu = open => menu.setAttribute("aria-expanded", String(open));
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  menu.parentElement.addEventListener("keydown", event => {
    if (event.key !== "Escape" || menu.getAttribute("aria-expanded") !== "true" || getComputedStyle(menu).display === "none") return;
    setMenu(false);
    menu.focus();
  });
}
if (!chatOnly) {
  if (location.hash === "#bf-contact") requestAnimationFrame(() => document.getElementById("bf-contact")?.scrollIntoView());
  host.querySelector("#bf-subscribe").addEventListener("submit",e=>{e.preventDefault();host.querySelector("#bf-subscribe-status").textContent=lang()==="ar"?"الاشتراك في التحديثات غير مفعّل حاليًا.":"Newsletter subscriptions are not active yet."});const contactForm=host.querySelector("#bf-contact-form");contactForm.action="https://formspree.io/f/xoejpvyr";contactForm.method="POST";contactForm.querySelector("#bf-kind").name="request_type";contactForm.querySelector('input[type="email"]').name="email";contactForm.querySelector('input[type="tel"]').name="phone";contactForm.querySelector("textarea").name="message";contactForm.querySelector('input[type="tel"]').required=false;const subject=document.createElement("input");subject.type="hidden";subject.name="_subject";subject.value="BEFOR9 - Website Contact";contactForm.append(subject);contactForm.addEventListener("submit",async e=>{e.preventDefault();const status=host.querySelector("#bf-contact-status"),button=contactForm.querySelector('button[type="submit"]');if(!contactForm.reportValidity())return;button.disabled=true;status.textContent=lang()==="ar"?"جارٍ إرسال الطلب...":"Sending your request...";try{const response=await fetch(contactForm.action,{method:"POST",body:new FormData(contactForm),headers:{Accept:"application/json"}});if(!response.ok)throw new Error("Submission failed");contactForm.reset();status.textContent=lang()==="ar"?"تم إرسال طلبك بنجاح. سنتواصل معك عبر البريد الإلكتروني.":"Your request has been sent successfully. We'll follow up by email."}catch(err){status.textContent=t("soon")}finally{button.disabled=false}});
}

const options = [
  [
    "cv",
    "السيرة الذاتية ولينكدإن",
    "CV and LinkedIn",
    "ابدأ بسيرة تناسب الوظيفة اللي تستهدفها. تقدر تبني سيرتك هنا وتجهّز مسودة لعنوان لينكدإن ونبذتك.",
    "Start with a CV tailored to the role. Build it here and draft your LinkedIn headline and About section.",
    "cv-linkedin.html",
    "افتح أدوات السيرة ولينكدإن",
    "Open CV and LinkedIn tools"
  ],
  [
    "interview",
    "التدرّب على المقابلات",
    "Interview practice",
    "جهّز تعريفًا مختصرًا بنفسك ومثالًا يوضح دورك في مشروع. المحاكي يعطيك أسئلة تدريبية وإرشادات تراجع بها إجاباتك.",
    "Prepare a short introduction and an example of your contribution to a project. The simulator gives you practice questions and guidance for reviewing your answers.",
    "interview.html",
    "ابدأ التدريب",
    "Start practicing"
  ],
  [
    "email",
    "كتابة إيميل مهني",
    "Write a professional email",
    "حدّد الطلب في أول سطر، واذكر الموعد إذا كان مهمًا. عندنا قوالب للمتابعة بعد التقديم، والشكر بعد المقابلة، وطلب التدريب.",
    "State your request in the first line and include a deadline if it matters. We have templates for application follow-ups, interview thank-yous, and internship requests.",
    "professional.html#emails",
    "افتح قوالب الإيميلات",
    "Open email templates"
  ],
  [
    "days",
    "أول 90 يوم عمل",
    "First 90 days at work",
    "في أول شهر افهم دورك واتفق مع مديرك على الأولويات. بعدها أنجز مهمة كاملة وخذ ملاحظات، وقبل نهاية الشهر الثالث راجع نتائجك معه.",
    "In your first month, learn the role and agree on priorities. Then deliver a task and get feedback. Review your results with your manager before the end of month three.",
    "professional.html#days",
    "افتح قائمة أول 90 يوم",
    "Open the 90-day checklist"
  ],
  [
    "courses",
    "مسارات التعلم",
    "Learning paths",
    "تقدر تختار من ستة دروس بالعربي والإنجليزي. كل درس فيه شرح ومثال وتمرين تطبّقه على موقف من دراستك أو عملك.",
    "Choose from six lessons in Arabic and English. Each includes guidance, an example, and an exercise you can apply to your studies or work.",
    "index.html#courses",
    "استكشف المسارات",
    "Explore learning paths"
  ],
  [
    "business",
    "خدمات الشركات",
    "Business services",
    "إذا كنت تمثّل شركة، صفحة الشركات تعرض خيارات برامج المتدربين. فيها أيضًا طريقة لإرسال استفسار عن احتياج فريقك.",
    "If you represent an employer, the business page outlines internship program options and how to ask about your team’s needs.",
    "corporate.html",
    "افتح صفحة الشركات",
    "Open business programs"
  ],
  [
    "contact",
    "التواصل مع الفريق",
    "Contact the team",
    "تقدر ترسل استفسارك عبر نموذج التواصل أو تراسلنا على info@befor9.com.",
    "Send a request through the contact form or email us at info@befor9.com.",
    "#bf-contact",
    "افتح نموذج التواصل",
    "Open the contact form"
  ]
];
const panel = host.querySelector("#bf-chat");
const messages = host.querySelector("#bf-chat-messages");
const choices = host.querySelector("#bf-chat-choices");
const toggle = host.querySelector("#bf-chat-toggle");
const close = host.querySelector("#bf-close");
const history = [];
const local = (ar, en) => lang() === "ar" ? ar : en;

function renderChat() {
  messages.replaceChildren();
  const add = (value, who) => {
    const message = document.createElement("p");
    message.className = who;
    message.textContent = value;
    messages.append(message);
    return message;
  };
  add(local("هلا! أنا ريما، مساعدتك الرقمية في BEFOR9. كيف أساعدك؟ اختَر من الخيارات تحت أو اكتب سؤالك.", "Hi! I’m Reema, your BEFOR9 digital assistant. How can I help? Pick an option below or type a question."), "bot");
  for (const { question, option } of history) {
    if (!option) {
      add(question, "user");
      add(local("جرّب تختار أقرب موضوع من الخيارات تحت. وإذا تحتاج مساعدة من الفريق، اختَر «التواصل مع الفريق».", "Pick the closest topic below. If you need help from the team, choose “Contact the team.”"), "bot");
      continue;
    }
    const [, arLabel, enLabel, arReply, enReply, href, arLink, enLink] = option;
    add(question || local(arLabel, enLabel), "user");
    const reply = add(local(arReply, enReply), "bot");
    const link = document.createElement("a");
    const localContact = href === "#bf-contact" && !chatOnly;
    link.href = href === "#bf-contact" && chatOnly ? "index.html#bf-contact" : href;
    link.textContent = local(arLink, enLink);
    if (localContact) link.addEventListener("click", () => setOpen(false, false));
    reply.append(link);
  }
  messages.scrollTop = messages.scrollHeight;
}

function setOpen(open, restoreFocus = true) {
  panel.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
  if (open) {
    renderChat();
    close.focus();
  } else if (restoreFocus) {
    toggle.focus();
  }
}

function renderChoices() {
  choices.setAttribute("aria-label", local("خيارات ريما", "Reema’s quick options"));
  close.setAttribute("aria-label", local("إغلاق مساعد ريما", "Close Reema’s assistant"));
  choices.replaceChildren(...options.map(option => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = local(option[1], option[2]);
    button.addEventListener("click", () => {
      history.push({ option });
      renderChat();
    });
    return button;
  }));
  if (!panel.hidden) renderChat();
}

toggle.addEventListener("click", () => setOpen(panel.hidden));
close.addEventListener("click", () => setOpen(false));
panel.addEventListener("keydown", event => {
  if (event.key === "Escape") setOpen(false);
});
host.querySelector("#bf-chat-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = host.querySelector("#bf-chat-input");
  const question = input.value.trim();
  if (!question) return;
  input.value = "";
  const patterns = {
    cv: /سير[ةتي]|لينكد|linkedin|\bcv\b|résumé|resume/i,
    interview: /مقابل|interview/i,
    email: /إيميل|ايميل|بريد مهني|email/i,
    days: /90|٩٠|أول (يوم|أسبوع)|first (day|week)/i,
    courses: /مسار|دور[ةات]|كورس|course|lesson|training/i,
    business: /شرك[ةات]|بنك|مؤسس|corporate|business|bank/i,
    contact: /تواصل|استفسار|شكوى|contact|support/i
  };
  const option = options.find(([key]) => patterns[key].test(question));
  history.push({ question, option });
  renderChat();
});
renderChoices();
new MutationObserver(renderChoices).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"]
});
})();
