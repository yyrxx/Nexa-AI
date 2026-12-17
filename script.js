
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const sidebar = $('#sidebar');
const toast = $('#toast');

let chats = [];
let activeChat = [];
let isEnglish = false;

// ضع مفاتيح Gemini الثمانية هنا
const geminiKeys = [
  "AIzaSyAXLx8gB48tMR7WCT-1YIdXAYyIwMK5s28",
  "AIzaSyB75nj3rglyQ0qS6RKkuEG_Zrdf0ySM7hI",
  "AIzaSyADvNJTyhWsNgUbPACWx3eJ8jX6uWtCn8Y",
  "AIzaSyCMMV4BEqL41M5ejmGOZgnDMgu-rO3w9w0",
  "AIzaSyDjRNjx7bRhN6HTQC5Go2DKRObgqmAkNds",
  "AIzaSyCkHLdlBbIAf06GRiK7h2pfJkAc1P2FyFM",
  "AIzaSyDg2q6xmFeFvaJJhEmdO3TGMHYIePJLdqU",
  "AIzaSyBwpIh4hEnpu-VzOFF44dqyOBp71SyRqGM"
];

let demoKeys = [];

function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function switchView(name) {
  $$('.view').forEach(v => v.classList.remove('active'));
  $(`#${name}View`).classList.add('active');

  $$('.nav-item').forEach(b =>
    b.classList.toggle('active', b.dataset.view === name)
  );

  $('#topTitle').textContent = {
    chat: 'المحادثة',
    keys: 'إدارة المفاتيح',
    models: 'النماذج'
  }[name];

  sidebar.classList.remove('open');
}

$$('.nav-item').forEach(b =>
  b.addEventListener('click', () => switchView(b.dataset.view))
);

$('#openSidebar').onclick = () => sidebar.classList.add('open');
$('#closeSidebar').onclick = () => sidebar.classList.remove('open');

$('#newChat').onclick = () => {
  activeChat = [];
  $('#messages').innerHTML = '';
  $('#messages').classList.remove('has-messages');
  $('#welcome').style.display = 'block';
  $('#promptInput').focus();
  switchView('chat');
};

$('#clearHistory').onclick = () => {
  chats = [];
  renderHistory();
  notify('تم مسح سجل الواجهة التجريبية');
};

function renderHistory() {
  const box = $('#historyList');

  box.innerHTML = chats.length
    ? ''
    : '<p class="empty-history">محادثاتك الجديدة راح تظهر هنا.</p>';

  chats.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'history-item';
    b.textContent = c.title;

    b.onclick = () => {
      activeChat = c.messages.slice();
      renderMessages();
      switchView('chat');
    };

    box.appendChild(b);
  });
}

function addMessage(role, text) {
  const wrap = document.createElement('div');
  wrap.className = `message ${role}`;

  const av = document.createElement('div');
  av.className = 'message-avatar';
  av.textContent = role === 'user' ? 'أ' : 'N';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  wrap.append(av, bubble);
  $('#messages').appendChild(wrap);
  $('#messages').scrollTop = $('#messages').scrollHeight;
}

function renderMessages() {
  $('#messages').innerHTML = '';

  $('#welcome').style.display = activeChat.length ? 'none' : 'block';

  $('#messages').classList.toggle(
    'has-messages',
    !!activeChat.length
  );

  activeChat.forEach(m => addMessage(m.role, m.text));
}

function getConfiguredKeys() {
  return [...new Set([
    ...geminiKeys,
    ...demoKeys.map(k => k.value)
  ].map(k => String(k).trim()).filter(Boolean))];
}

function updateApiStatus() {
  const count = getConfiguredKeys().length;

  $('#apiStatus').textContent = count
    ? `✦ ${count} مفاتيح Gemini محمّلة`
    : '✦ أضف مفاتيح Gemini داخل script.js';

  $('#connectionText').textContent = count
    ? 'Gemini جاهز'
    : 'لا توجد مفاتيح';

  const dot = $('.connection i');

  if (dot) {
    dot.style.background = count ? '#5dd8a3' : '#e0b76a';
  }
}

async function askGemini(prompt) {
  const keys = getConfiguredKeys();

  if (!keys.length) {
    throw new Error('ماكو مفاتيح Gemini. أضف مفاتيحك داخل script.js.');
  }

  const model = $('#modelSelect').value;
  let lastError = 'تعذر الاتصال بـ Gemini.';

  for (const key of keys) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ text: prompt }]
              }
            ]
          })
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        lastError = data.error?.message ||
          `Gemini API error: ${response.status}`;

        if ([400, 401, 403, 429].includes(response.status)) {
          continue;
        }

        throw new Error(lastError);
      }

      const answer = data.candidates?.[0]?.content?.parts
        ?.map(p => p.text || '')
        .join('\n')
        .trim();

      if (!answer) {
        throw new Error('وصل رد فارغ من Gemini. جرّب مرة ثانية.');
      }

      return answer;

    } catch (err) {
      lastError = err.message || lastError;

      if (err instanceof TypeError) {
        throw new Error(
          'تعذر الاتصال بالشبكة. تأكد من الإنترنت وإعدادات المتصفح.'
        );
      }
    }
  }

  throw new Error(lastError);
}

async function sendPrompt(text) {
  const prompt = text.trim();

  if (!prompt) return;

  $('#welcome').style.display = 'none';
  $('#messages').classList.add('has-messages');

  activeChat.push({
    role: 'user',
    text: prompt
  });

  addMessage('user', prompt);

  const loading = document.createElement('div');
  loading.className = 'message assistant';

  loading.innerHTML =
    '<div class="message-avatar">N</div>' +
    '<div class="bubble">جاري التفكير <span class="typing-dots">•••</span></div>';

  $('#messages').appendChild(loading);
  $('#messages').scrollTop = $('#messages').scrollHeight;

  $('#sendBtn').disabled = true;

  try {
    const answer = await askGemini(prompt);

    loading.querySelector('.bubble').textContent = answer;

    activeChat.push({
      role: 'assistant',
      text: answer
    });

  } catch (err) {
    loading.querySelector('.bubble').textContent =
      'تعذر الحصول على رد: ' + err.message;

  } finally {
    $('#sendBtn').disabled = false;

    if (
      !chats.length ||
      chats[chats.length - 1].messages !== activeChat
    ) {
      chats.push({
        title: prompt.slice(0, 28),
        messages: activeChat
      });
    } else {
      chats[chats.length - 1].title = prompt.slice(0, 28);
    }

    renderHistory();
    $('#messages').scrollTop = $('#messages').scrollHeight;
  }
}

$('#chatForm').addEventListener('submit', e => {
  e.preventDefault();

  const input = $('#promptInput');

  sendPrompt(input.value);

  input.value = '';
  input.style.height = 'auto';
});

$('#promptInput').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    $('#chatForm').requestSubmit();
  }
});

$('#promptInput').addEventListener('input', e => {
  e.target.style.height = 'auto';
  e.target.style.height =
    Math.min(e.target.scrollHeight, 170) + 'px';
});

$$('.suggestion').forEach(b => {
  b.onclick = () => {
    switchView('chat');
    $('#promptInput').value = b.dataset.prompt;
    $('#promptInput').focus();
  };
});

$('#themeToggle').onclick = () => {
  document.body.classList.toggle('light');

  localStorage.setItem(
    'nexa-theme',
    document.body.classList.contains('light') ? 'light' : 'dark'
  );
};

if (localStorage.getItem('nexa-theme') === 'light') {
  document.body.classList.add('light');
}

$('#langToggle').onclick = () =>
  notify('النسخة الإنجليزية قيد الإعداد — الواجهة الحالية عربية.');

$$('[data-model]').forEach(b => {
  b.onclick = () => {
    $('#modelSelect').value = b.dataset.model;
    switchView('chat');
    notify('تم اختيار ' + b.dataset.model);
  };
});

$('#toggleKey').onclick = () => {
  const input = $('#keyValue');

  input.type = input.type === 'password' ? 'text' : 'password';

  $('#toggleKey').textContent =
    input.type === 'password' ? 'إظهار' : 'إخفاء';
};

$('#keyValue').type = 'password';

function renderKeys() {
  const list = $('#keyList');
  const configured = geminiKeys.filter(k => k.trim());
  const total = configured.length + demoKeys.length;

  $('#keyCount').textContent = `${total} مفاتيح`;
  list.innerHTML = '';

  if (!total) {
    list.innerHTML =
      '<div class="empty-state">' +
      '<span>⌘</span>' +
      '<b>ماكو مفاتيح مضافة</b>' +
      '<p>أضف مفاتيحك داخل ملف script.js أو أضف مفتاحاً مؤقتاً من هنا.</p>' +
      '</div>';

    updateApiStatus();
    return;
  }

  configured.forEach((value, i) => {
    const row = document.createElement('div');
    row.className = 'key-row';

    const icon = document.createElement('div');
    icon.className = 'key-symbol';
    icon.textContent = '✦';

    const info = document.createElement('div');
    info.className = 'key-info';

    const name = document.createElement('b');
    name.textContent = `مفتاح script.js #${i + 1}`;

    const val = document.createElement('small');
    val.textContent = '••••••••' + String(value).slice(-4);

    const source = document.createElement('small');
    source.textContent = 'محمّل من ملف script.js';

    info.append(name, val, source);
    row.append(icon, info);
    list.append(row);
  });

  demoKeys.forEach((k, i) => {
    const row = document.createElement('div');
    row.className = 'key-row';

    const icon = document.createElement('div');
    icon.className = 'key-symbol';
    icon.textContent = '＋';

    const info = document.createElement('div');
    info.className = 'key-info';

    const name = document.createElement('b');
    name.textContent = k.name;

    const val = document.createElement('small');
    val.textContent = '••••••••' + k.value.slice(-4);

    const del = document.createElement('button');
    del.className = 'delete-key';
    del.textContent = 'حذف';

    del.onclick = () => {
      demoKeys.splice(i, 1);
      renderKeys();
    };

    info.append(name, val);
    row.append(icon, info, del);
    list.append(row);
  });

  updateApiStatus();
}

$('#keyForm').addEventListener('submit', e => {
  e.preventDefault();

  demoKeys.push({
    name: $('#keyName').value.trim(),
    value: $('#keyValue').value.trim()
  });

  $('#keyName').value = '';
  $('#keyValue').value = '';
  $('#keyValue').type = 'password';
  $('#toggleKey').textContent = 'إظهار';

  renderKeys();
  notify('انضاف المفتاح مؤقتاً لهذه الجلسة فقط');
});

renderKeys();
renderHistory();
updateApiStatus();
