const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwFFjC1j6z8IqCFCcb0RRbqQ1krS1DWiE2E_8Ijj-VlK7EcxnuONg4O3my-SKTPfTOE/exec";

const form = document.querySelector("#signup-form");
const submitButton = form.querySelector("button");
const statusText = document.querySelector("#form-status");
const submitFrame = document.querySelector('iframe[name="submit-frame"]');

let submitted = false;

function setStatus(message, type = "") {
  statusText.textContent = message;
  statusText.className = `form-status${type ? ` is-${type}` : ""}`;
}

if (APPS_SCRIPT_URL) {
  form.action = APPS_SCRIPT_URL;
} else {
  setStatus("請先完成 Apps Script 部署，並將網址貼回來設定後再送出。", "error");
}

form.addEventListener("submit", (event) => {
  if (!APPS_SCRIPT_URL) {
    event.preventDefault();
    setStatus("尚未設定 Apps Script 網址，請先完成 Google Sheet 部署。", "error");
    return;
  }

  if (!form.reportValidity()) {
    event.preventDefault();
    return;
  }

  submitted = true;
  submitButton.disabled = true;
  setStatus("正在送出報名資料...");
});

submitFrame.addEventListener("load", () => {
  if (!submitted) {
    return;
  }

  submitted = false;
  submitButton.disabled = false;
  form.reset();
  setStatus("已送出，請到 Google Sheet 確認資料是否成功寫入。", "success");
});
