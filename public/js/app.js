// Modal functionality
const modal = document.getElementById('uploadModal');
const btn = document.getElementById('uploadBtn');
const span = document.getElementsByClassName('close')[0];

if (btn) {
  btn.onclick = function() {
    modal.style.display = 'block';
  }
}

if (span) {
  span.onclick = function() {
    modal.style.display = 'none';
  }
}

window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = 'none';
  }
}

// Upload form
const uploadForm = document.getElementById('uploadForm');
if (uploadForm) {
  uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(uploadForm);
    // Add year and subject from URL
    const urlParts = window.location.pathname.split('/');
    formData.append('year', urlParts[2]);
    formData.append('subject', decodeURIComponent(urlParts[3]));

    try {
      const response = await fetch('/upload', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();
      if (result.success) {
        alert('تم رفع الملف بنجاح');
        modal.style.display = 'none';
        location.reload();
      } else {
        alert('خطأ في الرفع');
      }
    } catch (err) {
      console.error(err);
      alert('خطأ في الاتصال');
    }
  });
}
