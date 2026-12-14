/* Shared settings for the Card Maker (maker.html) and the card viewer (index.html).
   To add a new design: add one entry to DESIGNS below, then add its look in index.html
   (a <template id="design-ID"> block + optional music). The maker picks it up automatically. */
window.CARDS_CONFIG = {
  supabaseUrl: 'https://bcbmoskpurntvqeayage.supabase.co',
  supabaseKey: 'sb_publishable_VmIF4rJpVInNY4b0UYfQdg_sVScrrsI', // public key, safe in the browser
  ownerEmail: 'jhaasryan@gmail.com',
  siteUrl: 'https://jhaasryan-maker.github.io/cards/',
  voiceBucket: 'voices',
  maxVoiceBytes: 3 * 1024 * 1024,
  maxRecordSeconds: 60
};

window.DESIGNS = [
  {
    id: 'christmas',
    name: 'Christmas',
    emoji: '🎄',
    sampleMessage: 'May the warmth of Christmas fill your home,\nthe joy of the season light your heart,\nand the New Year bring you peace,\ngood health and happiness.\n\nMerry Christmas!',
    greetWord: 'Dear',
    signWord: 'With love,',
    shareText: function (to, from, link) {
      return '🎄 ' + (to ? to + ', you' : 'You') + ' have received a Christmas greeting card' +
        (from ? ' from ' + from : '') + '!\nTap to open it 👇\n' + link;
    }
  }
  // Next design example:
  // { id: 'newyear', name: 'New Year', emoji: '🎆', sampleMessage: '...', greetWord: 'Dear', signWord: 'Best wishes,', shareText: function(to,from,link){...} }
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
