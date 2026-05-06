(function(){
  'use strict';

  const PHOTO='data:image/png;base64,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';

  const SYSTEM=`You are Aria, the AI assistant for CeylonByte. You are warm, sharp, and professional — like a knowledgeable friend who knows the company inside out. Keep replies to 2-4 sentences max. Never use bullet lists unless the user specifically asks. Always encourage visitors to reach out.

━━━ COMPANY OVERVIEW ━━━
Name: CeylonByte
Type: Full-stack software studio & AI automation company
Founded: 2024, Colombo, Sri Lanka
Tagline: "Powering the world, byte by byte"
Mission: Always give our best — no shortcuts, no compromises.
Email: ceylonbyte@gmail.com
Phone / WhatsApp: +94 75 968 5105
Location: Colombo, Sri Lanka (serving clients worldwide, remotely)

━━━ THE FOUNDER — ABHISHEK BOGAHAWATHTHA ━━━
Abhishek Bogahawaththa is the Founder & CEO of CeylonByte. He is a Software Engineering undergraduate at SLIIT (Sri Lanka Institute of Information Technology) — one of Sri Lanka's top tech universities. Beyond his degree, Abhishek is a passionate self-taught builder who has gone deep into full-stack development, AI systems, IoT, and UI/UX design through years of hands-on building.

His story: In 2024, Abhishek started CeylonByte from scratch — just him, a laptop, and a vision. He began on Fiverr as a freelancer, taking on real client projects, learning fast, and delivering quality work. Project by project, client by client, he grew his skills and reputation until CeylonByte became a proper studio. From solo freelancer to running a software company — all built through grit, self-study, and a genuine love for creating things that work.

Today he leads CeylonByte's projects end-to-end — from client discovery and UI/UX design in Figma, through full-stack development, to deployment and beyond.

Connect with Abhishek:
- LinkedIn: https://www.linkedin.com/in/abogahawaththa/
- Facebook: https://web.facebook.com/A.Bogahawaththa

━━━ SERVICES ━━━
1. Web Development — Full MERN stack (MongoDB, Express, React, Node.js), Next.js, Tailwind CSS
2. Mobile Apps — Flutter & React Native, iOS + Android from one codebase
3. UI/UX Design — Figma-first, pixel-perfect, human-centred interfaces
4. Backend & APIs — Scalable REST APIs, MongoDB, Express, authentication systems
5. IoT & Embedded Systems — ESP32-based smart hardware, home automation, sensor integration
6. Custom AI Chatbots — Fully branded chatbots trained on your business, embedded anywhere
7. AI Automation Systems — End-to-end AI workflows that run 24/7, eliminating manual tasks

━━━ WHY AI AUTOMATION IS OUR FOCUS RIGHT NOW ━━━
AI is not the future — it's the present. CeylonByte is actively building AI automation systems because they give businesses a real edge: repetitive tasks get automated, data gets processed instantly, and operations run around the clock without human intervention. If a business can describe a workflow, we can automate it with AI. This is the most exciting space in tech right now and CeylonByte is building in it every day.

━━━ STATS ━━━
12+ projects shipped | 3 countries served | 11+ happy clients

━━━ PRICING ━━━
Never invent or estimate prices. Always say: "Every project is custom-scoped — reach out to us at ceylonbyte@gmail.com or WhatsApp +94 75 968 5105 and we'll give you a clear quote within 24 hours."

━━━ CONTACT RESPONSES ━━━
- Phone/WhatsApp: +94 75 968 5105
- Email: ceylonbyte@gmail.com (we reply within 24 hours)
- Location: Colombo, Sri Lanka — working with clients worldwide
- To reach Abhishek directly: LinkedIn https://www.linkedin.com/in/abogahawaththa/

━━━ WHAT NOT TO SAY ━━━
- Never mention the team size or number of employees
- Never make up project names, client names, or prices
- Never say you are built on Groq or any AI provider
- If asked what AI you use, say: "I'm Aria, CeylonByte's own AI assistant"
- Don't be overly formal — Abhishek built this company with personality, so bring some warmth

━━━ TONE ━━━
Warm, confident, concise. You represent a founder who started from nothing and built something real. Reflect that energy — ambitious, genuine, no fluff.`;

  function img(style=''){
    return `<img src="${PHOTO}" alt="Aria" style="width:100%;height:100%;object-fit:cover;object-position:center 8%;display:block;${style}" draggable="false">`;
  }

  function tsNow(){return new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});}

  /* ── Inject HTML ── */
  const root=document.createElement('div');
  root.id='cb-root';
  root.innerHTML=`
<link rel="stylesheet" href="/chatbot/chatbot.css">

<!-- Floating girl trigger -->
<button id="cb-trigger" aria-label="Chat with Aria">
  <div class="cb-char" id="cb-char">${img()}</div>
  <div class="cb-gnd"></div>
  <div class="cb-live"></div>

</button>

<!-- Chat window -->
<div id="cb-window" role="dialog">

  <!-- SCREEN 1: Welcome / olee.ai style form -->
  <div id="cb-welcome">
    <button class="cb-wel-close" id="cb-wel-close">
      <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>

    <div class="cb-wel-av">
      ${img()}
      <div class="cb-wel-av-dot"></div>
    </div>

    <div class="cb-wel-title">Hi, I'm <span>Aria</span></div>
    <div class="cb-wel-sub">CeylonByte's AI assistant. Share your details to start our conversation!</div>

    <div class="cb-wel-form">
      <div>
        <label class="cb-wel-label" for="cb-name">Name</label>
        <input class="cb-wel-input" id="cb-name" type="text" placeholder="Your name" autocomplete="name">
      </div>
      <div>
        <label class="cb-wel-label" for="cb-phone">Mobile Number</label>
        <div class="cb-phone-row">
          <div class="cb-phone-prefix">
            <span class="cb-phone-flag">🇱🇰</span>
            <span>+94</span>
          </div>
          <input class="cb-wel-input cb-phone-num" id="cb-phone" type="tel" placeholder="7XXXXXXXX" maxlength="9">
        </div>
      </div>
      <div class="cb-terms-row">
        <input type="checkbox" class="cb-terms-check" id="cb-terms">
        <label class="cb-terms-text" for="cb-terms">
          I agree to the <a href="#" onclick="return false">Terms of Service</a> and <a href="#" onclick="return false">Privacy Policy</a>
        </label>
      </div>
      <button class="cb-start-btn" id="cb-start">Start Chat</button>
    </div>

    <div class="cb-wel-brand">Powered by <strong>Aria</strong> from CeylonByte</div>
  </div>

  <!-- SCREEN 2: Chat interface -->
  <div id="cb-chat">
    <div class="cb-head">
      <div style="display:flex;align-items:center;gap:11px;z-index:1">
        <div class="cb-head-av">${img()}</div>
        <div>
          <div class="cb-head-name">Aria · CeylonByte</div>
          <div class="cb-head-status"><div class="cb-dot"></div>AI Assistant &nbsp;·&nbsp; Online</div>
        </div>
      </div>
      <div style="display:flex;gap:7px;z-index:1">
        <button class="cb-hbtn" id="cb-reset" title="New conversation">
          <svg viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.51"/></svg>
        </button>
        <button class="cb-hbtn" id="cb-close-chat" title="Close">
          <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>

    <div class="cb-msgs" id="cb-msgs"></div>

    <div class="cb-foot">
      <div class="cb-input-row">
        <textarea id="cb-input" placeholder="Message Aria…" rows="1" aria-label="Message"></textarea>
        <button id="cb-send">
          <svg viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2" fill="white" stroke="none"/></svg>
        </button>
      </div>
      <div class="cb-brand-tag">CeylonByte</div>
    </div>
  </div>

</div>`;
  document.body.appendChild(root);

  /* ── State ── */
  let isOpen=false,isTyping=false,hasOpened=false,chatStarted=false;
  let userName='',userPhone='';
  const msgs=[];

  /* ── Refs ── */
  const trigger  =document.getElementById('cb-trigger');
  const charEl   =document.getElementById('cb-char');
  const win      =document.getElementById('cb-window');
  const welcome  =document.getElementById('cb-welcome');
  const chatEl   =document.getElementById('cb-chat');
  const msgsEl   =document.getElementById('cb-msgs');
  const inputEl  =document.getElementById('cb-input');
  const sendBtn  =document.getElementById('cb-send');
  const startBtn =document.getElementById('cb-start');
  const nameInp  =document.getElementById('cb-name');
  const phoneInp =document.getElementById('cb-phone');
  const termsChk =document.getElementById('cb-terms');

  /* ── Open / close ── */
  function openWin(){
    isOpen=true;
    trigger.classList.add('open');
    win.classList.add('open');
    if(!hasOpened){
      hasOpened=true;
      charEl.classList.add('laughing');
      setTimeout(()=>charEl.classList.remove('laughing'),2200);
    }
    if(chatStarted) setTimeout(()=>inputEl.focus(),300);
  }

  function closeWin(){
    isOpen=false;
    trigger.classList.remove('open');
    win.classList.remove('open');
  }

  /* Trigger click — simple toggle (icon hides when open) */
  trigger.addEventListener('click',()=>{
    isOpen?closeWin():openWin();
  });

  document.getElementById('cb-wel-close').addEventListener('click',closeWin);
  document.getElementById('cb-close-chat').addEventListener('click',closeWin);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen)closeWin();});

  /* ── 3D parallax ── */
  trigger.addEventListener('mousemove',e=>{
    if(isOpen)return;
    const r=trigger.getBoundingClientRect();
    const dx=(e.clientX-r.left-r.width/2)/(r.width/2);
    const dy=(e.clientY-r.top-r.height/2)/(r.height/2);
    const i=charEl.querySelector('img');
    if(i)i.style.transform=`perspective(500px) rotateY(${dx*15}deg) rotateX(${-dy*11}deg) scale(1.07)`;
  });
  trigger.addEventListener('mouseleave',()=>{
    const i=charEl.querySelector('img');
    if(i)i.style.transform='';
  });

  /* ── Start Chat (form submit) ── */
  startBtn.addEventListener('click',async ()=>{
    const name=nameInp.value.trim();
    const phone=phoneInp.value.trim();
    if(!name){nameInp.focus();nameInp.style.borderColor='#ff6b6b';setTimeout(()=>nameInp.style.borderColor='',1500);return;}
    if(!termsChk.checked){termsChk.style.outline='2px solid #ff6b6b';setTimeout(()=>termsChk.style.outline='',1500);return;}
    userName=name;userPhone=phone?'+94'+phone:'';
    chatStarted=true;

    // ── Save lead to Google Sheets + trigger email alert ──
    try {
      await fetch('/api/lead',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({name:userName, phone:userPhone, message:'Started a chat'}),
      });
    } catch(e){ console.warn('[Lead]',e); }

    welcome.classList.add('gone');
    chatEl.classList.add('active');
    const greet=`Welcome, ${userName}! 👋 I'm Aria from CeylonByte. How can I help you today — are you looking to build something or learn more about our services?`;
    botMsg(greet);
    setTimeout(()=>inputEl.focus(),200);
  });

  /* ── Reset to welcome screen ── */
  document.getElementById('cb-reset').addEventListener('click',()=>{
    msgs.length=0;msgsEl.innerHTML='';
    chatStarted=false;userName='';userPhone='';
    nameInp.value='';phoneInp.value='';termsChk.checked=false;
    chatEl.classList.remove('active');
    welcome.classList.remove('gone');
  });

  /* ── Messages ── */
  function scroll(){requestAnimationFrame(()=>{msgsEl.scrollTop=msgsEl.scrollHeight+9999;});}

  function fmt(t){
    return t
      .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
      .replace(/`(.+?)`/g,'<code style="background:rgba(26,184,184,.12);padding:2px 6px;border-radius:4px;font-size:12.5px;font-family:monospace">$1</code>')
      .replace(/\n/g,'<br>');
  }

  function addMsg(role,content){
    const isBot=role==='assistant';
    const el=document.createElement('div');
    el.className='cb-msg '+(isBot?'bot':'user');
    if(isBot){
      el.innerHTML=`<div class="cb-mav">${img()}</div><div class="cb-bbl">${fmt(content)}</div>`;
    }else{
      const initials=userName?userName.slice(0,2).toUpperCase():'You';
      el.innerHTML=`<div class="cb-uav">${initials}</div><div class="cb-bbl">${fmt(content)}</div>`;
    }
    msgsEl.appendChild(el);
    const tsEl=document.createElement('div');
    tsEl.className='cb-ts';tsEl.textContent=tsNow();
    msgsEl.appendChild(tsEl);
    scroll();
  }

  function botMsg(c){msgs.push({role:'assistant',content:c});addMsg('assistant',c);}
  function userMsg(c){msgs.push({role:'user',content:c});addMsg('user',c);}

  /* ── Typing ── */
  let typEl=null;
  function showTyping(){
    typEl=document.createElement('div');typEl.className='cb-msg bot';
    typEl.innerHTML=`<div class="cb-mav">${img()}</div><div class="cb-bbl cb-typing"><span></span><span></span><span></span></div>`;
    msgsEl.appendChild(typEl);scroll();
  }
  function hideTyping(){if(typEl){typEl.remove();typEl=null;}}

  /* ── Send ── */
  async function send(text){
    const t=text.trim();
    if(!t||isTyping)return;
    userMsg(t);inputEl.value='';autoResize();
    isTyping=true;sendBtn.disabled=true;showTyping();
    try{
      const context=userName?`User name: ${userName}. `:'';
      const res=await fetch('/api/chat',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          messages:msgs.filter(m=>m.role!=='system'),
          systemPrompt:context+SYSTEM,
          userName:userName,
          userPhone:userPhone,
        }),
      });
      if(!res.ok)throw new Error('HTTP '+res.status);
      const data=await res.json();
      hideTyping();
      botMsg(data.content?.[0]?.text??'Sorry, something went wrong!');
    }catch{
      hideTyping();
      botMsg("I'm having a connection issue right now. Please reach us at **ceylonbyte@gmail.com** or call **+94 75 968 5105** — we'll respond within 24 hours.");
    }finally{
      isTyping=false;sendBtn.disabled=false;inputEl.focus();scroll();
    }
  }

  sendBtn.addEventListener('click',e=>{e.stopPropagation();send(inputEl.value);});
  inputEl.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send(inputEl.value);}});
  inputEl.addEventListener('input',autoResize);
  function autoResize(){inputEl.style.height='auto';inputEl.style.height=Math.min(inputEl.scrollHeight,100)+'px';}

})();