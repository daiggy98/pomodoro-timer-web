// index.js와 같은 키를 사용해야 한다.
const STORAGE_KEY = "pomodoro-minutes";

const minutesInput = document.getElementById("minutes-input");
const saveButton = document.getElementById("save-button");

function updateSaveButton() {
  saveButton.disabled = minutesInput.value === "";
}

function saveSetting() {
  // input의 min, max 범위를 벗어나거나 정수가 아니면
  // 브라우저 기본 안내 문구를 띄우고 저장하지 않는다.
  if (!minutesInput.reportValidity()) return;

  localStorage.setItem(STORAGE_KEY, String(Number(minutesInput.value)));
  location.href = "index.html";
}

const savedMinutes = localStorage.getItem(STORAGE_KEY);
if (savedMinutes !== null) {
  minutesInput.value = savedMinutes;
}
updateSaveButton();

minutesInput.oninput = updateSaveButton;
saveButton.onclick = saveSetting;
