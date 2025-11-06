
function qs(sel){return document.querySelector(sel)}
function qsa(sel){return Array.from(document.querySelectorAll(sel))}

const themeToggle = qs('#theme-toggle');
if(themeToggle){
  // initialize from localStorage
  if(localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
  themeToggle.addEventListener('click', ()=>{
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? 'Switch to Light (Home only)' : 'Switch to Dark (Home only)';
  });
}

const contactForm = qs('#contact-form');
if(contactForm){
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = qs('#name').value.trim();
    const email = qs('#email').value.trim();
    const message = qs('#message').value.trim();
    const msgEl = qs('#form-msg');

    if(name.length < 2){ msgEl.textContent = 'Please enter a valid name.'; msgEl.style.color='crimson'; return; }
    if(!/^\S+@\S+\.\S+$/.test(email)){ msgEl.textContent = 'Please enter a valid email.'; msgEl.style.color='crimson'; return; }
    if(message.length < 10){ msgEl.textContent = 'Message should be at least 10 characters.'; msgEl.style.color='crimson'; return; }

    msgEl.style.color='green';
    msgEl.textContent = 'Message validated and sent (simulation). Thank you!';
    contactForm.reset();
  });
}

function animateSkills(){
  qsa('.bar-fill').forEach(b=>{
    const value = b.getAttribute('data-fill') || 0;
    setTimeout(()=> b.style.width = value + '%', 200);
  });
}
if(document.readyState === 'complete' || document.readyState === 'interactive'){
  setTimeout(()=>{ animateSkills(); }, 300);
}else{
  window.addEventListener('load', animateSkills);
}

const projectsList = qs('#projects-list');
if(projectsList){
  const filter = qs('#tech-filter');
  const sortBtn = qs('#sort-btn');

  function applyFilter(){
    const val = filter.value;
    qsa('.project-card').forEach(card=>{
      if(val === 'all' || card.dataset.tech === val) card.style.display = '';
      else card.style.display = 'none';
    });
  }
  filter.addEventListener('change', applyFilter);

  let asc = true;
  sortBtn.addEventListener('click', ()=>{
    const cards = qsa('.project-card').sort((a,b)=>{
      const at = a.querySelector('h2').innerText.toLowerCase();
      const bt = b.querySelector('h2').innerText.toLowerCase();
      return asc ? at.localeCompare(bt) : bt.localeCompare(at);
    });
    cards.forEach(c=> projectsList.appendChild(c));
    asc = !asc;
  });
}

const clockEl = qs('#clock-time');
const sessionEl = qs('#session-time');
if(clockEl && sessionEl){
  function pad(n){return String(n).padStart(2,'0')}

  function updateClock(){
    const d = new Date();
    clockEl.textContent = pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds());
  }
  updateClock();
  setInterval(updateClock,1000);

  let seconds = parseInt(sessionStorage.getItem('session_seconds') || '0',10);
  let ticker = null;

  function updateSessionDisplay(){
    const h = pad(Math.floor(seconds/3600));
    const m = pad(Math.floor((seconds%3600)/60));
    const s = pad(seconds%60);
    sessionEl.textContent = 'Viewed: ' + h + ':'+m+':'+s;
    sessionStorage.setItem('session_seconds', seconds);
  }

  function startTicker(){ if(ticker) return; ticker = setInterval(()=>{ seconds+=1; updateSessionDisplay(); }, 1000); }
  function stopTicker(){ if(ticker) { clearInterval(ticker); ticker=null; } }

  if(document.visibilityState === 'visible') startTicker();
  updateSessionDisplay();

  document.addEventListener('visibilitychange', ()=>{
    if(document.visibilityState === 'visible') startTicker();
    else stopTicker();
  });

  window.addEventListener('beforeunload', (e)=>{
    stopTicker();
    localStorage.setItem('last_view_seconds', seconds);
  });
}

qsa('.nav-links a').forEach(a=>{ a.addEventListener('click', ()=> {}); });
