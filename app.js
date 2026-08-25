const modal = document.querySelector('#modal');
const modalTitle = document.querySelector('#modalTitle');
const modalText = document.querySelector('#modalText');
const modalConfirm = document.querySelector('#modalConfirm');

function openModal(title, text, confirmLabel = 'Confirm request') {
  modalTitle.textContent = title;
  modalText.textContent = text;
  modalConfirm.textContent = confirmLabel;
  modal.hidden = false;
  modalConfirm.focus();
}

function closeModal() {
  modal.hidden = true;
}

document.querySelectorAll('[data-benefit]').forEach((card) => {
  card.addEventListener('click', () => openModal(`Request ${card.dataset.benefit}`, 'Your request will be sent to the Barangay Desk for review.'));
});

document.querySelectorAll('[data-scroll]').forEach((button) => {
  button.addEventListener('click', () => document.querySelector(`#${button.dataset.scroll}`).scrollIntoView({ behavior: 'smooth' }));
});

document.querySelectorAll('[data-size]').forEach((button) => {
  button.addEventListener('click', () => {
    document.body.classList.remove('small-text', 'large-text');
    if (button.dataset.size === 'increase') document.body.classList.add('large-text');
    if (button.dataset.size === 'decrease') document.body.classList.add('small-text');
  });
});

document.querySelector('#contrastToggle').addEventListener('click', (event) => {
  const enabled = document.body.classList.toggle('high-contrast');
  event.currentTarget.setAttribute('aria-checked', String(enabled));
  event.currentTarget.classList.toggle('on', enabled);
});

const settingsPanel = document.querySelector('#settingsPanel');
const settingsToggle = document.querySelector('#settingsToggle');
settingsToggle.addEventListener('click', () => {
  settingsPanel.hidden = !settingsPanel.hidden;
  settingsToggle.setAttribute('aria-expanded', String(!settingsPanel.hidden));
});
document.querySelector('#settingsClose').addEventListener('click', () => {
  settingsPanel.hidden = true;
  settingsToggle.setAttribute('aria-expanded', 'false');
  settingsToggle.focus();
});
document.querySelector('#nightToggle').addEventListener('click', (event) => {
  const enabled = document.body.classList.toggle('night-mode');
  event.currentTarget.setAttribute('aria-checked', String(enabled));
  event.currentTarget.classList.toggle('on', enabled);
});

document.querySelector('#modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
modalConfirm.addEventListener('click', () => {
  modalTitle.textContent = 'Request sent';
  modalText.textContent = 'The Barangay Desk has received your request. We will notify you about the next step.';
  modalConfirm.textContent = 'Done';
  modalConfirm.onclick = closeModal;
});

document.querySelector('#staffSwitch').addEventListener('click', () => {
  document.querySelector('main').querySelectorAll(':scope > section:not(.staff-view)').forEach((section) => { section.hidden = true; });
  document.querySelector('#staffView').hidden = false;
  document.querySelector('#staffView').scrollIntoView({ behavior: 'smooth' });
  document.querySelector('#staffSwitch').hidden = true;
});
document.querySelector('#backToPortal').addEventListener('click', () => {
  document.querySelector('main').querySelectorAll(':scope > section:not(.staff-view)').forEach((section) => { section.hidden = false; });
  document.querySelector('#staffView').hidden = true;
  document.querySelector('#staffSwitch').hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.querySelectorAll('.review-button').forEach((button) => {
  button.addEventListener('click', () => openModal(`Review ${button.dataset.review}`, 'This citizen record is ready for staff review.', 'Approve record'));
});

document.querySelector('#recordSearch').addEventListener('input', (event) => {
  const query = event.target.value.toLowerCase();
  document.querySelectorAll('#recordsBody tr').forEach((row) => { row.hidden = !row.textContent.toLowerCase().includes(query); });
});

const idInputs = [document.querySelector('#oscaId'), document.querySelector('#validId')];
const submitIds = document.querySelector('#submitIds');
function updateUploadState() {
  idInputs.forEach((input) => {
    const name = document.querySelector(`#${input.id}Name`);
    const file = input.files[0];
    const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    const isValid = !file || (validTypes.includes(file.type) && file.size <= 5 * 1024 * 1024);
    if (file && !isValid) {
      input.value = '';
      name.textContent = 'Use JPG, PNG, or PDF under 5 MB';
      name.classList.add('error');
    } else {
      name.textContent = file ? file.name : 'Choose a file';
      name.classList.remove('error');
    }
    name.classList.toggle('selected', Boolean(file && isValid));
  });
  submitIds.disabled = !idInputs[0].files[0];
}
idInputs.forEach((input) => input.addEventListener('change', updateUploadState));
submitIds.addEventListener('click', () => {
  const status = document.querySelector('#uploadStatus');
  status.textContent = 'Submitted for review';
  status.classList.add('submitted');
  submitIds.textContent = 'Documents submitted';
  submitIds.disabled = true;
});