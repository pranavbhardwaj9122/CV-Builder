document.getElementById('generate').addEventListener('click', function() {
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const summary = document.getElementById('summary').value.trim();
    const education = document.getElementById('education').value.trim();
    const academic = document.getElementById('academic').value.trim();
    const experience = document.getElementById('experience').value.trim();
    const skills = document.getElementById('skills').value.trim();
    const certificates = document.getElementById('certificates').value.trim();
    const languages = document.getElementById('languages').value.trim();
    
    
    

    // Validate required fields
    if (!name || !email || !phone) {
        alert('Please fill in all required fields (Name, Email, Phone).');
        return;
    }

    // Populate preview
    document.getElementById('preview-name').textContent = name;
    document.getElementById('preview-contact').textContent = `${email} | ${phone}${address ? ' | ' + address : ''}`;
    document.getElementById('preview-summary').textContent = summary || 'Not provided';
    document.getElementById('preview-education').textContent = education || 'Not provided';
    document.getElementById('preview-academic').textContent = academic || 'Not provided';
    document.getElementById('preview-experience').textContent = experience || 'Not provided';
    document.getElementById('preview-skills').textContent = skills || 'Not provided';
    document.getElementById('preview-certificates').textContent = certificates || 'Not provided';
    document.getElementById('preview-languages').textContent = languages || 'Not provided';

    // Show preview
    document.getElementById('cv-preview').style.display = 'block';
    document.getElementById('cv-preview').scrollIntoView({ behavior: 'smooth' });
});

// Fullscreen toggle for CV preview
document.getElementById('fullscreen-btn').addEventListener('click', function() {
    const elem = document.getElementById('cv-preview');
    if (!document.fullscreenElement) {
        elem.requestFullscreen().catch(err => {
            console.error(`Error attempting to enable fullscreen: ${err.message}`);
            alert('Fullscreen not supported or blocked by browser.');
        });
    } else {
        document.exitFullscreen();
    }
});

document.getElementById('download').addEventListener('click', function() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Get preview content
    const content = document.getElementById('cv-content').innerText;

    // Add to PDF (basic text; for better formatting, use html2canvas)
    doc.text(content, 10, 10);
    doc.save('my-cv.pdf');
});