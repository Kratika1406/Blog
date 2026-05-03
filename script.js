function openModal(title, text) {
  document.getElementById('modal').style.display = 'flex';
  document.getElementById('modal-title').innerText = title;
  document.getElementById('modal-text').innerText = text;
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}