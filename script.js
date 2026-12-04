const musicBtn = document.getElementById('musicBtn');
const musicNote = document.getElementById('musicNote');
const photoInput = document.getElementById('photoInput');
const gallery = document.getElementById('gallery');

let audioContext;
let playing = false;
let scheduled = [];

const melody = [
  [392, .35], [392, .35], [440, .7], [392, .7], [523.25, .7], [493.88, 1.3],
  [392, .35], [392, .35], [440, .7], [392, .7], [587.33, .7], [523.25, 1.3],
  [392, .35], [392, .35], [783.99, .7], [659.25, .7], [523.25, .7], [493.88, .7], [440, 1.2],
  [698.46, .35], [698.46, .35], [659.25, .7], [523.25, .7], [587.33, .7], [523.25, 1.4]
];

function playBirthdayMelody() {
  if (playing) {
    scheduled.forEach(node => { try { node.stop(); } catch(e) {} });
    scheduled = [];
    playing = false;
    musicBtn.textContent = '▶️ شغّلي أغنية عيد الميلاد';
    musicNote.textContent = 'تم إيقاف اللحن.';
    return;
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    musicNote.textContent = 'المتصفح لا يدعم تشغيل اللحن. جرّبي متصفحاً أحدث.';
    return;
  }
  audioContext = audioContext || new AudioCtx();
  audioContext.resume();
  let t = audioContext.currentTime + 0.12;
  melody.forEach(([frequency, duration]) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = 'sine';
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.13, t + 0.025);
    gain.gain.setValueAtTime(0.13, t + duration * 0.72);
    gain.gain.linearRampToValueAtTime(0, t + duration);
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.start(t);
    osc.stop(t + duration + 0.03);
    scheduled.push(osc);
    t += duration + 0.07;
  });
  playing = true;
  musicBtn.textContent = '⏸️ إيقاف الأغنية';
  musicNote.textContent = 'يعمل الآن لحن Happy Birthday 🎶';
  const total = melody.reduce((sum, item) => sum + item[1] + 0.07, 0) * 1000;
  setTimeout(() => {
    if (playing) {
      playing = false;
      scheduled = [];
      musicBtn.textContent = '▶️ أعيدي تشغيل الأغنية';
      musicNote.textContent = 'انتهى اللحن؛ يمكنك تشغيله مرة أخرى.';
    }
  }, total + 300);
}
musicBtn.addEventListener('click', playBirthdayMelody);

photoInput.addEventListener('change', (event) => {
  const files = Array.from(event.target.files || []);
  if (!files.length) return;
  const empty = gallery.querySelector('.empty-gallery');
  if (empty) empty.remove();
  files.forEach(file => {
    if (!file.type.startsWith('image/')) return;
    const img = document.createElement('img');
    img.alt = 'ذكرى جميلة';
    img.src = URL.createObjectURL(file);
    gallery.appendChild(img);
  });
  photoInput.value = '';
});
