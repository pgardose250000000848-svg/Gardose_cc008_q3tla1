document.addEventListener('DOMContentLoaded', () => {
    const photoInput = document.getElementById('photoInput');
    const photoPreview = document.getElementById('photoPreview');

    if (photoInput) {
        photoInput.addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    photoPreview.src = e.target.result;
                    photoPreview.style.display = 'block';
                };
                reader.readAsDataURL(file);
            } else {
                photoPreview.src = '#';
                photoPreview.style.display = 'none';
            }
        });
    }
});


function handleFormSubmit(event) {
    event.preventDefault(); 
    const form = event.target;

    if (form.elements['password'].value !== form.elements['confirm_password'].value) {
        alert("Passwords do not match!");
        return false;
    }

    const data = {};
    const photoInput = document.getElementById('photoInput');
    
    if (photoInput && photoInput.files.length > 0) {
        const file = photoInput.files[0];
        
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = function() {
                data['photo_data'] = reader.result;
                data['photo_filename'] = file.name;
                resolve();
            };
            reader.readAsDataURL(file);
        }).then(() => {
            collectAndSubmitData(form, data);
        });
    } else {
        collectAndSubmitData(form, data);
    }
}

function collectAndSubmitData(form, data) {
    const elements = form.elements;
    
    for (let i = 0; i < elements.length; i++) {
        const el = elements[i];
        if (el.name && el.type !== 'file') {
            if (el.type === 'radio' && !el.checked) continue;
            
            data[el.name] = el.value;
        }
    }
    
    localStorage.setItem('formData', JSON.stringify(data));
    window.location.href = 'output.html';
}