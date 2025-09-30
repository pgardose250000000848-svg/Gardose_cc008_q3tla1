document.addEventListener('DOMContentLoaded', () => {
    const dataString = localStorage.getItem('formData');
    const table = document.getElementById('outputTable');

    if (!dataString) {
        table.innerHTML = '<tr><td colspan="2">No data found.</td></tr>';
        return;
    }

    const data = JSON.parse(dataString);
    const exclude = ['password', 'confirm_password', 'photo_data', 'photo_filename']; 
    
    function formatKey(key) {
        let s = key.replace(/_/g, ' ');
        s = s.replace(/\b\w/g, c => c.toUpperCase());
        return s.startsWith('Ec ') ? 'Emergency Contact ' + s.substring(3) : s;
    }

    if (data.hasOwnProperty('photo_data') && data['photo_data']) {
        const photoRow = table.insertRow();
        const header = photoRow.insertCell();
        header.innerHTML = '<strong>Photo</strong>';
        
        const value = photoRow.insertCell();
        
        value.innerHTML = `
            <div>
                <img src="${data['photo_data']}" alt="${data['photo_filename']}" style="max-width: 200px; height: auto; border: 1px solid #ccc; display: block; margin-bottom: 5px;">
                <p style="font-size: 0.9em; color: #333; margin: 0;">Filename: ${data['photo_filename']}</p>
            </div>
        `;
    }

    for (const key in data) {
        if (data.hasOwnProperty(key) && !exclude.includes(key)) {
            const row = table.insertRow();
            
            const header = row.insertCell();
            header.innerHTML = `<strong>${formatKey(key)}</strong>`;

            const value = row.insertCell();
            value.textContent = data[key];
        }
    }
});