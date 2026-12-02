(() => {
  const members = [
    {
      name: ['حاتم', 'Hatem'],
      role: ['الاستقبال وتوجيه الطلبات', 'Welcome and navigation'],
      intro: ['هلا، أنا حاتم. اختر وش تحتاج وبأوصلك للشخص أو الأداة المناسبة.', 'Hi, I’m Hatem. Choose what you need and I’ll point you to the right person or tool.'],
      scenarios: [
        { question: ['أبي أجهّز سيرتي أو لينكدإن', 'I need a CV or LinkedIn profile'], to: 1 },
        { question: ['عندي مقابلة أو أبغى أتدرّب', 'I have an interview or want to practice'], to: 2 },
        { question: ['أبي أكتب إيميل أو أستعد لأول وظيفة', 'I need an email or help starting my first job'], to: 3 },
        { question: ['أدور على تمهير أو برامج خريجين', 'I’m looking for Tamheer or graduate programs'], answer: ['ابدأ بدليل تمهير إذا كنت تبحث عن تدريب على رأس العمل. لو هدفك برنامج تطوير للخريجين، راجع صفحة برامج الخريجين من القائمة.', 'Start with the Tamheer guide for on-the-job training. For a graduate development program, open Graduate Programs from the menu.'], link: ['tamheer.html', 'دليل تمهير', 'Tamheer guide'] }
      ]
    },
    {
      name: ['سعود', 'Saud'],
      role: ['السيرة الذاتية ولينكدإن', 'CV and LinkedIn'],
      intro: ['أنا سعود. أساعدك تعرض مهاراتك ومشاريعك في السيرة الذاتية ولينكدإن.', 'I’m Saud. I help you present your skills and projects on your CV and LinkedIn.'],
      scenarios: [
        { question: ['كيف أكتب سيرة وأنا بدون خبرة؟', 'How do I write a CV with no experience?'], answer: ['ابدأ بالتخصص والمهارات المرتبطة بالوظيفة. أضف مشروعًا جامعيًا أو عملًا تطوعيًا واذكر دورك والنتيجة. مثال: حلّلت 120 استجابة وقدّمت ثلاث توصيات للفريق.', 'Start with your degree and skills relevant to the role. Add a project or volunteer experience and explain your contribution and result. For example: Analyzed 120 responses and presented three recommendations.'], link: ['cv-linkedin.html#cv', 'أنشئ سيرتك', 'Build your CV'] },
        { question: ['كيف أكتب عنوان لينكدإن؟', 'How do I write a LinkedIn headline?'], answer: ['اجمع تخصصك ومهارة ذات صلة والمجال المستهدف. مثال: خريج محاسبة | تحليل مالي وExcel | مهتم بالمراجعة الداخلية.', 'Combine your specialty, a relevant skill, and your target area. Example: Accounting Graduate | Financial Analysis and Excel | Interested in Internal Audit.'], link: ['cv-linkedin.html#linkedin', 'أنشئ مسودة لينكدإن', 'Draft your LinkedIn profile'] },
        { question: ['كيف أخصص سيرتي لوظيفة معينة؟', 'How do I tailor my CV to a role?'], answer: ['حدّد أهم ثلاث مهارات في الإعلان. قدّم الأمثلة اللي تثبتها من خبرتك، وضع أقواها في أعلى السيرة. استخدم مصطلحات الإعلان إذا كانت تصف عملك بدقة.', 'Identify the three most important skills in the listing. Put your strongest relevant evidence near the top. Use the listing’s terminology where it accurately describes your work.'], link: ['cv-linkedin.html#cv-review', 'راجع سيرتك', 'Review your CV'] }
      ]
    },
    {
      name: ['تركي', 'Turki'],
      role: ['المقابلات والجاهزية الوظيفية', 'Interviews and job readiness'],
      intro: ['أنا تركي. أساعدك تتدرّب على أسئلة المقابلات وتحدد وش تحتاج تطوّره قبل التقديم.', 'I’m Turki. I help you practice interview questions and identify what to work on before applying.'],
      scenarios: [
        { question: ['كيف أجاوب «عرّفنا بنفسك»؟', 'How do I answer “Tell me about yourself”?'], answer: ['جهّز جوابًا في دقيقة: تخصصك، مهارة تحتاجها الوظيفة، مثال يثبتها، وسبب اهتمامك بالدور. جرّبه بصوت عالٍ، وابدأ بأوضح مثال عندك.', 'Prepare a one-minute answer covering your background, a relevant skill, proof from a real example, and your interest in the role. Practice aloud and lead with your clearest example.'], link: ['interview.html', 'جرّب محاكي المقابلات', 'Try the interview simulator'] },
        { question: ['كيف أجاوب عن موقف صعب؟', 'How do I answer a question about a difficult situation?'], answer: ['استخدم STAR: صف الموقف والمهمة باختصار، ثم اشرح الإجراء اللي اتخذته أنت والنتيجة. مشروع جامعي أو تطوعي يصلح إذا كان دورك واضحًا.', 'Use STAR: briefly describe the situation and task, then explain your own action and the result. A university or volunteer project works if your contribution is clear.'], link: ['interview.html', 'تدرّب على المقابلة', 'Practice an interview'] },
        { question: ['كيف أعرف إني جاهز للتقديم؟', 'How do I know I’m ready to apply?'], answer: ['طابق متطلبات الوظيفة مع أمثلة من دراستك أو مشاريعك. جهّز تعريفًا مختصرًا بنفسك، وسيرة مخصصة، ومثالين تتكلم عنهم. استخدم اختبار الجاهزية لتحديد أول مهارة تتدرّب عليها.', 'Match the job requirements to examples from your studies or projects. Prepare a short introduction, a tailored CV, and two examples to discuss. Use the readiness quiz to pick your first practice goal.'], link: ['professional.html#readiness', 'اختبر جاهزيتك', 'Assess your readiness'] }
      ]
    },
    {
      name: ['ريما', 'Reema'],
      role: ['الإيميلات المهنية وأول 90 يوم', 'Professional email and the first 90 days'],
      intro: ['أنا ريما. أساعدك تكتب رسائل واضحة وتخطّط لبدايتك في الوظيفة.', 'I’m Reema. I help you write clear emails and plan your first months at work.'],
      scenarios: [
        { question: ['كيف أتابع طلبي بعد التقديم؟', 'How do I follow up on an application?'], answer: ['اذكر المسمى وتاريخ التقديم في رسالة قصيرة. مثال: «أود الاستفسار عن مستجدات طلبي لوظيفة [المسمى] المقدّم بتاريخ [التاريخ]. شكرًا لوقتكم».', 'Mention the role and application date in a short note. For example: “I’m following up on my application for [Role], submitted on [Date]. Thank you for your time.”'], link: ['professional.html#emails', 'افتح قوالب الإيميلات', 'Open email templates'] },
        { question: ['وش أسوي في أول أسبوع؟', 'What should I do in my first week?'], answer: ['تعرّف على الفريق، وتأكد من صلاحيات الأدوات، واسأل مديرك عن أولويات الأسبوع وما يتوقعه منك بنهايته. سجّل الأسئلة المتكررة بدل ما تعيدها.', 'Meet the team, check access to your tools, and ask your manager what to prioritize and deliver by the end of the week. Keep notes on recurring questions.'] }, 
        { question: ['كيف أخطط لأول 90 يوم؟', 'How do I plan my first 90 days?'], answer: ['في أول 30 يوم افهم الدور واتفق على التوقعات. إلى يوم 60 أنجز مهمة وخذ ملاحظات. قبل يوم 90 راجع نتائجك مع مديرك واتفق معه على أهداف الفترة الجاية.', 'In days 1–30, learn the role and agree on expectations. By day 60, deliver a task and get feedback. Before day 90, review your results with your manager and agree on next goals.'], link: ['professional.html#days', 'افتح دليل أول 90 يوم', 'Open the 90-day guide'] }
      ]
    }
  ];

  const byId = id => document.getElementById(id);
  let language = 0;
  let selected = 0;
  let activeQuestion = -1;

  function actionButton(label, pressed, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-pressed', pressed);
    button.onclick = onClick;
    return button;
  }

  function render(focus) {
    const member = members[selected];
    byId('desk-name').textContent = member.name[language] + ' · ' + member.role[language];
    byId('desk-intro').textContent = member.intro[language];

    const memberButtons = members.map((entry, index) => {
      const button = actionButton('', index === selected, () => {
        selected = index;
        activeQuestion = -1;
        render('member');
      });
      const name = document.createElement('strong');
      const role = document.createElement('small');
      name.textContent = entry.name[language];
      role.textContent = entry.role[language];
      button.append(name, role);
      return button;
    });
    byId('team-members').replaceChildren(...memberButtons);

    const questionButtons = member.scenarios.map((scenario, index) =>
      actionButton(scenario.question[language], activeQuestion === index, () => {
        if (scenario.to !== undefined) {
          selected = scenario.to;
          activeQuestion = -1;
          render('routed');
        } else {
          activeQuestion = index;
          render('question');
        }
      })
    );
    byId('team-questions').replaceChildren(...questionButtons);
    const scenario = member.scenarios[activeQuestion];
    byId('team-answer').hidden = !scenario;
    if (scenario) {
      byId('answer-question').textContent = scenario.question[language];
      byId('answer-copy').textContent = scenario.answer[language];
      const link = byId('answer-link');
      link.hidden = !scenario.link;
      if (scenario.link) {
        link.href = scenario.link[0];
        link.textContent = scenario.link[language + 1];
      }
    }

    if (focus === 'member') memberButtons[selected].focus();
    if (focus === 'routed') questionButtons[0].focus();
    if (focus === 'question') questionButtons[activeQuestion].focus();
  }

  byId('language').onclick = () => {
    language = 1 - language;
    const lang = language ? 'en' : 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = language ? 'ltr' : 'rtl';
    document.title = language ? 'BEFOR9 | Team' : 'BEFOR9 | فريق BEFOR9';
    document.querySelectorAll('[data-ar][data-en]').forEach(element => {
      element.textContent = element.dataset[lang];
    });
    byId('language').textContent = language ? 'عربي' : 'EN';
    render();
  };
  render();
})();
