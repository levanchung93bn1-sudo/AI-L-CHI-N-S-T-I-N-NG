let currentSet = 1, currentQuestion = 0, selectedAnswer = null, score = 0;
let soundOn = true, checked = false, history = [], stoppedEarly = false;
let secondsLeft = 30, timerInterval = null, audioContext = null, bgmStarted = false;
let completeDuckTimeout = null, activeQuestions = [];

const QUESTION_SECONDS = 30;
const HIGH_SCORE_THRESHOLD = 8; // Đạt >= 8/10 câu sẽ kích hoạt hiệu ứng vinh danh
const SHUFFLE_QUESTIONS = true; // Xáo trộn thứ tự 10 câu mỗi lượt thi
const SHUFFLE_OPTIONS = true;   // Xáo trộn vị trí A/B/C/D và cập nhật lại đáp án đúng

// Cân bằng âm lượng (0.0 - 1.0)
const BGM_VOLUME = 0.04;        // Nhạc nền 1.mp3 nhỏ nhẹ, không lấn câu hỏi
const BGM_DUCK_VOLUME = 0.02;   // Tự hạ nhạc nền khi phát tiếng đồng hồ / hoàn thành
const TIMER_VOLUME = 0.85;      // Âm thanh đồng hồ 2.mp3 rõ nét
const COMPLETE_VOLUME = 0.95;   // Âm thanh hoàn thành 3.mp3 nổi bật sau câu 10

// 3 file âm thanh đặt trong thư mục audio/ cùng cấp index.html
const AUDIO_FILES = {
  bgm: 'audio/1.mp3',
  timer: 'audio/2.mp3',
  complete: 'audio/3.mp3',
};

function createSafeAudio(url, { loop = false, volume = 1 } = {}) {
  const audio = new Audio();
  audio.preload = 'none';
  audio.loop = loop;
  audio.volume = volume;
  audio.dataset.src = url;
  audio.dataset.missing = '0';
  audio.addEventListener('error', () => {
    audio.dataset.missing = '1';
  }, { once: true });
  return audio;
}

const bgmAudio = createSafeAudio(AUDIO_FILES.bgm, { loop: true, volume: BGM_VOLUME });
const timerAudio = createSafeAudio(AUDIO_FILES.timer, { loop: false, volume: TIMER_VOLUME });
const completeAudio = createSafeAudio(AUDIO_FILES.complete, { loop: false, volume: COMPLETE_VOLUME });

function syncAudioMuteState() {
  bgmAudio.muted = !soundOn;
  timerAudio.muted = !soundOn;
  completeAudio.muted = !soundOn;
}

function setBgmDucking(ducked) {
  bgmAudio.volume = ducked ? Math.min(BGM_VOLUME, BGM_DUCK_VOLUME) : BGM_VOLUME;
}

function safePlayAudio(audioEl, { loop = false, volume = 1, resetTime = true } = {}) {
  if (!soundOn || audioEl.dataset.missing === '1') return Promise.resolve(false);
  if (!audioEl.src && audioEl.dataset.src) {
    audioEl.src = audioEl.dataset.src;
  }
  audioEl.loop = loop;
  audioEl.volume = volume;
  audioEl.muted = !soundOn;
  try {
    if (resetTime) audioEl.currentTime = 0;
    return audioEl.play().then(() => true).catch(() => false);
  } catch (_) {
    return Promise.resolve(false);
  }
}

function startBackgroundMusic() {
  if (!soundOn) return;
  syncAudioMuteState();
  const isDucking = !timerAudio.paused || !completeAudio.paused;
  setBgmDucking(isDucking);
  safePlayAudio(bgmAudio, {
    loop: true,
    volume: bgmAudio.volume,
    resetTime: !bgmStarted,
  }).then(ok => {
    if (ok) bgmStarted = true;
  });
}

function stopBackgroundMusic() {
  bgmAudio.pause();
  bgmAudio.currentTime = 0;
  bgmStarted = false;
}

function playTimerTickSound() {
  if (!soundOn) return;
  syncAudioMuteState();
  setBgmDucking(true);
  safePlayAudio(timerAudio, { loop: false, volume: TIMER_VOLUME, resetTime: true }).then(ok => {
    if (!ok && completeAudio.paused) setBgmDucking(false);
  });
}

function stopTimerTickSound() {
  timerAudio.pause();
  timerAudio.currentTime = 0;
  if (completeAudio.paused) setBgmDucking(false);
}

timerAudio.addEventListener('ended', () => {
  if (completeAudio.paused) setBgmDucking(false);
});

function playCompleteSound() {
  if (!soundOn) return;
  syncAudioMuteState();
  stopTimerTickSound();
  setBgmDucking(true);

  if (completeDuckTimeout) {
    clearTimeout(completeDuckTimeout);
    completeDuckTimeout = null;
  }

  safePlayAudio(completeAudio, { loop: false, volume: COMPLETE_VOLUME, resetTime: true }).then(ok => {
    if (!ok) {
      setBgmDucking(false);
      return;
    }
    const fallbackMs = Number.isFinite(completeAudio.duration) && completeAudio.duration > 0
      ? Math.ceil(completeAudio.duration * 1000) + 250
      : 5000;
    completeDuckTimeout = setTimeout(() => {
      if (completeAudio.ended || completeAudio.paused) setBgmDucking(false);
    }, fallbackMs);
  });
}

completeAudio.addEventListener('ended', () => {
  if (completeDuckTimeout) {
    clearTimeout(completeDuckTimeout);
    completeDuckTimeout = null;
  }
  setBgmDucking(false);
});

// Tự khởi động nhạc nền 1.mp3 ở lần click / chạm đầu tiên nếu trình duyệt chặn autoplay
function unlockBackgroundMusicOnFirstGesture() {
  if (!soundOn) return;
  ensureAudio();
  if (bgmStarted && !bgmAudio.paused) {
    removeGestureUnlockListeners();
    return;
  }
  syncAudioMuteState();
  const isDucking = !timerAudio.paused || !completeAudio.paused;
  setBgmDucking(isDucking);
  safePlayAudio(bgmAudio, {
    loop: true,
    volume: bgmAudio.volume,
    resetTime: !bgmStarted,
  }).then(ok => {
    if (ok) {
      bgmStarted = true;
      removeGestureUnlockListeners();
    }
  });
}

function removeGestureUnlockListeners() {
  document.removeEventListener('pointerdown', unlockBackgroundMusicOnFirstGesture, true);
  document.removeEventListener('keydown', unlockBackgroundMusicOnFirstGesture, true);
}

document.addEventListener('pointerdown', unlockBackgroundMusicOnFirstGesture, true);
document.addEventListener('keydown', unlockBackgroundMusicOnFirstGesture, true);

// Trộn Fisher-Yates chuẩn không thiên lệch
function shuffleArray(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Tạo bản sao bộ đề đã xáo trộn câu hỏi và đáp án đúng cho 1 lượt thi
function buildShuffledSet(rawQuestions) {
  const letters = ['A', 'B', 'C', 'D'];
  let prepared = rawQuestions.map(q => {
    const originalAnswer = String(q.answer || '').trim().toUpperCase();
    const entries = letters.map(letter => ({
      letter,
      text: q.options?.[letter] ?? '',
      isCorrect: letter === originalAnswer,
    }));

    const shuffledEntries = SHUFFLE_OPTIONS ? shuffleArray(entries) : entries;
    const options = {};
    let newAnswer = originalAnswer;

    shuffledEntries.forEach((item, idx) => {
      const targetLetter = letters[idx];
      options[targetLetter] = item.text;
      if (item.isCorrect) newAnswer = targetLetter;
    });

    return {
      ...q,
      options,
      answer: newAnswer,
    };
  });

  if (SHUFFLE_QUESTIONS) {
    prepared = shuffleArray(prepared);
  }
  return prepared;
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.remove('hidden');
    target.classList.remove('screen-enter');
    void target.offsetWidth;
    target.classList.add('screen-enter');
  }
  const header = document.getElementById('welcomeHeader');
  if (header) header.classList.toggle('hidden', id !== 'welcome');
  if (id !== 'quiz') stopQuestionTimer();
}

function toggleFullscreen() {
  const root = document.documentElement;
  if (document.fullscreenElement) document.exitFullscreen?.();
  else if (root.requestFullscreen) root.requestFullscreen().catch(() => showFullscreenTip());
  else showFullscreenTip();
}

function showFullscreenTip() {
  alert('Safari trên iPhone không hỗ trợ trang web tự bật toàn màn hình. Hãy chọn Chia sẻ → Thêm vào màn hình chính để mở trò chơi như một ứng dụng.');
}

function toggleSound() {
  soundOn = !soundOn;
  syncAudioMuteState();
  const b = document.getElementById('soundBtn');
  if (b) {
    b.textContent = soundOn ? '🔊' : '🔇';
    b.setAttribute('aria-label', soundOn ? 'Tắt âm thanh' : 'Bật âm thanh');
  }
  if (soundOn) {
    ensureAudio();
    startBackgroundMusic();
  } else {
    bgmAudio.pause();
    stopTimerTickSound();
    completeAudio.pause();
    completeAudio.currentTime = 0;
  }
}

function ensureAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!audioContext) audioContext = new AC();
  if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
  return audioContext;
}

function tone(freq, duration = .16, type = 'sine', volume = .045, when = 0) {
  if (!soundOn) return;
  const ac = ensureAudio();
  if (!ac) return;
  const osc = ac.createOscillator(), gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + when);
  gain.gain.setValueAtTime(.0001, ac.currentTime + when);
  gain.gain.exponentialRampToValueAtTime(volume, ac.currentTime + when + .025);
  gain.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + when + duration);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(ac.currentTime + when);
  osc.stop(ac.currentTime + when + duration + .03);
}

function playEffect(kind) {
  if (kind === 'select') tone(540, .09, 'triangle', .025);
  if (kind === 'correct') {
    tone(523, .18, 'sine', .05);
    tone(659, .2, 'sine', .05, .12);
    tone(784, .32, 'sine', .055, .25);
  }
  if (kind === 'wrong') {
    tone(220, .22, 'triangle', .055);
    tone(165, .3, 'triangle', .05, .16);
  }
  if (kind === 'timeout') {
    tone(330, .15, 'triangle', .04);
    tone(220, .28, 'triangle', .04, .18);
  }
  if (kind === 'next') {
    tone(440, .09, 'sine', .025);
    tone(587, .12, 'sine', .03, .09);
  }
}

function beep(frequency = 600) {
  tone(frequency, .12, 'sine', .04);
}

function triggerVictoryEffects(isHighScore) {
  const banner = document.getElementById('victoryBanner');
  const fx = document.getElementById('victoryFx');
  if (!banner || !fx) return;
  if (!isHighScore) {
    banner.classList.add('hidden');
    fx.classList.add('hidden');
    fx.innerHTML = '';
    return;
  }
  banner.classList.remove('hidden');
  fx.classList.remove('hidden');
  fx.innerHTML = '';
  const origins = [[22, 34], [50, 28], [78, 34]];
  origins.forEach(([ox, oy], oi) => {
    for (let i = 0; i < 14; i++) {
      const angle = (Math.PI * 2 * i) / 14;
      const dist = 110 + (i % 3) * 55;
      const spark = document.createElement('span');
      spark.className = 'spark-burst';
      spark.style.left = ox + '%';
      spark.style.top = oy + '%';
      spark.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
      spark.style.setProperty('--ty', (Math.sin(angle) * dist - 45) + 'px');
      spark.style.setProperty('--dur', (1.35 + (i % 4) * 0.22) + 's');
      spark.style.setProperty('--delay', (oi * 0.25 + (i % 3) * 0.05) + 's');
      fx.appendChild(spark);
    }
  });
}

function showSets() {
  if (typeof questionBank === 'undefined') {
    alert('Chưa tải được dữ liệu câu hỏi. Hãy kiểm tra questions.js.');
    return;
  }
  startBackgroundMusic();
  const list = document.getElementById('setList');
  list.innerHTML = '';
  for (let i = 1; i <= 10; i++) {
    if (Array.isArray(questionBank[i]) && questionBank[i].length) {
      const b = document.createElement('button');
      b.textContent = 'BỘ ĐỀ ' + String(i).padStart(2, '0');
      b.onclick = () => startGame(i);
      list.appendChild(b);
    }
  }
  showScreen('sets');
}

function startGame(number) {
  if (typeof questionBank === 'undefined' || !Array.isArray(questionBank[number]) || questionBank[number].length !== 10) {
    alert('Bộ đề ' + number + ' chưa có đủ 10 câu hỏi. Hãy kiểm tra questions.js.');
    return;
  }
  ensureAudio();
  startBackgroundMusic();
  currentSet = number;
  activeQuestions = buildShuffledSet(questionBank[number]);
  currentQuestion = 0;
  score = 0;
  history = [];
  stoppedEarly = false;
  triggerVictoryEffects(false);
  showScreen('quiz');
  loadQuestion();
}

function stopQuestionTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  stopTimerTickSound();
}

function startQuestionTimer() {
  stopQuestionTimer();
  secondsLeft = QUESTION_SECONDS;
  updateTimerDisplay();
  playTimerTickSound();

  timerInterval = setInterval(() => {
    if (checked) return;
    secondsLeft--;
    updateTimerDisplay();
    if (secondsLeft > 0 && (secondsLeft <= 10 || timerAudio.ended)) {
      playTimerTickSound();
    }
    if (secondsLeft <= 0) {
      stopQuestionTimer();
      handleTimeout();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const value = document.getElementById('timerValue');
  const bar = document.getElementById('timerBar');
  const row = document.querySelector('.timer-row');
  if (value) value.textContent = secondsLeft;
  if (bar) bar.style.width = (secondsLeft / QUESTION_SECONDS * 100) + '%';
  if (row) row.classList.toggle('urgent', secondsLeft <= 10);
}

function loadQuestion() {
  const q = activeQuestions[currentQuestion];
  if (!q || !q.options) {
    alert('Dữ liệu câu hỏi bị thiếu hoặc sai cấu trúc tại câu ' + (currentQuestion + 1) + '.');
    return;
  }
  selectedAnswer = null;
  checked = false;
  document.getElementById('questionNumber').textContent = 'BỘ ĐỀ ' + currentSet + ' - CÂU ' + (currentQuestion + 1) + '/10';
  document.getElementById('questionText').textContent = q.question || '';
  const answers = document.getElementById('answers');
  answers.innerHTML = '';
  ['A', 'B', 'C', 'D'].forEach(letter => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'answer-btn';
    b.textContent = letter + '. ' + (q.options[letter] ?? '');
    b.onclick = () => {
      if (checked) return;
      selectedAnswer = letter;
      document.querySelectorAll('.answer-btn').forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
      playEffect('select');
    };
    answers.appendChild(b);
  });
  document.getElementById('feedback').textContent = '';
  const last = currentQuestion === 9;
  document.getElementById('stopBtn').classList.toggle('hidden', last);
  document.getElementById('nextBtn').classList.toggle('hidden', last);
  document.getElementById('completeBtn').classList.toggle('hidden', !last);
  document.getElementById('answerBtn').disabled = false;
  startQuestionTimer();
}

function revealAnswer(selected, timedOut = false) {
  if (checked) return;
  const q = activeQuestions[currentQuestion], correctAnswer = String(q.answer).trim().toUpperCase();
  checked = true;
  stopQuestionTimer();
  const correct = !timedOut && selected === correctAnswer;
  if (correct) score++;
  history.push({ question: q.question, selected: selected || '—', answer: correctAnswer, correct, timedOut });
  document.querySelectorAll('.answer-btn').forEach((b, i) => {
    const letter = 'ABCD'[i];
    b.disabled = true;
    if (letter === correctAnswer) b.classList.add('correct');
    if (selected && letter === selected && !correct) b.classList.add('incorrect');
  });
  const feedback = document.getElementById('feedback');
  feedback.textContent = timedOut
    ? 'HẾT THỜI GIAN! Đáp án đúng là ' + correctAnswer + '.'
    : (correct ? 'CHÍNH XÁC! Đồng chí đã trả lời đúng.' : 'CHƯA CHÍNH XÁC! Đáp án đúng là ' + correctAnswer + '.');
  document.getElementById('answerBtn').disabled = true;
  playEffect(timedOut ? 'timeout' : (correct ? 'correct' : 'wrong'));
}

function checkAnswer() {
  if (checked) return;
  if (!selectedAnswer) {
    alert('Đồng chí hãy chọn một đáp án trước khi bấm ĐÁP ÁN.');
    return;
  }
  revealAnswer(selectedAnswer, false);
}

function handleTimeout() {
  if (checked) return;
  revealAnswer(null, true);
}

function transitionToNext() {
  const quiz = document.getElementById('quiz');
  quiz.classList.add('transitioning');
  setTimeout(() => {
    currentQuestion++;
    quiz.classList.remove('transitioning');
    loadQuestion();
    playEffect('next');
  }, 180);
}

function nextQuestion() {
  if (!checked) {
    alert('Đồng chí hãy bấm ĐÁP ÁN trước khi sang câu tiếp theo.');
    return;
  }
  if (currentQuestion < 9) transitionToNext();
}

function completeContent() {
  if (!checked) {
    alert('Đồng chí hãy trả lời hoặc chờ hết 30 giây để hoàn thành câu cuối.');
    return;
  }
  playCompleteSound();
  finishGame(false);
}

function stopGame() {
  if (!confirm('Đồng chí muốn dừng cuộc chơi?')) return;
  stoppedEarly = true;
  finishGame(true);
}

function getRecords() {
  try {
    return JSON.parse(localStorage.getItem('chienSiLeaderboard') || '[]');
  } catch (e) {
    return [];
  }
}

function saveRecord(stopped) {
  const records = getRecords();
  records.push({ set: currentSet, score, total: history.length, correct: score, playedAt: new Date().toISOString(), stopped });
  records.sort((a, b) => (b.correct - a.correct) || (b.total - a.total) || (new Date(b.playedAt) - new Date(a.playedAt)));
  try {
    localStorage.setItem('chienSiLeaderboard', JSON.stringify(records.slice(0, 10)));
  } catch (e) {
    console.warn('Không thể lưu bảng thành tích', e);
  }
}

function finishGame(stopped) {
  stopQuestionTimer();
  saveRecord(stopped);
  showScreen('result');
  const total = history.length || 10;
  const isHighScore = !stopped && score >= Math.min(HIGH_SCORE_THRESHOLD, total);
  document.getElementById('resultTitle').textContent = stopped
    ? 'CỐ GẮNG HƠN Ở LẦN SAU!'
    : (isHighScore ? 'VINH DANH CHIẾN SĨ TÀI NĂNG!' : 'CHÚC MỪNG ĐỒNG CHÍ!');
  document.getElementById('resultText').textContent = stopped
    ? 'Đồng chí đã dừng phần thi. Kết quả đã được lưu trên thiết bị.'
    : 'Đồng chí đã hoàn thành 10 câu hỏi. Kết quả đã được lưu trên thiết bị.';
  document.getElementById('scoreValue').textContent = 'SỐ CÂU ĐÚNG: ' + score + '/' + history.length;
  document.getElementById('review').classList.add('hidden');
  document.getElementById('review').innerHTML = '';
  triggerVictoryEffects(isHighScore);
}

function showReview() {
  const review = document.getElementById('review');
  if (!review.classList.contains('hidden')) {
    review.classList.add('hidden');
    return;
  }
  review.innerHTML = '<h3>CHI TIẾT KẾT QUẢ</h3>';
  if (!history.length) review.innerHTML += '<p>Chưa có câu trả lời được ghi nhận.</p>';
  history.forEach((item, i) => {
    const p = document.createElement('p');
    p.textContent = 'Câu ' + (i + 1) + ': Chọn ' + item.selected + ' | Đáp án đúng: ' + item.answer + ' | ' + (item.timedOut ? 'HẾT GIỜ' : (item.correct ? 'ĐÚNG' : 'SAI'));
    review.appendChild(p);
  });
  review.classList.remove('hidden');
}

function showLeaderboard() {
  const list = document.getElementById('leaderboardList'), records = getRecords();
  list.innerHTML = '';
  if (!records.length) {
    const p = document.createElement('p');
    p.textContent = 'Chưa có thành tích nào. Hãy hoàn thành một bộ đề để ghi danh!';
    list.appendChild(p);
  }
  records.forEach((r, i) => {
    const row = document.createElement('div');
    row.className = 'leaderboard-row';
    const rank = document.createElement('span');
    rank.className = 'leaderboard-rank';
    rank.textContent = ['🥇', '🥈', '🥉'][i] || ('#' + (i + 1));
    const detail = document.createElement('span');
    detail.textContent = 'Bộ đề ' + String(r.set).padStart(2, '0') + ' · ' + new Date(r.playedAt).toLocaleString('vi-VN');
    const result = document.createElement('span');
    result.className = 'leaderboard-score';
    result.textContent = r.correct + '/' + r.total + ' câu';
    row.append(rank, detail, result);
    list.appendChild(row);
  });
  showScreen('leaderboard');
}

function clearLeaderboard() {
  if (!confirm('Xóa toàn bộ bảng thành tích đã lưu trên thiết bị này?')) return;
  localStorage.removeItem('chienSiLeaderboard');
  showLeaderboard();
}

function nextPart() {
  triggerVictoryEffects(false);
  showSets();
}

function exitGame() {
  if (!confirm('Đồng chí muốn kết thúc phiên chơi?')) return;
  stopQuestionTimer();
  stopBackgroundMusic();
  triggerVictoryEffects(false);
  showScreen('welcome');
}
// Chặn pinch-zoom (iOS Safari) và double-tap zoom khi chơi
(function lockViewportZoom() {
  ['gesturestart', 'gesturechange', 'gestureend'].forEach((evt) => {
    document.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
  });

  document.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches.length > 1) {
      e.preventDefault();
    }
  }, { passive: false });

  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });
})();
(function lockQuizDrag() {
  document.addEventListener('touchmove', (e) => {
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;
    if (target.closest('.review')) return;
    if (target.closest('#quiz, .question-panel, .answers, .quiz-controls')) {
      e.preventDefault();
    }
  }, { passive: false });
})();