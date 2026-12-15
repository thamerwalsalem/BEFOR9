(() => {
  'use strict';
  const id = 'G-07PZW0E0PJ', key = 'befor9.analytics.v1';
  if (document.getElementById('bf9-analytics-settings')) return;
  const text = {
    ar: ['إعدادات التحليلات','التحليلات اختيارية. نستخدم Google Analytics لعدّ زيارات الصفحات. رفض التحليلات لا يؤثر على استخدام الموقع.','قبول التحليلات','رفض التحليلات','الخصوصية'],
    en: ['Analytics settings','Analytics is optional. We use Google Analytics to count page visits. Declining won’t affect site access.','Accept analytics','Decline analytics','Privacy']
  };
  const canonicalPath = {
    '/':'/', '/index.html':'/', '/tamheer.html':'/tamheer.html', '/live-coach.html':'/live-coach.html',
    '/corporate.html':'/corporate.html', '/team.html':'/team.html', '/privacy.html':'/privacy.html'
  };
  const allowedPath = Object.prototype.hasOwnProperty.call(canonicalPath, location.pathname) ? canonicalPath[location.pathname] : null;
  let loaded = false;
  let choice = '';
  try { choice = localStorage.getItem(key) || ''; } catch (_) {}
  const adOff = {ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  function enable() {
    if (loaded || choice !== 'yes' || !allowedPath || location.origin !== 'https://befor9.com') return;
    loaded = true;
    window['ga-disable-' + id] = false;
    const send = function() { (window.dataLayer ||= []).push(arguments); };
    send('consent','default',{...adOff,analytics_storage:'granted'});
    send('set','ads_data_redaction',true);
    send('js',new Date());
    const context = {page_location:'https://befor9.com'+allowedPath,page_referrer:'',page_title:allowedPath};
    send('config',id,{...context,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
    send('event','page_view',context);
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(tag);
  }
  function disable() {
    window['ga-disable-'+id] = true;
    if (loaded) {
      (function() { window.dataLayer.push(arguments); })('consent','update',{...adOff,analytics_storage:'denied'});
    }
    const ownCookies = document.cookie.split(';').map(c=>c.trim().split('=')[0]).filter(n=>/^_ga(?:_|$)/.test(n));
    for (const n of ownCookies) {
      document.cookie = n+'=; Max-Age=0; Path=/; Secure';
      document.cookie = n+'=; Max-Age=0; Path=/; Domain=befor9.com; Secure';
    }
  }
  const section = document.createElement('div');
  section.id = 'bf9-analytics-settings';
  section.style.cssText = 'margin:1rem auto;padding:1rem;max-width:48rem;';
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  const description = document.createElement('p');
  const yes = document.createElement('button');
  const no = document.createElement('button');
  const link = document.createElement('a');
  link.href = '/privacy.html';
  for (const button of [yes,no]) {
    button.type = 'button';
    button.style.cssText = 'margin:0.25rem;min-height:44px;cursor:pointer;';
  }
  details.append(summary, description, yes, no, ' ', link);
  section.append(details);
  (document.querySelector('footer') || document.body).append(section);
  function render() {
    const language = document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'ar';
    const words = text[language];
    [summary,description,yes,no,link].forEach((n,i)=>{ n.textContent = words[i]; });
    section.lang = language;
    section.dir = language === 'ar' ? 'rtl' : 'ltr';
    yes.setAttribute('aria-pressed', String(choice === 'yes'));
    no.setAttribute('aria-pressed', String(choice === 'no'));
  }
  function select(next) {
    const previous = choice;
    choice = next;
    try { localStorage.setItem(key, choice); } catch (_) {}
    if (choice === 'yes') {
      if (loaded && previous === 'no') { location.reload(); return; }
      enable();
    } else {
      disable();
    }
    render();
    details.open = false;
    summary.focus();
  }
  yes.addEventListener('click',()=>select('yes'));
  no.addEventListener('click',()=>select('no'));
  window.addEventListener('storage',e=>{
    if (e.key !== key && e.key !== null) return;
    choice = e.newValue || '';
    if (choice !== 'yes') disable();
    render();
  });
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  render();
  enable();
})();