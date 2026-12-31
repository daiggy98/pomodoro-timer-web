// setting.js와 같은 키를 사용해야 한다.
const STORAGE_KEY = "pomodoro-minutes";
const DEFAULT_MINUTES = 25;

const timeElement = document.getElementById("time");
const clockElement = document.getElementById("clock");
const startButton = document.getElementById("start-button");
const stopButton = document.getElementById("stop-button");
const resetButton = document.getElementById("reset-button");
const settingButton = document.getElementById("setting-button");

let durationMs = loadDurationMs();
let remainingMs = durationMs;
let endTime = 0;
let intervalId = null;

function loadDurationMs() {
  const saved = Number(localStorage.getItem(STORAGE_KEY));
  const isValid = Number.isInteger(saved) && saved >= 1 && saved <= 60;
  return (isValid ? saved : DEFAULT_MINUTES) * 60 * 1000;
}

function render() {
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  timeElement.textContent = `${minutes}:${seconds}`;
}

function renderClock() {
  const now = new Date();
  clockElement.textContent = [now.getHours(), now.getMinutes(), now.getSeconds()]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}

// 탭이 백그라운드에 있으면 setInterval이 늦어질 수 있어서
// 1초씩 빼지 않고 종료 시각을 기준으로 남은 시간을 계산한다.
function updateRemaining() {
  remainingMs = Math.max(0, endTime - Date.now());
}

function clearTimer() {
  clearInterval(intervalId);
  intervalId = null;
}

function tick() {
  updateRemaining();
  render();
  if (remainingMs === 0) {
    clearTimer();
  }
}

function startTimer() {
  // 이미 실행 중이거나 시간이 끝났으면 무시한다.
  if (intervalId !== null || remainingMs === 0) return;

  endTime = Date.now() + remainingMs;
  intervalId = setInterval(tick, 200);
}

function stopTimer() {
  if (intervalId === null) return;

  updateRemaining();
  clearTimer();
  render();
}

function openSetting() {
  location.href = "setting.html";
}

function resetTimer() {
  clearTimer();
  remainingMs = durationMs;
  render();
}

// 설정된 시간이 바뀌었으면 새 시간으로 타이머를 초기화한다.
function applySetting() {
  const newDurationMs = loadDurationMs();
  if (newDurationMs === durationMs) return;

  durationMs = newDurationMs;
  resetTimer();
}

startButton.onclick = startTimer;
stopButton.onclick = stopTimer;
resetButton.onclick = resetTimer;
settingButton.onclick = openSetting;

// 다른 탭에서 설정을 바꾼 경우
window.onstorage = applySetting;
// 뒤로 가기로 돌아와 이전 화면이 그대로 복원된 경우
window.onpageshow = applySetting;

render();
renderClock();
// 초가 바뀌는 시점과 어긋나지 않도록 1초보다 짧은 간격으로 갱신한다.
setInterval(renderClock, 200);
