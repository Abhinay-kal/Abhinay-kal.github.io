// Home page behaviour: request panel tabs, phone menu, AI chat. No libraries.

// 1. Request panel. Every response is already in the HTML, so switching is instant.
const tabs = [...document.querySelectorAll('.tab')];
const panes = document.querySelector('.panes');

function selectTab(tab, { instant = false } = {}) {
  // Keyboard users switch often, so their switches skip the fade.
  panes.classList.toggle('is-instant', instant);
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).classList.toggle('is-on', on);
  }
}

tabs.forEach((tab, i) => {
  // detail is 0 when the click came from Enter or Space
  tab.addEventListener('click', (e) => selectTab(tab, { instant: e.detail === 0 }));
  tab.addEventListener('keydown', (e) => {
    const last = tabs.length - 1;
    const next = {
      ArrowDown: i === last ? 0 : i + 1, ArrowRight: i === last ? 0 : i + 1,
      ArrowUp: i === 0 ? last : i - 1, ArrowLeft: i === 0 ? last : i - 1,
      Home: 0, End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    selectTab(tabs[next], { instant: true });
    tabs[next].focus();
  });
});

// 2. Phone menu: the browser opens and closes it (popover); links also close it.
const menu = document.getElementById('menu');
menu.addEventListener('click', (e) => {
  if (e.target.closest('a, button')) menu.hidePopover?.();
});

// 3. AI chat, answered by the Cloudflare Worker in /worker.
const CHAT_API = 'https://abhinay-copilot.abhinay-kal.workers.dev';
const chat = document.getElementById('chat');
const log = chat.querySelector('.chat__log');
const form = document.getElementById('chat-form');
const input = form.elements.question;
const send = form.querySelector('button');
const history = [];

document.querySelectorAll('[data-chat]').forEach((b) => b.addEventListener('click', () => {
  chat.showModal();
  input.focus();
}));
// A click on the dimmed area lands on the dialog element itself.
chat.addEventListener('click', (e) => { if (e.target === chat) chat.close(); });

function addMessage(text, mine = false) {
  const el = document.createElement('p');
  el.className = mine ? 'msg msg--me' : 'msg';
  el.textContent = text; // never innerHTML: replies come from a language model
  log.append(el);
  log.scrollTop = log.scrollHeight;
  return el;
}

async function ask(question) {
  if (send.disabled) return;
  send.disabled = true;
  chat.querySelector('.chat__ideas')?.remove();
  addMessage(question, true);
  history.push({ role: 'user', content: question });
  const answer = addMessage('Writing an answer…');
  try {
    const res = await fetch(CHAT_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history.slice(-6) }),
      signal: AbortSignal.timeout(30000),
    });
    const data = await res.json();
    if (!data.reply) throw new Error(data.error || 'No reply');
    answer.textContent = data.reply;
    history.push({ role: 'assistant', content: data.reply });
  } catch {
    history.pop(); // a failed question should not be sent again as context
    answer.textContent = 'The AI did not answer. Try again in a minute, or use Email me on the page.';
  }
  log.scrollTop = log.scrollHeight;
  send.disabled = false;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const question = input.value.trim();
  if (!question) return;
  input.value = '';
  ask(question);
});
chat.querySelectorAll('.chat__ideas button').forEach((b) =>
  b.addEventListener('click', () => { ask(b.textContent); input.focus(); }));
