const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const sidebar = $('#sidebar'), toast = $('#toast');
let chats = [], activeChat = [], isEnglish = false;

function notify(message){ toast.textContent=message; toast.classList.add('show'); clearTimeout(notify.timer); notify.timer=setTimeout(()=>toast.classList.remove('show'),2400); }
function switchView(name){
  $$('.view').forEach(v=>v.classList.remove('active'));
  $(`#${name}View`).classList.add('active');
  $$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===name));
  $('#topTitle').textContent={chat:'المحادثة',keys:'إدارة المفاتيح',models:'النماذج'}[name];
  sidebar.classList.remove('open');
}
$$('.nav-item').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.view)));
$('#openSidebar').onclick=()=>sidebar.classList.add('open');
$('#closeSidebar').onclick=()=>sidebar.classList.remove('open');
$('#newChat').onclick=()=>{activeChat=[];$('#messages').innerHTML='';$('#messages').classList.remove('has-messages');$('#welcome').style.display='block';$('#promptInput').focus();switchView('chat');};
$('#clearHistory').onclick=()=>{chats=[];renderHistory();notify('تم مسح سجل الواجهة التجريبية');};
function renderHistory(){const box=$('#historyList');box.innerHTML=chats.length?'':'<p class="empty-history">محادثاتك الجديدة راح تظهر هنا.</p>';chats.forEach((c,i)=>{const b=document.createElement('button');b.className='history-item';b.textContent=c.title;b.onclick=()=>{activeChat=c.messages.slice();renderMessages();switchView('chat');};box.appendChild(b);});}
function addMessage(role,text){const wrap=document.createElement('div');wrap.className=`message ${role}`;const av=document.createElement('div');av.className='message-avatar';av.textContent=role==='user'?'أ':'N';const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=text;wrap.append(av,bubble);$('#messages').appendChild(wrap);$('#messages').scrollTop=$('#messages').scrollHeight;}
function renderMessages(){$('#messages').innerHTML='';$('#welcome').style.display=activeChat.length?'none':'block';$('#messages').classList.toggle('has-messages',!!activeChat.length);activeChat.forEach(m=>addMessage(m.role,m.text));}
let userApiKey = localStorage.getItem('nexa-user-api-key') || '';
let selectedFastModel = null;

function getConfiguredKeys(){
  return userApiKey.trim() ? [userApiKey.trim()] : [];
}

function updateApiStatus(){
  const hasKey = !!userApiKey.trim();
  $('#apiStatus').textContent = hasKey
    ? '✦ مفتاح Gemini جاهز — اختيار النموذج تلقائي'
    : '✦ أضف مفتاح Gemini من إدارة المفاتيح';
  $('#connectionText').textContent = hasKey ? 'المفتاح مضاف' : 'لا يوجد مفتاح';
  const dot = $('.connection i');
  if(dot) dot.style.background = hasKey ? '#5dd8a3' : '#e0b76a';
}

function modelVersion(name){
  const match = name.match(/gemini-(\d+)(?:\.(\d+))?/i);
  return match ? [Number(match[1]), Number(match[2] || 0)] : [0, 0];
}

async function discoverFastModel(key){
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`
  );
  const data = await response.json().catch(() => ({}));

  if(!response.ok){
    throw new Error(data.error?.message || `تعذر جلب النماذج (${response.status})`);
  }

  const models = (data.models || []).filter(model =>
    model.supportedGenerationMethods?.includes('generateContent') &&
    /^models\/gemini-/i.test(model.name || '')
  );

  const flashLite = models
    .filter(model => /flash-lite/i.test(model.name))
    .sort((a,b) => {
      const av = modelVersion(a.name);
      const bv = modelVersion(b.name);
      return bv[0] - av[0] || bv[1] - av[1];
    });

  const flash = models
    .filter(model => /flash/i.test(model.name) && !/flash-lite/i.test(model.name))
    .sort((a,b) => {
      const av = modelVersion(a.name);
      const bv = modelVersion(b.name);
      return bv[0] - av[0] || bv[1] - av[1];
    });

  const chosen = flashLite[0] || flash[0];
  if(!chosen) throw new Error('مفتاحك ما يعرض أي نموذج Gemini Flash يدعم المحادثة.');

  return chosen.name.replace(/^models\//, '');
}

async function askGemini(prompt){
  const key = userApiKey.trim();
  if(!key) throw new Error('أضف مفتاح Gemini من صفحة إدارة المفاتيح أولاً.');

  if(!selectedFastModel){
    selectedFastModel = await discoverFastModel(key);
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selectedFastModel)}:generateContent?key=${encodeURIComponent(key)}`,
    {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        contents:[{role:'user',parts:[{text:prompt}]}]
      })
    }
  );

  const data = await response.json().catch(() => ({}));
  if(!response.ok){
    selectedFastModel = null;
    throw new Error(data.error?.message || `Gemini API error: ${response.status}`);
  }

  const answer = data.candidates?.[0]?.content?.parts
    ?.map(part => part.text || '')
    .join('\n')
    .trim();

  if(!answer) throw new Error('وصل رد فارغ من Gemini. جرّب مرة ثانية.');
  return answer;
}
async function sendPrompt(text){
  const prompt=text.trim(); if(!prompt)return;
  $('#welcome').style.display='none'; $('#messages').classList.add('has-messages');
  activeChat.push({role:'user',text:prompt}); addMessage('user',prompt);
  const loading=document.createElement('div'); loading.className='message assistant';
  loading.innerHTML='<div class="message-avatar">N</div><div class="bubble">جاري التفكير <span class="typing-dots">•••</span></div>';
  $('#messages').appendChild(loading); $('#messages').scrollTop=$('#messages').scrollHeight;
  $('#sendBtn').disabled=true;
  try{
    const answer=await askGemini(prompt);
    loading.querySelector('.bubble').textContent=answer;
    activeChat.push({role:'assistant',text:answer});
  }catch(err){
    loading.querySelector('.bubble').textContent='تعذر الحصول على رد: '+err.message;
  }finally{
    $('#sendBtn').disabled=false;
    if(!chats.length||chats[chats.length-1].messages!==activeChat) chats.push({title:prompt.slice(0,28),messages:activeChat});
    else chats[chats.length-1].title=prompt.slice(0,28);
    renderHistory(); $('#messages').scrollTop=$('#messages').scrollHeight;
  }
}
$('#chatForm').addEventListener('submit',e=>{e.preventDefault();const input=$('#promptInput');sendPrompt(input.value);input.value='';input.style.height='auto';});
$('#promptInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#chatForm').requestSubmit();}});
$('#promptInput').addEventListener('input',e=>{e.target.style.height='auto';e.target.style.height=Math.min(e.target.scrollHeight,170)+'px';});
$$('.suggestion').forEach(b=>b.onclick=()=>{switchView('chat');$('#promptInput').value=b.dataset.prompt;$('#promptInput').focus();});
$('#themeToggle').onclick=()=>{document.body.classList.toggle('light');localStorage.setItem('nexa-theme',document.body.classList.contains('light')?'light':'dark');};
if(localStorage.getItem('nexa-theme')==='light')document.body.classList.add('light');
$('#langToggle').onclick=()=>notify('النسخة الإنجليزية قيد الإعداد — الواجهة الحالية عربية.');

$('#toggleKey').onclick=()=>{
  const input=$('#keyValue');
  input.type=input.type==='password'?'text':'password';
  $('#toggleKey').textContent=input.type==='password'?'إظهار':'إخفاء';
};
$('#keyValue').type='password';

function renderKeys(){
  const list=$('#keyList');
  const hasKey=!!userApiKey.trim();
  $('#keyCount').textContent=hasKey?'1 مفتاح':'0 مفاتيح';
  list.innerHTML='';

  if(!hasKey){
    list.innerHTML='<div class="empty-state"><span>⌘</span><b>ماكو مفتاح مضاف</b><p>أدخل مفتاح Gemini الخاص بك حتى تستخدم Nexa AI.</p></div>';
    updateApiStatus();
    return;
  }

  const row=document.createElement('div');
  row.className='key-row';
  const icon=document.createElement('div');
  icon.className='key-symbol';
  icon.textContent='✦';
  const info=document.createElement('div');
  info.className='key-info';
  const name=document.createElement('b');
  name.textContent='مفتاح Gemini الخاص بك';
  const val=document.createElement('small');
  val.textContent='••••••••'+userApiKey.slice(-4);
  const source=document.createElement('small');
  source.textContent='محفوظ على هذا المتصفح';
  const del=document.createElement('button');
  del.className='delete-key';
  del.textContent='حذف';
  del.onclick=()=>{
    userApiKey='';
    selectedFastModel=null;
    localStorage.removeItem('nexa-user-api-key');
    renderKeys();
    notify('تم حذف مفتاح Gemini');
  };
  info.append(name,val,source);
  row.append(icon,info,del);
  list.append(row);
  updateApiStatus();
}

$('#keyForm').addEventListener('submit',e=>{
  e.preventDefault();
  const value=$('#keyValue').value.trim();
  if(!value){
    notify('أدخل مفتاح Gemini أولاً');
    return;
  }

  userApiKey=value;
  selectedFastModel=null;
  localStorage.setItem('nexa-user-api-key',userApiKey);
  $('#keyValue').value='';
  $('#keyValue').type='password';
  $('#toggleKey').textContent='إظهار';
  renderKeys();
  notify('تم حفظ مفتاحك بهذا المتصفح');
});

renderKeys();renderHistory();updateApiStatus();
