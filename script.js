
document.addEventListener('DOMContentLoaded', function(){
  const ruBtn = document.getElementById('lang-ru');
  const kzBtn = document.getElementById('lang-kz');
  function setLang(lang){
    if(lang === 'kz'){
      document.getElementById('headline').textContent = 'Sunkar Finance — Қазақстандағы №1 қаржылық консалтинг';
      document.querySelector('[data-ru]').textContent = 'Біздің қызметтер';
    } else {
      document.getElementById('headline').textContent = 'Sunkar Finance — Финансовый консалтинг №1 в Казахстане';
      document.querySelector('[data-ru]').textContent = 'Наши услуги';
    }
    ruBtn.classList.toggle('active', lang==='ru');
    kzBtn.classList.toggle('active', lang==='kz');
  }
  ruBtn.addEventListener('click', ()=>setLang('ru'));
  kzBtn.addEventListener('click', ()=>setLang('kz'));

  const modal = document.getElementById('calcModal');
  const open = document.getElementById('openCalc');
  const close = document.getElementById('closeCalc');
  const calcBtn = document.getElementById('calcBtn');
  open.addEventListener('click', ()=> modal.setAttribute('aria-hidden','false'));
  close.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));

  function computeScore(data){
    let score = 100;
    const age = Number(data.age)||30;
    if(age<21) score -= 15;
    if(age>65) score -= 20;
    const monthly = Number(data.monthly)||0;
    const income = Number(data.income)||0;
    const dti = income? (monthly/income):1;
    if(dti>0.6) score -= 30;
    else if(dti>0.4) score -= 15;
    else if(dti>0.25) score -= 6;
    if(data.hasLoans==='yes') score -= 12;
    if(data.delays==='30') score -= 15;
    if(data.delays==='90') score -= 30;
    if(data.pastDelays==='90') score -= 10;
    if(data.pastDelays==='over90') score -= 20;
    if(data.otherDebt==='yes') score -= 18;
    if(data.service==='mortgage'){
      if(data.delays!=='none') score -= 18;
      if(income<100000) score -= 10;
    }
    score += (Math.random()*4-2);
    if(score<2) score=2;
    if(score>98) score=98+Math.random()*2;
    return Math.round(score);
  }

  calcBtn.addEventListener('click', function(){
    const form = document.getElementById('calcForm');
    const fd = new FormData(form); let data={};
    for(const [k,v] of fd.entries()) data[k]=v;
    const score = computeScore(data);
    document.getElementById('percent').textContent = score + '%';
    let txt = score>=75? 'Высокая вероятность одобрения' : score>=50? 'Средняя вероятность — есть нюансы' : 'Низкая вероятность — улучшите показатели';
    document.getElementById('interpret').textContent = txt;
    document.getElementById('result').style.display = 'block';
    const msg = encodeURIComponent('Заявка: '+data.service+'; ФИО: '+(data.name||'—')+'; Тел: '+(data.phone||'—')+'; Город: '+(data.city||'—')+'; Сумма: '+(data.amount||'—')+'; Рейтинг: '+score+'%');
    document.getElementById('sendWA').href = 'https://wa.me/77052606667?text=' + msg;
  });

  document.querySelectorAll('.sendService').forEach(btn=> btn.addEventListener('click', function(e){
    e.preventDefault();
    const form = this.closest('form');
    const n = encodeURIComponent(form.name.value||'—');
    const p = encodeURIComponent(form.phone.value||'—');
    const c = encodeURIComponent(form.city.value||'—');
    const amt = encodeURIComponent(form.amount.value||'—');
    const text = encodeURIComponent('Заявка на услугу. ФИО: '+n+' Тел: '+p+' Город: '+c+' Сумма: '+amt);
    window.open('https://wa.me/77052606667?text='+text,'_blank');
  }));
});
