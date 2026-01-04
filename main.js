const clockGrid = document.getElementById('clockGrid');
const refreshBtn = document.getElementById('refreshBtn');

// API'den çekeceğimiz bölgeler
const timezones = [
    'Europe/Istanbul',
    'America/New_York',
    'Asia/Tokyo',
    'Europe/London',
    'Australia/Sydney',
    'Europe/Berlin'
];

async function fetchWorldTimes() {
    clockGrid.innerHTML = '<div class="loading">Uydularla bağlantı kuruluyor...</div>';
    
    try {
        // Tüm istekleri paralel başlatıyoruz
        const requests = timezones.map(zone => 
            fetch(`https://worldtimeapi.org/api/timezone/${zone}`).then(res => res.json())
        );

        const results = await Promise.all(requests);
        renderClocks(results);

    } catch (error) {
        console.error(error);
        clockGrid.innerHTML = '<div class="loading" style="color:red">API Bağlantı Hatası!</div>';
    }
}

function renderClocks(dataList) {
    clockGrid.innerHTML = ''; 

    dataList.forEach(data => {
        const city = data.timezone.split('/')[1].replace('_', ' ');
        
        // Gelen tarih verisini Date objesine çevir
        const dateTime = new Date(data.datetime);

        // --- DÜZELTME BURADA YAPILDI ---
        // timeZone parametresini API'den gelen 'data.timezone' ile eşliyoruz.
        // Böylece tarayıcı kendi saatini değil, o şehrin saatini gösteriyor.
        const timeStr = dateTime.toLocaleTimeString('tr-TR', { 
            timeZone: data.timezone, // Örn: 'Asia/Tokyo'
            hour: '2-digit', 
            minute: '2-digit' 
        });

        const dateStr = dateTime.toLocaleDateString('tr-TR', { 
            timeZone: data.timezone, // Tarih de o ülkeye göre olsun (Tokyo'da gün dönmüş olabilir)
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
        });

        const card = document.createElement('div');
        card.className = 'clock-card';
        card.innerHTML = `
            <div class="city-name">${city}</div>
            <div class="time-display">${timeStr}</div>
            <div class="date-display">${dateStr}</div>
        `;
        clockGrid.appendChild(card);
    });
}

refreshBtn.addEventListener('click', fetchWorldTimes);
fetchWorldTimes();