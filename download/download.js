// Enable only after approval and deployment of the exact ZIP alongside this page.
const released = false;
const zipName = 'ESM-Build9-Alert1-Free-win-x64.zip';
const panel = document.querySelector('#availability');
if (released) {
  const link = document.createElement('a');
  link.href = zipName;
  link.download = zipName;
  link.className = 'button';
  link.textContent = '↓  Download free ZIP · 49.5 MB';
  panel.replaceChildren(link);
}

const fileInput = document.querySelector('#file');
const result = document.querySelector('output');
let selection = 0;
function show(text, state = '') {
  result.textContent = text;
  result.className = state;
}
fileInput.addEventListener('change', async () => {
  const request = ++selection;
  const file = fileInput.files[0];
  fileInput.value = '';
  if (!file) return show('');
  const type = file.name.split('.').pop().toLowerCase();
  if (!['zip', 'exe'].includes(type) || !file.name.includes('.')) {
    return show('Choose the Build 9 Alert Revision 1 ZIP or Windows EXE.', 'error');
  }
  if (!window.crypto?.subtle) return show('Use the PowerShell instructions below to verify this file.', 'error');
  if (file.size > 55_000_000) return show('Size mismatch. Do not open this file.', 'error');
  show('Checking ' + file.name + '…');
  try {
    const bytes = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
    if (request !== selection) return;
    const hash = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('');
    if (hash !== document.getElementById(type).textContent.trim()) {
      return show('Mismatch for ' + file.name + '. Do not open it. Download a fresh copy from the trusted source. Calculated SHA-256: ' + hash, 'error');
    }
    show('SHA-256 matches for ' + file.name + '. ' + (type === 'zip' ? 'Extract the ZIP and check the EXE next.' : 'Review the installation instructions below.'), 'ok');
  } catch {
    if (request === selection) show('Could not verify the file. Use PowerShell below before proceeding.', 'error');
  }
});
