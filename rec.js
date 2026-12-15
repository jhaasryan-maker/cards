/* Voice note helper (same recorder as the Card Maker): record in the browser (max CFG.maxRecordSeconds)
   or pick an audio file. Used by order.html.
   const v = VoiceNote({onVoice(voice), onError(msg), onTick(sec), onState('recording'|'idle')});
   v.record(); v.stop(); v.pickFile(file); v.voice -> {blob,type,ext,name,seconds} */
window.VoiceNote = function (h) {
  const CFG = window.CARDS_CONFIG;
  const EXT = {opus:'audio/ogg',ogg:'audio/ogg',oga:'audio/ogg',m4a:'audio/mp4',mp4:'audio/mp4',aac:'audio/aac',mp3:'audio/mpeg',wav:'audio/wav',webm:'audio/webm',amr:'audio/amr','3gp':'audio/3gpp'};
  const TYPEEXT = {'audio/ogg':'ogg','audio/opus':'opus','audio/mp4':'m4a','audio/x-m4a':'m4a','audio/m4a':'m4a','audio/aac':'aac','audio/mpeg':'mp3','audio/mp3':'mp3','audio/wav':'wav','audio/x-wav':'wav','audio/wave':'wav','audio/webm':'webm','video/webm':'webm','video/mp4':'m4a','audio/amr':'amr','audio/3gpp':'3gp','application/ogg':'ogg'};
  const api = {voice: null};
  let mr = null, chunks = [], timer = null, sec = 0, stream = null;
  function set(blob, type, ext, name, seconds) {
    if (blob.size > CFG.maxVoiceBytes) { h.onError('This voice file is too big (' + (blob.size / 1048576).toFixed(1) + ' MB). Please use a voice message shorter than 1 minute. / వాయిస్ ఫైల్ చాలా పెద్దది, 1 నిమిషం లోపు ఉండాలి.'); return; }
    if (blob.size < 200) { h.onError('This voice file is empty. Please record or choose it again. / వాయిస్ ఖాళీగా ఉంది, మళ్ళీ రికార్డ్ చేయండి.'); return; }
    api.voice = {blob, type, ext, name, seconds};
    h.onVoice(api.voice);
  }
  api.clear = function () { api.voice = null; };
  api.pickFile = function (f) {
    const ext = ((f.name.match(/\.([a-z0-9]+)$/i) || [])[1] || '').toLowerCase();
    let type = (f.type || '').split(';')[0].toLowerCase();
    if (EXT[ext]) type = EXT[ext];
    else if (!TYPEEXT[type] && !type.startsWith('audio/')) { h.onError('This is not a voice/audio file. Please choose a voice note (.opus, .ogg, .m4a or .mp3). / ఇది వాయిస్ ఫైల్ కాదు.'); return; }
    f.arrayBuffer().then(buf => {
      const blob = new Blob([buf], {type});
      // check length (max 60 s) when the browser can read the file
      const a = new Audio(); const u = URL.createObjectURL(blob); let done = false;
      const fin = d => { if (done) return; done = true; URL.revokeObjectURL(u);
        if (d && isFinite(d) && d > CFG.maxRecordSeconds + 1.5) { h.onError('This voice note is ' + Math.round(d) + ' seconds long. Please use one of 1 minute or less. / వాయిస్ 1 నిమిషం లోపు ఉండాలి.'); return; }
        set(blob, type, EXT[ext] ? ext : (TYPEEXT[type] || 'ogg'), f.name, d && isFinite(d) ? Math.round(d) : null); };
      a.onloadedmetadata = () => fin(a.duration); a.onerror = () => fin(null); setTimeout(() => fin(null), 3000);
      a.preload = 'metadata'; a.src = u;
    }).catch(() => h.onError('Could not read this file. Please choose it again. / ఫైల్ చదవలేకపోయాం.'));
  };
  function pickMime() {
    const list = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'];
    for (const m of list) { try { if (window.MediaRecorder && MediaRecorder.isTypeSupported(m)) return m; } catch (e) {} }
    return '';
  }
  api.recording = () => !!(mr && mr.state === 'recording');
  api.record = async function () {
    if (!navigator.mediaDevices || !window.MediaRecorder) { h.onError('This phone/browser cannot record here. Please record a WhatsApp voice note, save it, and use “Choose file”. / ఇక్కడ రికార్డ్ కాదు, “ఫైల్ ఎంచుకోండి” వాడండి.'); return; }
    try { stream = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true}}); }
    catch (e) { h.onError('The microphone is blocked. Tap the lock 🔒 next to the web address, allow <b>Microphone</b>, and try again. / మైక్రోఫోన్‌కు అనుమతి ఇవ్వండి.'); return; }
    const mime = pickMime(); chunks = [];
    try { mr = new MediaRecorder(stream, mime ? {mimeType: mime, audioBitsPerSecond: 64000} : {audioBitsPerSecond: 64000}); } catch (e) { mr = new MediaRecorder(stream); }
    mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.onstop = () => {
      clearInterval(timer); stream.getTracks().forEach(t => t.stop()); h.onState('idle');
      const type = ((mr.mimeType || mime || 'audio/webm').split(';')[0]) || 'audio/webm';
      set(new Blob(chunks, {type}), type, TYPEEXT[type] || 'webm', 'Recorded voice (' + sec + ' s)', sec);
    };
    mr.start(1000); sec = 0; h.onTick(0); h.onState('recording');
    timer = setInterval(() => { sec++; h.onTick(sec); if (sec >= CFG.maxRecordSeconds) mr.stop(); }, 1000);
  };
  api.stop = function () { if (mr && mr.state === 'recording') mr.stop(); };
  return api;
};
