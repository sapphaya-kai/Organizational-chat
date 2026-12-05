'use strict';

(function () {
  const icons = {
    hash: '<path d="M5 9h14M4 15h14M11 4 7 20m10-16-4 16"/>',
    building: '<path d="M4 21h16M6 21V5l7-2v18m0-13h5v13M9 8h1M9 12h1m-1 4h1m6-4h1m-1 4h1"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4"/><circle cx="9.5" cy="7.5" r="3.5"/><path d="M16 4.2a3.5 3.5 0 0 1 0 6.6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    panel: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M14 5v14"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0"/>',
    bellOff: '<path d="m3 3 18 18M7 7a6 6 0 0 0-1 3c0 5-3 5-3 7h14m1-4c0-1 0-2-.2-3a6 6 0 0 0-6-6m-2 16a2 2 0 0 0 4 0"/>',
    pin: '<path d="m13 3 8 8-3 1-3 3v3l-1 1-9-9 1-1h3l3-3 1-3ZM9 15l-6 6"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    clip: '<path d="m8 13 6-6a2.5 2.5 0 1 1 3.5 3.5l-7 7a4.5 4.5 0 0 1-6.4-6.4l7.4-7.4a6 6 0 0 1 8.5 8.5l-7 7"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14a4.5 4.5 0 0 0 8 0m-7-4h.01m6 0h.01"/>',
    send: '<path d="M21 3 3 10l7 3 3 7 8-17Zm0 0L10 13"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Zm0 0v6h6M8 14h8m-8 3h5"/>',
    download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
    message: '<path d="M20 11a7 7 0 0 1-7 7H9l-5 3v-5a7 7 0 0 1-2-5 7 7 0 0 1 7-7h4a7 7 0 0 1 7 7Z"/><path d="M8 11h.01m3 0h.01m3 0h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    shield: '<path d="M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/>',
    reply: '<path d="m9 5-6 6 6 6m-6-6h9a7 7 0 0 1 7 7v1"/>',
    brand: '<rect width="48" height="48" rx="14" fill="#6b50dd" stroke="none"/><path d="M32 16h2a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-2v4l-5-4h-5a5 5 0 0 1-5-5" stroke="#ddd6ff" stroke-width="2.4"/><path d="M13 12h14a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-8l-5 4v-4h-1a5 5 0 0 1-5-5v-7a5 5 0 0 1 5-5Z" fill="white" stroke="none"/><path d="M15 20.5h.01m5 0h.01m5 0h.01" stroke="#6b50dd" stroke-width="2.8"/>'
  };

  const people = {
    may: { name: 'เมย์ · อรพรรณ', short: 'เมย์', tone: 'rose', role: 'ผู้จัดการโครงการ', initial: 'ม', photo: '0% 0%', status: 'online' },
    ton: { name: 'ต้น · ธนวัฒน์', short: 'ต้น', tone: 'blue', role: 'ทีมออกแบบ', initial: 'ต', photo: '100% 0%', status: 'online' },
    mint: { name: 'มิ้นท์ · พิมพ์ชนก', short: 'มิ้นท์', tone: 'teal', role: 'ทีมประสานงาน', initial: 'ม', photo: '0% 100%', status: 'online' },
    golf: { name: 'กอล์ฟ · กิตติ', short: 'กอล์ฟ', tone: 'amber', role: 'ทีมพัฒนา', initial: 'ก', photo: '100% 100%' },
    me: { name: 'นัท · ณัฐวุฒิ', short: 'นัท', tone: 'violet', role: 'ทีมพัฒนา', initial: 'น' }
  };
  const allMembers = ['may', 'ton', 'mint', 'golf', 'me'];
  const roomSeeds = {
    general: { name: 'ทั่วไป', tone: 'violet', description: 'อัปเดตข่าวสาร ถามเรื่องงาน และคุยเรื่องที่เกี่ยวกับทุกคนในทีม', members: allMembers, pin: 'general-1' },
    studio: { name: 'โปรเจกต์สตูดิโอ', tone: 'teal', description: 'ติดตามงานออกแบบและแผนส่งมอบของโปรเจกต์สตูดิโอ', members: allMembers },
    news: { name: 'ประกาศ', tone: 'amber', description: 'ประกาศและข่าวสารสำหรับทุกคนในองค์กร', members: allMembers },
    help: { name: 'ถาม–ตอบงาน', tone: 'blue', description: 'พื้นที่ถามคำถามและขอความช่วยเหลือเรื่องงาน', members: allMembers },
    break: { name: 'มุมพักเบรก', tone: 'rose', description: 'พื้นที่คุยเรื่องนอกเวลางานและชวนกันไปพัก', members: allMembers }
  };
  const brief = { name: 'Project Brief.pdf', size: 'PDF', url: './assets/project-brief.pdf' };
  const schedule = { name: 'ตารางงานทีม.csv', size: 'CSV', url: './assets/team-schedule.csv' };
  const seedTimes = (time) => `2026-12-04T${time}:00+07:00`;
  const seed = {
    general: [
      { id: 'general-1', author: 'may', sent: seedTimes('09:05'), text: 'สวัสดีทุกคน ☀️ วันจันทร์เรามีประชุมทีมเวลา 10:00 น. นะคะ ฝากอัปเดตงานของตัวเองในตารางทีมก่อนประชุมด้วยค่ะ', pinLabel: 'ประชุมทีมวันจันทร์ เวลา 10:00 น.', file: schedule, reactions: { '👍': 3, '💜': 2 } },
      { id: 'general-2', author: 'ton', sent: seedTimes('09:12'), text: 'รับทราบครับ ผมแนบบรีฟโปรเจกต์ฉบับล่าสุดไว้ให้ทีมดูก่อนประชุมครับ', file: brief },
      { id: 'general-3', author: 'mint', sent: seedTimes('09:18'), text: 'ขอบคุณค่ะต้น เดี๋ยวจะรวบรวมคำถามของทีมไว้คุยพร้อมกันวันจันทร์นะคะ 🙌', reactions: { '🙌': 2 } },
      { id: 'general-4', author: 'golf', sent: seedTimes('09:24'), text: 'ผมอัปเดตส่วนของทีมพัฒนาในตารางแล้วครับ' }
    ],
    studio: [{ id: 'studio-1', author: 'ton', sent: seedTimes('09:01'), text: 'ฝากทีมช่วยดูบรีฟก่อนเริ่มทำแบบร่างนะครับ', file: brief }, { id: 'studio-2', author: 'may', sent: seedTimes('09:20'), text: 'ได้ค่ะ เราจะสรุปขอบเขตงานในที่ประชุมวันจันทร์อีกครั้งนะคะ' }],
    news: [{ id: 'news-1', author: 'may', sent: seedTimes('09:06'), text: 'ประชุมทีมประจำสัปดาห์ทุกวันจันทร์ เวลา 10:00 น. ค่ะ' }],
    help: [],
    break: [{ id: 'break-1', author: 'golf', sent: seedTimes('09:17'), text: 'ใครมีร้านกาแฟแถวออฟฟิศแนะนำบ้างครับ ☕' }],
    'dm-may': [{ id: 'dm-may-1', author: 'may', sent: seedTimes('09:11'), text: 'นัทคะ ฝากดูตารางงานของทีมพัฒนาให้หน่อยได้ไหมคะ?', file: schedule }],
    'dm-ton': [{ id: 'dm-ton-1', author: 'ton', sent: seedTimes('09:15'), text: 'นัทครับ สะดวกคุยเรื่องบรีฟสัก 10 นาทีช่วงบ่ายไหมครับ?' }],
    'dm-mint': [{ id: 'dm-mint-1', author: 'mint', sent: seedTimes('09:19'), text: 'เดี๋ยวส่งรายการคำถามที่ทีมรวบรวมไว้ให้นะคะ' }],
    'dm-golf': []
  };

  const key = 'wongkui-demo-v1';
  const baseline = {
    active: 'general', customRooms: {}, messages: structuredClone(seed), directs: ['may', 'ton', 'mint', 'golf'],
    unread: { studio: 2, 'dm-ton': 1 }, muted: {}, reactions: {}, presence: 'online'
  };
  let state = structuredClone(baseline);
  try {
    const saved = localStorage.getItem(key);
    if (saved) state = { ...state, ...JSON.parse(saved) };
  } catch {
    // The chat remains available for the current session when storage is blocked.
  }
  const drafts = new Map();
  const $ = (id) => document.getElementById(id);
  const input = $('message-input');
  const dialog = $('dialog');
  const compact = matchMedia('(max-width: 980px)');
  const mobile = matchMedia('(max-width: 690px)');
  const today = new Intl.DateTimeFormat('th-TH', { dateStyle: 'long', timeZone: 'Asia/Bangkok' });
  const time = new Intl.DateTimeFormat('th-TH', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Bangkok' });
  const emojis = [
    ['👍', 'ถูกใจ'], ['💜', 'หัวใจสีม่วง'], ['🙌', 'ยกมือ'], ['😊', 'ยิ้ม'], ['🎉', 'ฉลอง'], ['👏', 'ปรบมือ'],
    ['✅', 'เรียบร้อย'], ['🙏', 'ขอบคุณ'], ['👀', 'กำลังดู'], ['💡', 'ไอเดีย'], ['✨', 'ประกาย'], ['☕', 'กาแฟ']
  ];
  if (!roomSeeds[state.active] && !Object.hasOwn(state.customRooms, state.active) && !Object.hasOwn(people, state.active.replace(/^dm-/, ''))) {
    state.active = 'general';
  }
  let navigationOpen = false;
  let detailsOpen = !compact.matches;
  let toastTimer;
  let modalFocus;
  let reactionTarget;

  function escape(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }

  function icon(name) {
    const viewBox = name === 'brand' ? '0 0 48 48' : '0 0 24 24';
    return `<svg class="icon" viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] ?? ''}</svg>`;
  }

  function iconButton(name, label, attributes) {
    return `<button type="button" class="icon-button compact" aria-label="${escape(label)}" title="${escape(label)}" ${attributes}>${icon(name)}</button>`;
  }

  function persist() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      return true;
    } catch {
      return false;
    }
  }

  function notify(text) {
    $('toast').textContent = text;
    $('toast').hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, 3600);
  }

  function rooms() {
    return { ...roomSeeds, ...state.customRooms };
  }

  function conversation(id = state.active) {
    if (!id.startsWith('dm-')) return rooms()[id];
    const personId = id.slice(3);
    const person = people[personId];
    const currentStatus = person.status === 'online' ? 'ออนไลน์' : 'ออฟไลน์';
    return { name: person.name, tone: person.tone, description: person.role, person: personId, members: [personId, 'me'], currentStatus };
  }

  function presence(personId) {
    return personId === 'me' ? state.presence : people[personId].status;
  }

  function avatar(id, withStatus = false) {
    const person = people[id];
    const status = presence(id);
    const statusDot = withStatus && status && status !== 'offline' ? `<span class="avatar-status ${status}"></span>` : '';
    const photo = person.photo ? ` has-photo" style="--avatar-position:${person.photo}` : '';
    return `<span class="avatar${id === 'me' ? ' avatar-me' : ''}${photo}" aria-hidden="true">${person.initial}${statusDot}</span>`;
  }

  function draft(id = state.active) {
    if (!drafts.has(id)) drafts.set(id, { text: '', file: null, reply: null, reading: false });
    return drafts.get(id);
  }

  function currentMessages() {
    return state.messages[state.active] ?? [];
  }

  function unread(id) {
    return state.unread[id] ? `<span class="unread-count" aria-label="${state.unread[id]} ข้อความใหม่">${state.unread[id]}</span>` : '';
  }

  function renderSidebar() {
    const current = (id) => id === state.active ? ' aria-current="true"' : '';
    $('room-list').innerHTML = Object.entries(rooms()).map(([id, room]) =>
      `<button type="button" class="nav-item" data-room="${id}" data-tone="${escape(room.tone ?? 'violet')}"${current(id)}><span class="nav-room-icon">${icon('hash')}</span><span class="nav-label">${escape(room.name)}</span>${unread(id)}</button>`
    ).join('');
    $('dm-list').innerHTML = state.directs.map((id) =>
      `<button type="button" class="nav-item" data-room="dm-${id}" data-tone="${people[id].tone}"${current(`dm-${id}`)}>${avatar(id, true)}<span class="nav-label">${escape(people[id].name)}</span>${unread(`dm-${id}`)}</button>`
    ).join('');
  }

  function renderHeader() {
    const room = conversation();
    $('app').dataset.tone = room.tone ?? 'violet';
    $('room-symbol').innerHTML = room.person ? avatar(room.person, true) : `<span class="room-symbol">${icon('hash')}</span>`;
    $('room-title').textContent = room.name;
    $('room-subtitle').textContent = room.person
      ? `${room.description} · ${room.currentStatus}`
      : `สมาชิก ${room.members.length} คน · ออนไลน์ ${room.members.filter((id) => presence(id) === 'online').length} คน`;
    const muted = !!state.muted[state.active];
    const muteButton = $('mute-room');
    muteButton.innerHTML = icon(muted ? 'bellOff' : 'bell');
    muteButton.setAttribute('aria-pressed', String(muted));
    muteButton.title = muted ? 'เปิดเสียงแจ้งเตือน' : 'ปิดเสียงแจ้งเตือน';
    muteButton.setAttribute('aria-label', 'ปิดเสียงแจ้งเตือน');
    $('open-profile').innerHTML = avatar('me', true);
    const pinned = currentMessages().find((message) => message.id === room.pin);
    $('pin-slot').innerHTML = pinned ? `<button type="button" class="pin-banner" data-jump="${pinned.id}">
      <span class="pin-emblem">${icon('pin')}</span>
      <span class="pin-labels"><strong>ข้อความปักหมุด</strong><small>${escape(pinned.pinLabel ?? pinned.text)}</small></span>${icon('chevron')}
      </button>` : '';
  }

  function fileMarkup(file) {
    const extension = file.name.split('.').pop().toLowerCase();
    const style = ['csv', 'xlsx', 'xls'].includes(extension) ? ' sheet' : (extension === 'pdf' ? '' : ' other');
    return `<a class="attachment-card" href="${escape(file.url)}" download="${escape(file.name)}" aria-label="ดาวน์โหลด ${escape(file.name)}">
      <span class="file-icon${style}">${icon('file')}</span>
      <span class="file-description"><strong>${escape(file.name)}</strong><small>${escape(file.size)}</small></span>${icon('download')}</a>`;
  }

  function renderMessage(message, lookup) {
    const author = people[message.author];
    const quote = lookup.get(message.reply);
    const counts = { ...message.reactions };
    const mine = state.reactions[message.id] ?? [];
    for (const emoji of mine) counts[emoji] = (counts[emoji] ?? 0) + 1;
    const reactions = Object.entries(counts).map(([emoji, count]) => {
      const label = emojis.find(([value]) => value === emoji)?.[1] ?? emoji;
      return `<button type="button" class="reaction" data-react="${escape(emoji)}" aria-label="${escape(label)} ${count}" aria-pressed="${mine.includes(emoji)}"><span>${escape(emoji)}</span>${count}</button>`;
    }).join('');
    return `<article class="message${message.author === 'me' ? ' is-mine' : ''}" id="${message.id}" data-message="${message.id}" data-tone="${author.tone}">
      ${avatar(message.author)}
      <div class="message-body">
        <div class="message-meta"><strong>${escape(author.short)}</strong>${message.author === 'me' ? '<span class="own-mark">(คุณ)</span>' : ''}<time datetime="${escape(message.sent)}">${time.format(new Date(message.sent))}</time></div>
        ${quote ? `<button type="button" class="quote" data-jump="${quote.id}">${escape(people[quote.author].short)} · ${escape(quote.text || quote.file?.name)}</button>` : ''}
        ${message.text ? `<div class="message-bubble">${escape(message.text)}</div>` : ''}
        ${message.file ? fileMarkup(message.file) : ''}
        ${reactions ? `<div class="reactions">${reactions}</div>` : ''}
      </div>
      <div class="message-actions">
        ${iconButton('smile', 'แสดงความรู้สึก', 'data-reaction-picker')}
        ${iconButton('reply', 'ตอบกลับ', 'data-reply')}
      </div>
    </article>`;
  }

  function renderMessages(scrollToBottom = false) {
    const messages = currentMessages();
    if (!messages.length) {
      $('messages').innerHTML = `<div class="empty-state"><span class="room-symbol">${icon('message')}</span><strong>เริ่มบทสนทนา</strong><p>ส่งข้อความแรกเพื่อเริ่มคุยกัน</p></div>`;
      return;
    }
    const lookup = new Map(messages.map((message) => [message.id, message]));
    let lastDate;
    $('messages').innerHTML = messages.map((message) => {
      const label = today.format(new Date(message.sent));
      const heading = label !== lastDate ? `<div class="date-break">${label === today.format(new Date()) ? `วันนี้ · ${label}` : label}</div>` : '';
      lastDate = label;
      return heading + renderMessage(message, lookup);
    }).join('');
    if (scrollToBottom) $('transcript').scrollTop = $('transcript').scrollHeight;
  }

  function personMarkup(id) {
    const person = people[id];
    const tag = id === 'me' ? 'div' : 'button';
    const attributes = tag === 'button' ? ` type="button" data-contact="${id}"` : '';
    const status = { online: 'ออนไลน์', away: 'ไม่อยู่', offline: 'ออฟไลน์' }[presence(id)] ?? 'ออฟไลน์';
    return `<${tag} class="person-row"${attributes}>${avatar(id, true)}
      <span class="person-labels"><strong>${escape(person.name)}</strong><small>${escape(person.role)} · ${status}</small></span>${id === 'me' ? '<span class="member-you">คุณ</span>' : ''}
      </${tag}>`;
  }

  function renderDetails() {
    const room = conversation();
    const files = currentMessages().filter((message) => message.file).reverse().map((message) => message.file);
    $('details-title').textContent = room.person ? 'ข้อมูลบทสนทนา' : 'ข้อมูลห้อง';
    $('details-content').innerHTML = `
      <div class="details-about"><h3 class="details-about-heading">${icon('info')}${room.person ? 'เกี่ยวกับผู้ติดต่อ' : 'เกี่ยวกับช่องนี้'}</h3>
      <p>${escape(room.description || 'ช่องสนทนาของทีม')}</p></div>
      <section class="details-group"><div class="details-group-title"><h3>สมาชิก <span class="details-count">${room.members.length}</span></h3>
      <button type="button" class="details-link" data-members>ดูทั้งหมด</button></div>
      <div class="details-members">${room.members.slice(0, 4).map(personMarkup).join('')}</div></section>
      <section class="details-group"><div class="details-group-title"><h3>ไฟล์ที่แชร์ <span class="details-count">${files.length}</span></h3></div>
      <div class="details-files">${files.length ? files.map(fileMarkup).join('') : '<p class="details-empty">ยังไม่มีไฟล์ในห้องนี้</p>'}</div></section>`;
  }

  function renderComposer() {
    const room = conversation();
    const currentDraft = draft();
    input.placeholder = `เขียนข้อความถึง ${room.person ? people[room.person].short : `#${room.name}`}...`;
    if (input.value !== currentDraft.text) input.value = currentDraft.text;
    input.style.height = 'auto';
    input.style.height = `${Math.min(100, input.scrollHeight)}px`;
    const quote = currentMessages().find((message) => message.id === currentDraft.reply);
    const quotePreview = $('quote-preview');
    quotePreview.hidden = !quote;
    quotePreview.innerHTML = quote ? `${icon('reply')}<span>ตอบกลับ ${escape(people[quote.author].short)} · ${escape(quote.text || quote.file?.name)}</span>${iconButton('x', 'ยกเลิกการตอบกลับ', 'data-clear-quote')}` : '';
    const filePreview = $('attachment-preview');
    filePreview.hidden = !currentDraft.file && !currentDraft.reading;
    filePreview.innerHTML = !filePreview.hidden
      ? `${icon('clip')}<span>${escape(currentDraft.file?.name ?? 'กำลังเตรียมไฟล์')}</span>${iconButton('x', 'เอาไฟล์แนบออก', 'data-clear-attachment')}`
      : '';
    $('send-message').disabled = currentDraft.reading || !(currentDraft.text.trim() || currentDraft.file);
  }

  function renderLayout() {
    $('app').classList.toggle('navigation-open', navigationOpen);
    $('app').classList.toggle('details-hidden', !detailsOpen);
    $('open-navigation').setAttribute('aria-expanded', String(navigationOpen));
    $('toggle-details').setAttribute('aria-expanded', String(detailsOpen));
    $('drawer-shade').hidden = !navigationOpen && !(compact.matches && detailsOpen);
  }

  function switchRoom(id, { jump, focus = true } = {}) {
    if (!conversation(id)) return;
    if (id.startsWith('dm-') && !state.directs.includes(id.slice(3))) state.directs.push(id.slice(3));
    state.active = id;
    delete state.unread[id];
    persist();
    const hadNavigation = navigationOpen;
    navigationOpen = false;
    if (hadNavigation && compact.matches) detailsOpen = false;
    renderSidebar();
    renderHeader();
    renderMessages(!jump);
    renderComposer();
    renderDetails();
    renderLayout();
    if (jump) jumpTo(jump);
    else if (focus && hadNavigation) $('open-navigation').focus();
    else if (focus) {
      [...$('workspace-panel').querySelectorAll('[data-room]')].find((button) => button.dataset.room === id)?.focus();
    }
  }

  function jumpTo(id) {
    const item = document.getElementById(id);
    if (!item || !item.matches('[data-message]')) return;
    item.scrollIntoView({ block: 'center', behavior: 'instant' });
    item.classList.remove('is-target');
    requestAnimationFrame(() => item.classList.add('is-target'));
  }

  function showDialog(title, body, focus = '#dialog-body button') {
    modalFocus = document.activeElement;
    $('dialog-title').textContent = title;
    $('dialog-body').innerHTML = body;
    dialog.showModal();
    dialog.querySelector(focus)?.focus();
  }

  function openDirectory(members = allMembers) {
    showDialog(members === allMembers ? 'เพื่อนร่วมงาน' : 'สมาชิกในบทสนทนา',
      `<div class="details-members">${members.map(personMarkup).join('')}</div>`);
  }

  function openNewRoom() {
    showDialog('สร้างช่องสนทนา', `<form id="create-room-form" class="dialog-fields">
      <label>ชื่อช่อง<input name="name" required maxlength="32" placeholder="เช่น ทีมการตลาด"></label>
      <label>คำอธิบาย<textarea name="description" maxlength="160" placeholder="ช่องนี้ใช้คุยเรื่องอะไร"></textarea></label>
      <p class="dialog-error" role="status" hidden></p>
      <button type="submit" class="primary-button dialog-submit">สร้างช่อง</button></form>`, '#dialog-body input');
    $('create-room-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const name = String(form.get('name')).trim().replace(/^#+\s*/, '');
      if (!name || Object.values(rooms()).some((room) => room.name.toLowerCase() === name.toLowerCase())) {
        const error = event.currentTarget.querySelector('.dialog-error');
        error.textContent = name ? 'มีช่องชื่อนี้แล้ว' : 'กรอกชื่อช่องก่อนสร้าง';
        error.hidden = false;
        return;
      }
      const id = makeId('room');
      state.customRooms[id] = { name, description: String(form.get('description')).trim(), members: allMembers };
      dialog.close();
      switchRoom(id, { focus: false });
      input.focus();
      notify('สร้างช่องสนทนาแล้ว');
    });
  }

  function showEmojiPicker(messageId) {
    reactionTarget = messageId;
    showDialog(messageId ? 'แสดงความรู้สึก' : 'เลือกอีโมจิ', `<div class="emoji-grid">${
      emojis.map(([emoji, label]) => `<button type="button" data-emoji="${emoji}" aria-label="${label}">${emoji}</button>`).join('')
    }</div>`);

  }

  function selectEmoji(emoji) {
    dialog.close();
    if (reactionTarget) {
      toggleReaction(reactionTarget, emoji);
      document.getElementById(reactionTarget)?.querySelector('[data-reaction-picker]')?.focus();
      return;
    }
    input.focus();
    input.setRangeText(emoji, input.selectionStart, input.selectionEnd, 'end');
    draft().text = input.value;
    renderComposer();
  }

  function openProfile() {
    const statuses = [['online', 'ออนไลน์'], ['away', 'ไม่อยู่'], ['offline', 'ออฟไลน์']];
    showDialog('สถานะของฉัน', `<div class="details-members">${personMarkup('me')}</div>
      <div class="result-list">${statuses.map(([value, label]) =>
        `<button type="button" class="result-button" data-status="${value}" aria-pressed="${presence('me') === value}">${label}${presence('me') === value ? ' ✓' : ''}</button>`
      ).join('')}</div>`);
  }

  function openSearch() {
    if (dialog.open) return;
    showDialog('ค้นหา', `<label class="sr-only" for="search-input">คำค้น</label>
      <input type="search" id="search-input" maxlength="100" placeholder="ค้นหาข้อความ ผู้คน หรือไฟล์">
      <p class="dialog-note" id="search-note" role="status">พิมพ์คำที่ต้องการค้นหา</p><div class="result-list" id="search-results"></div>`, '#search-input');
    $('search-input').addEventListener('input', (event) => {
      const query = event.target.value.trim().normalize().toLowerCase();
      if (!query) {
        $('search-note').textContent = 'พิมพ์คำที่ต้องการค้นหา';
        $('search-results').replaceChildren();
        return;
      }
      const matches = (value) => String(value ?? '').normalize().toLowerCase().includes(query);
      const found = allMembers.filter((id) => id !== 'me' && (matches(people[id].name) || matches(people[id].role))).map(personMarkup);
      for (const [id, room] of Object.entries(rooms())) {
        if (matches(room.name) || matches(room.description)) {
          found.push(searchResult(id, '', 'hash', room.name, 'ช่องสนทนา'));
        }
      }
      for (const [id, messages] of Object.entries(state.messages)) {
        const room = conversation(id);
        if (!room) continue;
        for (const message of messages) {
          const fileMatch = message.file && matches(message.file.name);
          if (matches(message.text) || fileMatch) {
            found.push(searchResult(id, message.id, fileMatch ? 'file' : 'message',
              fileMatch ? message.file.name : message.text,
              `${room.person ? room.name : `#${room.name}`} · ${people[message.author].short}`));
          }
        }
      }
      $('search-note').textContent = found.length ? `พบ ${found.length} รายการ${found.length > 25 ? ' · แสดง 25 รายการแรก' : ''}` : 'ไม่พบผลการค้นหา';
      $('search-results').innerHTML = found.slice(0, 25).join('');
    });
  }

  function searchResult(room, message, symbol, label, detail) {
    return `<button type="button" class="result-button" data-search-room="${room}" data-search-message="${message}">${icon(symbol)}
      <span class="result-labels"><strong>${escape(label)}</strong><small>${escape(detail)}</small></span></button>`;
  }

  function toggleReaction(id, emoji) {
    const selected = state.reactions[id] ?? [];
    state.reactions[id] = selected.includes(emoji) ? selected.filter((value) => value !== emoji) : [...selected, emoji];
    if (!persist()) notify('บันทึกลงเบราว์เซอร์ไม่ได้ การเปลี่ยนแปลงจะอยู่จนปิดหน้านี้');
    renderMessages();
  }

  function makeId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Array.from(crypto.getRandomValues(new Uint16Array(2)), (value) => value.toString(36)).join('-')}`;
  }

  for (const holder of document.querySelectorAll('[data-icon]')) holder.innerHTML = icon(holder.dataset.icon);
  $('workspace-panel').addEventListener('click', (event) => {
    const link = event.target.closest('[data-room]');
    if (link) switchRoom(link.dataset.room);
  });
  $('open-navigation').addEventListener('click', () => {
    navigationOpen = !navigationOpen;
    if (navigationOpen) detailsOpen = false;
    renderLayout();
    if (navigationOpen) $('workspace-panel').querySelector('[aria-current]')?.focus();
  });
  $('drawer-shade').addEventListener('click', () => {
    if (navigationOpen) $('open-navigation').focus();
    else $('toggle-details').focus();
    navigationOpen = false;
    detailsOpen = false;
    renderLayout();
  });
  $('toggle-details').addEventListener('click', () => {
    detailsOpen = !detailsOpen;
    navigationOpen = false;
    renderLayout();
    if (detailsOpen && compact.matches) $('close-details').focus();
  });
  $('close-details').addEventListener('click', () => {
    detailsOpen = false;
    renderLayout();
    $('toggle-details').focus();
  });
  compact.addEventListener('change', () => {
    detailsOpen = !compact.matches;
    renderLayout();
  });
  mobile.addEventListener('change', () => {
    navigationOpen = false;
    renderLayout();
  });
  $('new-room').addEventListener('click', openNewRoom);
  $('new-dm').addEventListener('click', () => openDirectory());
  $('open-directory').addEventListener('click', () => openDirectory());
  $('open-profile').addEventListener('click', openProfile);
  $('open-search').addEventListener('click', openSearch);
  $('close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (!dialog.open && (document.activeElement === document.body || dialog.contains(document.activeElement)) && modalFocus?.isConnected) modalFocus.focus();
  });
  $('mute-room').addEventListener('click', () => {
    const muted = !state.muted[state.active];
    state.muted[state.active] = muted;
    persist();
    renderHeader();
    notify(muted ? 'ปิดเสียงแจ้งเตือนห้องนี้แล้ว' : 'เปิดเสียงแจ้งเตือนห้องนี้แล้ว');
  });
  $('pin-slot').addEventListener('click', (event) => {
    const pinned = event.target.closest('[data-jump]');
    if (pinned) jumpTo(pinned.dataset.jump);
  });
  $('messages').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const { message } = button.closest('[data-message]').dataset;
    if (button.dataset.jump) jumpTo(button.dataset.jump);
    if (button.hasAttribute('data-reply')) {
      draft().reply = message;
      renderComposer();
      input.focus();
    }
    if (button.hasAttribute('data-reaction-picker')) showEmojiPicker(message);
    if (button.dataset.react) {
      toggleReaction(message, button.dataset.react);
      const item = document.getElementById(message);
      const replacement = [...item.querySelectorAll('[data-react]')].find((reaction) => reaction.dataset.react === button.dataset.react);
      (replacement ?? item.querySelector('[data-reaction-picker]')).focus();
    }
  });
  function openContact(id) {
    const detailsWasDrawer = compact.matches && detailsOpen;
    if (detailsWasDrawer) detailsOpen = false;
    if (dialog.open) dialog.close();
    switchRoom(`dm-${id}`, { focus: false });
    input.focus();
  }
  $('details-content').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button?.dataset.contact) openContact(button.dataset.contact);
    if (button?.hasAttribute('data-members')) openDirectory(conversation().members);
  });
  $('dialog-body').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button?.dataset.contact) openContact(button.dataset.contact);
    if (button?.dataset.searchRoom) {
      dialog.close();
      switchRoom(button.dataset.searchRoom, { jump: button.dataset.searchMessage, focus: false });
      $('transcript').focus({ preventScroll: true });
    }
    if (button?.dataset.emoji) selectEmoji(button.dataset.emoji);
    if (button?.dataset.status) {
      state.presence = button.dataset.status;
      persist();
      dialog.close();
      renderHeader();
      renderDetails();
      $('open-profile').focus();
    }
  });
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
    if (event.key === 'Escape' && !dialog.open && (navigationOpen || (compact.matches && detailsOpen))) $('drawer-shade').click();
  });

  input.addEventListener('input', () => {
    draft().text = input.value;
    renderComposer();
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
      event.preventDefault();
      if (!$('send-message').disabled) $('composer').requestSubmit();
    }
  });
  $('composer').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button?.hasAttribute('data-clear-quote')) {
      draft().reply = null;
      renderComposer();
      input.focus();
    }
    if (button?.hasAttribute('data-clear-attachment')) {
      const currentDraft = draft();
      currentDraft.file = null;
      currentDraft.reader?.abort();
      renderComposer();
      input.focus();
    }
  });
  $('attach-button').addEventListener('click', () => $('attachment-input').click());
  $('attachment-input').addEventListener('change', (event) => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      notify('ไฟล์แนบต้องมีขนาดไม่เกิน 2 MB');
      return;
    }
    const currentDraft = draft();
    currentDraft.reader?.abort();
    currentDraft.reading = true;
    currentDraft.file = null;
    const reader = new FileReader();
    currentDraft.reader = reader;
    reader.addEventListener('load', () => {
      // Download every attachment as data to keep its contents separate from the page.
      const data = String(reader.result).split(',')[1] ?? '';
      currentDraft.file = { name: file.name, size: `${Math.max(1, Math.round(file.size / 1024)).toLocaleString('th-TH')} KB`, url: `data:application/octet-stream;base64,${data}` };
    });
    reader.addEventListener('error', () => notify('อ่านไฟล์ไม่ได้ กรุณาลองอีกครั้ง'));
    reader.addEventListener('loadend', () => {
      if (currentDraft.reader !== reader) return;
      currentDraft.reading = false;
      currentDraft.reader = null;
      renderComposer();
    });
    reader.readAsDataURL(file);
    renderComposer();
  });
  $('emoji-button').addEventListener('click', () => showEmojiPicker());
  $('composer').addEventListener('submit', (event) => {
    event.preventDefault();
    const currentDraft = draft();
    const text = currentDraft.text.trim();
    if (currentDraft.reading || !(text || currentDraft.file)) return;
    const messages = state.messages[state.active] ??= [];
    messages.push({
      id: makeId('message'), author: 'me', sent: new Date().toISOString(), text,
      file: currentDraft.file, reply: currentDraft.reply
    });
    if (!persist()) notify('บันทึกลงเบราว์เซอร์ไม่ได้ ข้อความจะอยู่จนปิดหน้านี้');
    drafts.delete(state.active);
    renderComposer();
    renderMessages(true);
    renderDetails();
    input.focus();
  });

  switchRoom(state.active, { focus: false });
})();
