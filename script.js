function openModal(id, title, desc, type, priority, assignee, color, epic) {
  document.getElementById('modal-ticket-id').textContent = id;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-desc').textContent = desc;
  document.getElementById('modal-type').textContent = type;
  document.getElementById('modal-priority').textContent = priority;
  document.getElementById('modal-assignee').textContent = assignee;
  document.getElementById('modal-epic').textContent = epic;
  document.getElementById('modal').classList.add('open');
}

function closeModal(event) {
  if (event.target === document.getElementById('modal')) {
    document.getElementById('modal').classList.remove('open');
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.getElementById('modal').classList.remove('open');
});