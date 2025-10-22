  /* Простая анимация появления при скролле */
    (function(){
      const obs = new IntersectionObserver((entries)=>{
        entries.forEach(e=>{
          if(e.isIntersecting){
            e.target.classList.add('inview');
            e.target.style.opacity = 1;
            e.target.style.transform = 'translateY(0)';
            e.target.classList.remove('fade-up');
          }
        })
      }, {threshold: 0.12});
      document.querySelectorAll('.fade-up').forEach(s=>obs.observe(s));
    })();

    // Навигация плавный скролл (внутри main)
    document.querySelectorAll('header nav a').forEach(a=>{
      a.addEventListener('click', (e)=>{
        e.preventDefault();
        const id = a.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if(target){
          target.scrollIntoView({behavior:'smooth', block:'start'});
        }
      })
    });

    // Notes panel
    function toggleNotes(){
      const panel = document.getElementById('notes');
      if(panel.style.display === 'none' || panel.style.display === ''){
        panel.style.display = 'block';
        panel.setAttribute('aria-hidden','false');
      } else {
        panel.style.display = 'none';
        panel.setAttribute('aria-hidden','true');
      }
    }
    function printNotes(){
      const content = document.getElementById('notes').innerText;
      const w = window.open('', '_blank');
      w.document.write('<pre style="font-family:Arial;white-space:pre-wrap;">' + content + '</pre>');
      w.document.close();
      w.print();
    }
    function copyNotes(){
      const text = document.getElementById('notes').innerText;
      navigator.clipboard.writeText(text).then(()=> {
        alert('Заметки скопированы в буфер обмена');
      }).catch(()=> alert('Не удалось скопировать'));
    }

    // Mini-test logic
    function checkTest(){
      let score = 0;
      const resultEl = document.getElementById('test-result');
      // Q1: professional = q1b
      if(document.getElementById('q1b') && document.getElementById('q1b').checked) score++;
      // Q2: 'хата' = dialect q2a
      if(document.getElementById('q2a') && document.getElementById('q2a').checked) score++;
      // Q3: terms = q3b
      if(document.getElementById('q3b') && document.getElementById('q3b').checked) score++;

      if(score === 3){
        resultEl.style.color = 'var(--accent1)';
        resultEl.innerText = 'Отлично! 3/3 — всё верно.';
      } else if(score === 2){
        resultEl.style.color = 'orange';
        resultEl.innerText = 'Неплохо — 2/3. Проверь пункты, где сомневался(ась).';
      } else {
        resultEl.style.color = 'salmon';
        resultEl.innerText = 'Стоит повторить — ' + score + '/3. Посмотри заметки и попробуй ещё раз.';
      }
      // плавно прокрутить к результату
      resultEl.scrollIntoView({behavior:'smooth', block:'center'});
    }

    // Accessibility: клавиша 'N' — открыть заметки
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'n' || e.key === 'N'){
        toggleNotes();
      }
    });

// Плавная прокрутка по якорям
function smoothScrollTo(targetId, duration = 1200) {
  const target = document.getElementById(targetId);
  if (!target) return;

  const startY = window.scrollY;
  const endY = target.getBoundingClientRect().top + startY;
  const distance = endY - startY;
  let startTime = null;

  function animation(currentTime) {
    if (!startTime) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const ease = easeInOutQuad(progress);
    window.scrollTo(0, startY + distance * ease);
    if (progress < 1) requestAnimationFrame(animation);
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  requestAnimationFrame(animation);
}

// Привязка к ссылкам в header
document.querySelectorAll('header nav a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    smoothScrollTo(id, 1200); // 1200 мс = 1.2 секунды
  });
});

