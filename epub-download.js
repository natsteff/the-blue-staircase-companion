'use strict';

if (navigator.standalone === true || matchMedia('(display-mode: standalone)').matches) {
  const sheet = document.createElement('dialog');
  sheet.className = 'epub-download-sheet';
  sheet.setAttribute('aria-labelledby', 'epub-download-title');
  sheet.innerHTML = `
    <h2 id="epub-download-title">Get the EPUB</h2>
    <p>Copy the link, then paste it into Safari to download the book.</p>
    <input type="url" aria-label="EPUB download link" readonly hidden>
    <p role="status" hidden></p>
    <form method="dialog">
      <button type="button">Copy download link</button>
      <button value="cancel">Cancel</button>
    </form>`;
  document.body.append(sheet);

  const linkField = sheet.querySelector('input');
  const notice = sheet.querySelector('[role="status"]');
  sheet.querySelector('button[type="button"]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(linkField.value);
      notice.textContent = 'Link copied. Paste it into Safari.';
    } catch {
      linkField.hidden = false;
      linkField.focus();
      linkField.select();
      notice.textContent = 'Copy the selected link and paste it into Safari.';
    }
    notice.hidden = false;
  });

  for (const link of document.querySelectorAll('a[download]')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      linkField.value = link.href;
      linkField.hidden = true;
      notice.hidden = true;
      sheet.showModal();
    });
  }
}
