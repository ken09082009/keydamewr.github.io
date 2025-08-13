const keyURL = "https://github.com/ken09082009/keydamewr.github.io/blob/main/key.json";

const startBtn = document.getElementById('startBtn');
const keyInput = document.getElementById('keyInput');
const delayInput = document.getElementById('delayInput');
const loopInput = document.getElementById('loopInput');
const msg = document.getElementById('msg');

const fingerprintBox = document.getElementById('fingerprintBox');
const fingerprintResult = document.getElementById('fingerprintResult');
const fingerprintDisplay = document.getElementById('fingerprintDisplay');
const copyFingerprintBtn = document.getElementById('copyFingerprintBtn');
const getFingerprintBtn = document.getElementById('getFingerprintBtn');

// Hàm tạo mã máy (Fingerprint)
function getFingerprint() {
  return btoa(
    navigator.userAgent +
    navigator.language +
    screen.width +
    screen.height +
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
}

// Xử lý nút "Lấy mã máy (Fingerprint)"
getFingerprintBtn.addEventListener('click', () => {
  const fingerprint = getFingerprint();
  fingerprintDisplay.value = fingerprint;
  fingerprintResult.style.display = 'block';
  msg.textContent = '✅ Mã máy đã được tạo. Gửi cho admin để được kích hoạt.';
});

// Xử lý nút sao chép mã máy
copyFingerprintBtn.addEventListener('click', () => {
  fingerprintDisplay.select();
  fingerprintDisplay.setSelectionRange(0, 99999); // cho mobile
  document.execCommand('copy');
  msg.textContent = '✅ Mã máy đã được sao chép. Gửi admin để kích hoạt key.';
});

// Xử lý nút bắt đầu chạy
startBtn.addEventListener('click', async () => {
  msg.textContent = '⏳ Đang kiểm tra KEY...';
  fingerprintResult.style.display = 'none';

  const inputKey = keyInput.value.trim();
  if (!inputKey) {
    msg.textContent = '⚠️ Vui lòng nhập KEY.';
    return;
  }

  try {
    const res = await fetch(keyURL);
    if (!res.ok) throw new Error('Lỗi tải file JSON');
    const keyList = await res.json();

    // Tìm key trong danh sách
    const keyObj = keyList.find(item => item.key === inputKey);

    if (!keyObj) {
      msg.textContent = '⛔ Key không hợp lệ hoặc không tồn tại.';
      return;
    }

    if (!keyObj.active) {
      msg.textContent = '⛔ Key này đã bị vô hiệu hóa.';
      return;
    }

    const fingerprint = getFingerprint();

    if (!keyObj.fingerprint) {
      // Key hợp lệ nhưng chưa gắn mã máy => hiện fingerprint cho user gửi admin
      msg.textContent = '🔐 Key hợp lệ nhưng chưa được gắn máy. Gửi mã máy cho admin để kích hoạt.';
      fingerprintDisplay.value = fingerprint;
      fingerprintResult.style.display = 'block';
      return;
    }

    if (keyObj.fingerprint !== fingerprint) {
      // Nếu mã máy không trùng khớp => không cho dùng key
      msg.textContent = '❌ Key này đã được sử dụng trên máy khác. Không thể dùng lại.';
      return;
    }

    msg.textContent = `✅ Key hợp lệ. ${keyObj.note ? 'Ghi chú: ' + keyObj.note : ''}`;

    const delayTime = parseInt(delayInput.value, 10) || 3000;
    const loopCount = parseInt(loopInput.value, 10) || 100;

    // Gửi message để content script chạy
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs.length) {
        msg.textContent = '⛔ Không tìm thấy tab đang mở.';
        return;
      }

      chrome.scripting.executeScript({
        target: { tabId: tabs[0].id },
        files: ['content.js']
      }).then(() => {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'start',
          delayTime,
          loopCount
        });
      }).catch(err => {
        msg.textContent = '❌ Lỗi khi inject content script.';
        console.error(err);
      });
    });

  } catch (err) {
    console.error("❌ Lỗi khi kiểm tra key:", err);
    msg.textContent = '❌ Không thể kiểm tra key. Kiểm tra kết nối hoặc file JSON.';
  }
});
