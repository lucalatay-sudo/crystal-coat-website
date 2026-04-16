
function isLikelyMobile() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
}

const desktopSmsModal = document.getElementById('desktopSmsModal');
const desktopSmsText = document.getElementById('desktopSmsText');
const desktopSmsClose = document.getElementById('desktopSmsClose');
const desktopSmsBackdrop = document.getElementById('desktopSmsBackdrop');
const desktopCopyAgain = document.getElementById('desktopCopyAgain');

async function copyTextSafe(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

async function smartOpenSms(message) {
  const smsUrl = 'sms:+12368789312?body=' + encodeURIComponent(message);

  if (isLikelyMobile()) {
    window.location.href = smsUrl;
    return;
  }

  if (desktopSmsText) {
    desktopSmsText.value = message;
  }
  await copyTextSafe(message);

  if (desktopSmsModal) {
    desktopSmsModal.classList.add('open');
    desktopSmsModal.setAttribute('aria-hidden', 'false');
  }
}

function closeDesktopSmsModal() {
  if (desktopSmsModal) {
    desktopSmsModal.classList.remove('open');
    desktopSmsModal.setAttribute('aria-hidden', 'true');
  }
}

desktopSmsClose?.addEventListener('click', closeDesktopSmsModal);
desktopSmsBackdrop?.addEventListener('click', closeDesktopSmsModal);
desktopCopyAgain?.addEventListener('click', async () => {
  if (!desktopSmsText) return;
  await copyTextSafe(desktopSmsText.value);
});

const bookingForm = document.getElementById('bookingForm');
const thankYouBox = document.getElementById('thankYouBox');

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = new FormData(bookingForm);
    const addons = form.getAll('addons');
    const message = `Hi Crystal Coat, I want to book a detail.

Name: ${form.get('name') || ''}
Phone: ${form.get('phone') || ''}
Vehicle: ${form.get('vehicle') || ''}
Service: ${form.get('service') || ''}
Add-ons: ${addons.length ? addons.join(', ') : 'None'}
Location: ${form.get('location') || ''}
Preferred time: ${form.get('time') || ''}
Notes: ${form.get('notes') || 'None'}`;

    if (thankYouBox) {
      thankYouBox.hidden = false;
      thankYouBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    const smsUrl = 'sms:+12368789312?body=' + encodeURIComponent(message);
    setTimeout(() => {
      window.location.href = smsUrl;
    }, 200);
  });
}

const cards = Array.from(document.querySelectorAll('.gallery-card'));
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  const card = cards[index];
  lightboxImage.src = card.dataset.full;
  lightboxImage.alt = card.querySelector('img').alt;
  lightboxCaption.textContent = card.querySelector('figcaption').textContent;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

function showImage(direction) {
  currentIndex = (currentIndex + direction + cards.length) % cards.length;
  openLightbox(currentIndex);
}

cards.forEach((card, index) => {
  card.addEventListener('click', () => openLightbox(index));
});

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightboxPrev) lightboxPrev.addEventListener('click', () => showImage(-1));
if (lightboxNext) lightboxNext.addEventListener('click', () => showImage(1));
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') showImage(1);
  if (e.key === 'ArrowLeft') showImage(-1);
});

const packageData = {
  express: {
    title: 'Express Clean',
    desc: 'Quick refresh package for vehicles that need a clean exterior and a lighter interior reset.',
    features: [
      'Hand wash & dry',
      'Wheels + tire shine',
      'Full interior vacuum',
      'Surface wipe down',
      'Streak-free windows'
    ],
    options: [
      { name: 'Sedan / Coupe', price: '$79+', time: 'about 1h 15m' },
      { name: 'SUV / Crossover', price: '$99+', time: 'about 1h 30m' },
      { name: 'Truck / 3-Row', price: '$119+', time: 'about 1h 45m' }
    ]
  },
  full: {
    title: 'Full Detail',
    desc: 'Best-value package for customers who want a more complete interior and exterior reset.',
    features: [
      'Deep exterior wash',
      'Full interior vacuum',
      'Dash, panels & surfaces cleaned',
      'Steam clean vents, cracks, and cupholders',
      'Restores your car to like-new condition'
    ],
    options: [
      { name: 'Sedan / Coupe', price: '$149', time: 'about 2h 30m' },
      { name: 'SUV / Crossover', price: '$179', time: 'about 3h' },
      { name: 'Truck / 3-Row', price: '$199', time: 'about 3h 30m' }
    ]
  },
  premium: {
    title: 'Premium Detail',
    desc: 'Deep-clean and protection package for customers who want the most complete reset.',
    features: [
      'Everything in Full Detail plus',
      'Full interior steam sanitation',
      'Deep carpet & seat shampoo',
      'Leather conditioning',
      'Clay Bar Treatment',
      'Paint Sealant Protection'
    ],
    options: [
      { name: 'Sedan / Coupe', price: '$279', time: 'about 4h 30m' },
      { name: 'SUV / Crossover', price: '$309', time: 'about 5h' },
      { name: 'Truck / 3-Row', price: '$339', time: 'about 5h 30m' }
    ]
  }
};

const packageModal = document.getElementById('packageModal');
const packageClose = document.getElementById('packageClose');
const packageTitle = document.getElementById('packageTitle');
const packageDesc = document.getElementById('packageDesc');
const packageFeatures = document.getElementById('packageFeatures');
const packageOptions = document.getElementById('packageOptions');

function openPackageModal(key) {
  const pkg = packageData[key];
  if (!pkg) return;
  packageTitle.textContent = pkg.title;
  packageDesc.textContent = pkg.desc;
  packageFeatures.innerHTML = pkg.features.map(item => `<li>${item}</li>`).join('');
  packageOptions.innerHTML = pkg.options.map(opt => `
    <div class="package-option-row">
      <div>${opt.name}</div>
      <div>
        <div class="package-option-price">${opt.price}</div>
        <div class="package-option-time">${opt.time}</div>
      </div>
      <a class="package-option-book" href="#contact">Book</a>
    </div>
  `).join('');
  packageModal.classList.add('open');
  document.body.classList.add('no-scroll');
  packageModal.setAttribute('aria-hidden', 'false');
}

function closePackageModal() {
  if (!packageModal) return;
  packageModal.classList.remove('open');
  document.body.classList.remove('no-scroll');
  packageModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.open-package').forEach(btn => {
  btn.addEventListener('click', () => openPackageModal(btn.dataset.package));
});

document.querySelectorAll('.scroll-addons').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('addonsSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

packageClose?.addEventListener('click', closePackageModal);
document.querySelector('.package-modal-backdrop')?.addEventListener('click', closePackageModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && packageModal?.classList.contains('open')) closePackageModal();
});


Object.assign(packageData, {
  standardmonthly: {
    title: 'Standard Maintenance',
    desc: 'Monthly maintenance with a deeper interior clean for customers who want a cleaner, more polished upkeep visit.',
    features: [
      'Everything needed for a recurring upkeep visit',
      'Deeper interior clean',
      'Light stain removal'
    ],
    options: [
      { name: 'Sedan / Coupe', price: '$139/month', time: 'about 1h 45m–2h 15m' },
      { name: 'SUV / Crossover', price: '$159/month', time: 'about 2h–2h 30m' },
      { name: 'Truck / 3-Row', price: '$179/month', time: 'about 2h 15m–2h 45m' }
    ]
  },
  premiummonthly: {
    title: 'Premium Maintenance',
    desc: 'Monthly maintenance with more complete interior care and protection top-up for customers who want the best recurring option.',
    features: [
      'Everything in Standard Maintenance',
      'Mini shampoo',
      'Interior steam refresh',
      'Paint protection top-up'
    ],
    options: [
      { name: 'Sedan / Coupe', price: '$189/month', time: 'about 2h 45m–3h 15m' },
      { name: 'SUV / Crossover', price: '$209/month', time: 'about 3h–3h 30m' },
      { name: 'Truck / 3-Row', price: '$229/month', time: 'about 3h 15m–3h 45m' }
    ]
  }
});



const chatLauncher = document.getElementById('chatLauncher');
const chatWidget = document.getElementById('chatWidget');
const chatClose = document.getElementById('chatClose');
const chatBody = document.getElementById('chatBody');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatSuggestions = document.getElementById('chatSuggestions');

const assistantState = {
  mode: null,
  step: -1,
  answers: {}
};

const bookingQuestions = [
  { key: 'name', prompt: 'What’s your name?' },
  { key: 'vehicle', prompt: 'What vehicle do you have?' },
  { key: 'service', prompt: 'Which service do you want? Express Clean, Full Detail, Premium Detail, Standard Maintenance, or Premium Maintenance?' },
  { key: 'location', prompt: 'What area are you in?' },
  { key: 'time', prompt: 'What day or time works best for you?' },
  { key: 'phone', prompt: 'What’s the best phone number for follow-up?' },
  { key: 'notes', prompt: 'Any add-ons or extra notes? You can say none.' }
];

function addChatBubble(text, sender = 'bot') {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${sender}`;
  bubble.textContent = text;
  chatBody.appendChild(bubble);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function openChat() {
  chatWidget.classList.add('open');
  chatWidget.setAttribute('aria-hidden', 'false');
  chatInput.focus();
}

function closeChat() {
  chatWidget.classList.remove('open');
  chatWidget.setAttribute('aria-hidden', 'true');
}

function setSuggestions(labels) {
  chatSuggestions.innerHTML = '';
  labels.forEach(label => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'suggestion-btn';
    btn.dataset.value = label;
    btn.textContent = label;
    chatSuggestions.appendChild(btn);
  });
}

function startBookingFlow() {
  assistantState.mode = 'booking';
  assistantState.step = 0;
  assistantState.answers = {};
  setSuggestions([]);
  addChatBubble(bookingQuestions[0].prompt, 'bot');
}

function answerPricing() {
  addChatBubble('Packages start at $79 for Express Clean, $149 for Full Detail, and $279 for Premium Detail. Maintenance plans start at $139/month after a Full Detail or Premium Detail first.', 'bot');
  setSuggestions(['Start booking', 'Maintenance plans']);
}

function answerMaintenance() {
  addChatBubble('Maintenance plans are for recurring customers after a Full Detail or Premium Detail first. Standard starts at $139/month and Premium starts at $189/month.', 'bot');
  setSuggestions(['Start booking', 'Pricing question']);
}

function finishBookingFlow() {
  const a = assistantState.answers;
  const message = `Hi Crystal Coat, I want to book a detail.

Name: ${a.name || ''}
Phone: ${a.phone || ''}
Vehicle: ${a.vehicle || ''}
Service: ${a.service || ''}
Location: ${a.location || ''}
Preferred time: ${a.time || ''}
Notes: ${a.notes || 'None'}`;
  addChatBubble('Perfect. I’ve prepared your booking request. Tap below to text it now.', 'bot');

  const actions = document.createElement('div');
  actions.className = 'chat-action-row';
  actions.innerHTML = `
    <button type="button" class="btn btn-primary chat-book-btn">Text booking now</button>
    <button type="button" class="btn btn-secondary copy-chat-booking">Copy message</button>
  `;
  chatBody.appendChild(actions);
  chatBody.scrollTop = chatBody.scrollHeight;

  const chatBookBtn = actions.querySelector('.chat-book-btn');
  if (chatBookBtn) {
    chatBookBtn.addEventListener('click', () => {
      smartOpenSms(message);
    });
  }

  const copyBtn = actions.querySelector('.copy-chat-booking');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(message);
        addChatBubble('Copied. You can paste it into a text message to 236-878-9312.', 'bot');
      } catch {
        addChatBubble('Copy didn’t work on this device, but the text button above should still work.', 'bot');
      }
    });
  }

  assistantState.mode = null;
  assistantState.step = -1;
  setSuggestions(['Start booking', 'Pricing question']);
}

function handleChatInput(value) {
  const text = value.trim();
  if (!text) return;
  addChatBubble(text, 'user');

  if (assistantState.mode === 'booking') {
    const q = bookingQuestions[assistantState.step];
    assistantState.answers[q.key] = text;
    assistantState.step += 1;
    if (assistantState.step < bookingQuestions.length) {
      addChatBubble(bookingQuestions[assistantState.step].prompt, 'bot');
    } else {
      finishBookingFlow();
    }
    return;
  }

  const lower = text.toLowerCase();
  if (lower.includes('start')) {
    startBookingFlow();
  } else if (lower.includes('price')) {
    answerPricing();
  } else if (lower.includes('maintenance')) {
    answerMaintenance();
  } else {
    addChatBubble('I can help with booking, pricing, or maintenance plans. Tap a quick option below or type what you need.', 'bot');
    setSuggestions(['Start booking', 'Pricing question', 'Maintenance plans']);
  }
}

if (chatLauncher) chatLauncher.addEventListener('click', openChat);
if (chatClose) chatClose.addEventListener('click', closeChat);

if (chatSuggestions) {
  chatSuggestions.addEventListener('click', (e) => {
    const btn = e.target.closest('.suggestion-btn');
    if (!btn) return;
    handleChatInput(btn.dataset.value || btn.textContent || '');
  });
}

if (chatForm) {
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = chatInput.value;
    chatInput.value = '';
    handleChatInput(value);
  });
}

const textNowBtn = document.getElementById('textNowBtn');
if (textNowBtn && bookingForm) {
  textNowBtn.addEventListener('click', () => {
    const form = new FormData(bookingForm);
    const addons = form.getAll('addons');
    const message = `Hi Crystal Coat, I want to book a detail.

Name: ${form.get('name') || ''}
Phone: ${form.get('phone') || ''}
Vehicle: ${form.get('vehicle') || ''}
Service: ${form.get('service') || ''}
Add-ons: ${addons.length ? addons.join(', ') : 'None'}
Location: ${form.get('location') || ''}
Preferred time: ${form.get('time') || ''}
Notes: ${form.get('notes') || 'None'}`;
    smartOpenSms(message);
  });
}
