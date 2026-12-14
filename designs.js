/* Shared settings for the Store (store.html), Card Maker (maker.html) and card viewer (index.html).
   To add a new design: see README.md. In short: add one entry to DESIGNS below, create d/ID.js
   (its look, animation and music), add previews/ID.png + .webp, and insert a demo row "demo-ID". */
window.CARDS_CONFIG = {
  supabaseUrl: 'https://bcbmoskpurntvqeayage.supabase.co',
  supabaseKey: 'sb_publishable_VmIF4rJpVInNY4b0UYfQdg_sVScrrsI', // public key, safe in the browser
  ownerEmail: 'jhaasryan@gmail.com',
  siteUrl: 'https://jhaasryan-maker.github.io/cards/',
  voiceBucket: 'voices',
  maxVoiceBytes: 3 * 1024 * 1024,
  maxRecordSeconds: 60,
  whatsappNumber: '918790397260',   // store "Order on WhatsApp" goes here
  priceBasic: 49,                   // ₹ text card   (placeholder - owner to confirm)
  priceVoice: 79,                   // ₹ with voice message (placeholder - owner to confirm)
  assetVersion: '2'                 // bump after changing files in d/ so phones get the new copy
};

/* Categories used by the store filter chips */
window.CATEGORIES = [
  { id: 'Festival', te: 'పండుగ' },
  { id: 'Birthday', te: 'పుట్టినరోజు' },
  { id: 'Love', te: 'ప్రేమ' },
  { id: 'Thanks', te: 'ధన్యవాదాలు' },
  { id: 'Devotional', te: 'భక్తి' }
];

function share(emoji, what) {
  return function (to, from, link) {
    return emoji + ' ' + (to ? to + ', you' : 'You') + ' have received ' + what +
      (from ? ' from ' + from : '') + '!\nTap to open it 👇\n' + link;
  };
}

window.DESIGNS = [
  {
    id: 'christmas', name: 'Christmas', nameTe: 'క్రిస్మస్', emoji: '🎄', tags: ['Festival'],
    blurb: 'Classic card that opens like a real card, with snow and Jingle Bells.',
    sampleMessage: 'May the warmth of Christmas fill your home,\nthe joy of the season light your heart,\nand the New Year bring you peace,\ngood health and happiness.\n\nMerry Christmas!',
    greetWord: 'Dear', signWord: 'With love,',
    shareText: share('🎄', 'a Christmas greeting card')
  },
  {
    id: 'newyear', name: 'New Year 2027', nameTe: 'నూతన సంవత్సరం 2027', emoji: '🎆', tags: ['Festival'],
    blurb: 'Midnight blue with fireworks bursting and a golden 2027.',
    sampleMessage: 'Wishing you a sparkling New Year!\nMay 2027 bring you good health,\nnew happiness and success\nin everything you do.\n\nHappy New Year!',
    greetWord: 'Dear', signWord: 'Best wishes,',
    shareText: share('🎆', 'a New Year 2027 greeting card')
  },
  {
    id: 'sankranti', name: 'Sankranti Kites', nameTe: 'సంక్రాంతి', emoji: '🪁', tags: ['Festival'],
    blurb: 'Kites in the sky, a muggu that draws itself, sugarcane and sunshine.',
    sampleMessage: 'May this Sankranti fill your home with\nnew harvest, sweet pongal and bright kites.\nWishing you and your family\njoy, health and prosperity.\n\nసంక్రాంతి శుభాకాంక్షలు!',
    greetWord: 'Dear', signWord: 'With love,',
    shareText: share('🪁', 'a Sankranti greeting card')
  },
  {
    id: 'birthday', name: 'Birthday Balloons', nameTe: 'పుట్టినరోజు', emoji: '🎈', tags: ['Birthday'],
    blurb: 'Pop the balloons to open, confetti, and a candle to blow out.',
    sampleMessage: 'Happy Birthday!\nMay your day be full of smiles,\nyour year full of good health,\nand your life full of love.\n\nMany happy returns of the day!',
    greetWord: 'Dear', signWord: 'Lots of love,',
    shareText: share('🎈', 'a birthday card')
  },
  {
    id: 'scratch', name: 'Scratch & Reveal', nameTe: 'స్క్రాచ్ చేసి చూడండి', emoji: '✨', tags: ['Birthday', 'Love', 'Thanks'],
    blurb: 'A surprise card: scratch the gold layer with a finger to see the message.',
    sampleMessage: 'Surprise! 🎉\nYou are one of the most special\npeople in my life.\nWishing you all the happiness\nin the world today and always!',
    greetWord: 'Dear', signWord: 'With love,',
    shareText: share('✨', 'a surprise card (scratch to open)')
  },
  {
    id: 'anniversary', name: 'Anniversary Story', nameTe: 'వివాహ వార్షికోత్సవం', emoji: '💐', tags: ['Love'],
    blurb: 'Rose-gold floral story pages to swipe through, like a photo story.',
    sampleMessage: 'Happy Anniversary!\nTwo hearts, one beautiful journey.\nMay your love grow stronger\nwith every passing year.\n\nWishing you both a lifetime of happiness.',
    greetWord: 'Dear', signWord: 'With love,',
    shareText: share('💐', 'an anniversary card')
  },
  {
    id: 'thankyou', name: 'Thank You', nameTe: 'ధన్యవాదాలు', emoji: '🌸', tags: ['Thanks'],
    blurb: 'Soft pastel envelope that opens with floating petals.',
    sampleMessage: 'Thank you so much for your kindness\nand support. It truly means a lot to me.\n\nధన్యవాదాలు 🙏',
    greetWord: 'Dear', signWord: 'Gratefully,',
    shareText: share('🌸', 'a thank-you card')
  },
  {
    id: 'devotional', name: 'Diya & Marigold', nameTe: 'దీపాలు & బంతిపూలు', emoji: '🪔', tags: ['Devotional', 'Festival'],
    blurb: 'Festive puja style: diyas light up under marigold garlands. For any festival.',
    sampleMessage: 'May the light of the diyas fill your home\nwith peace, prosperity and happiness.\nWishing you and your family\na blessed and joyful festival.\n\nశుభాకాంక్షలు!',
    greetWord: 'Dear', signWord: 'With best wishes,',
    shareText: share('🪔', 'a festival greeting card')
  }
];

window.findDesign = function (id) {
  return window.DESIGNS.find(function (d) { return d.id === id; }) || window.DESIGNS[0];
};

/* "Ravi" -> "Dear Ravi,"   but "Dear Ravi", "To my family", Telugu text etc. are kept exactly as typed */
window.formatTo = function (to, design) {
  to = (to || '').trim();
  if (!to) return '';
  if (/[^\u0000-\u024F\s.,!'’-]/.test(to) || /^(dear|to|hi|hello|my|dearest)\b/i.test(to) || /[,!:]$/.test(to)) return to;
  return (design.greetWord || 'Dear') + ' ' + to + ',';
};
/* "Leela" -> "With love,\nLeela"   but "From Leela", "Love, Leela", Telugu etc. kept as typed */
window.formatFrom = function (from, design) {
  from = (from || '').trim();
  if (!from) return '';
  if (/[^\u0000-\u024F\s.,!'’-]/.test(from) || /^(with|from|love|regards|yours|best|warm|lots)\b/i.test(from) || from.indexOf('\n') >= 0) return from;
  return (design.signWord || 'With love,') + '\n' + from;
};
