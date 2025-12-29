function toArabicDigits(s){
  const map = ["٠","١","٢","٣","٤","٥","٦","٧","٨","٩"];
  return String(s).replace(/\d/g, d => map[Number(d)]);
}

function formatDiff(ms){
  const total = Math.max(0, Math.floor(ms/1000));
  const days = Math.floor(total / (24*3600));
  const hours = Math.floor((total % (24*3600)) / 3600);
  const mins = Math.floor((total % 3600) / 60);
  return `${toArabicDigits(days)} يوم | ${toArabicDigits(hours)} ساعة | ${toArabicDigits(mins)} دقيقة`;
}

function updateCountdowns(){
  const now = new Date();
  document.querySelectorAll('.day-card').forEach(card=>{
    const targetStr = card.getAttribute('data-date');
    const out = card.querySelector('[data-countdown]');
    if(!out) return;

    if(!targetStr){
      out.textContent = '—';
      return;
    }

    const target = new Date(targetStr);
    const diff = target.getTime() - now.getTime();

    if(isNaN(target.getTime())){
      out.textContent = '—';
      return;
    }

    out.textContent = diff <= 0 ? 'بدأ الاختبار' : formatDiff(diff);
  });
}

updateCountdowns();
setInterval(updateCountdowns, 1000);
