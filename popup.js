const STORAGE_KEY = 'hypeIsTakibiUrl';
const input = document.getElementById('is-takibi-url');
const status = document.getElementById('is-takibi-status');

chrome.storage.local.get(STORAGE_KEY, (data) => {
  input.value = data?.[STORAGE_KEY] || '';
});

document.getElementById('is-takibi-save').addEventListener('click', () => {
  const url = input.value.trim();
  chrome.storage.local.set({ [STORAGE_KEY]: url }, () => {
    status.textContent = url ? 'Adres kaydedildi. Timesheet sayfasını yenile.' : 'Adres silindi.';
  });
});
