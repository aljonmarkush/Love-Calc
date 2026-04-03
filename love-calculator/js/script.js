document.getElementById('calc-btn').addEventListener('click', function() {
    const n1 = document.getElementById('name1').value.trim();
    const n2 = document.getElementById('name2').value.trim();
    
    if(!n1 || !n2) { alert("Enter both names!"); return; }

    const combined = (n1 + n2).toLowerCase();
    let sum = 0;
    for (let i = 0; i < combined.length; i++) sum += combined.charCodeAt(i);
    const score = sum % 101;

    let verdict = score > 80 ? "Perfect Harmony. 🤍" : score > 50 ? "Strong Potential. ✨" : "A Work in Progress. ☕";

    document.getElementById('percentage').innerText = score + "%";
    document.getElementById('verdict').innerText = verdict;
    document.getElementById('result-area').classList.remove('hidden');
});

// Image Preview Logic
function setupPreview(inputId, imgId, labelId) {
    document.getElementById(inputId).addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const img = document.getElementById(imgId);
                img.src = e.target.result;
                img.style.display = 'block';
                document.getElementById(labelId).style.display = 'none';
            }
            reader.readAsDataURL(file);
        }
    });
}

setupPreview('photo1', 'img-preview1', 'label-photo1');
setupPreview('photo2', 'img-preview2', 'label-photo2');