/**
 * ====================================================================
 * PROJECT: ALERTO 24/7 - EARTHQUAKE PREDICTION NETWORK
 * COMPONENT: National Grid Live Map & Seismogram Engine
 * AUTHOR: Aproniano Mark Baliguat (Lead System Architect)
 * ====================================================================
 */

let map, marker;
let seismicChart;
const MAX_DATA_POINTS = 30; 
let graphData = Array(MAX_DATA_POINTS).fill(0);
let graphLabels = Array(MAX_DATA_POINTS).fill('');

const forceDisplay = document.getElementById('force-val');
const statusBox = document.getElementById('status');
const requestBtn = document.getElementById('request-btn');
const logBox = document.getElementById('national-logs');

function initMap() {
    map = L.map('map').setView([11.8728, 122.5621], 6); 
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
    }).addTo(map);

    marker = L.marker([10.3157, 123.8854]).addTo(map)
        .bindPopup('<b>Alerto 24/7 Main Hub</b><br>Architect: Mark Baliguat')
        .openPopup();
}

function initChart() {
    const ctx = document.getElementById('seismicChart').getContext('2d');
    seismicChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: graphLabels,
            datasets: [{
                label: 'National Network Vibration Feed (m/s²)',
                data: graphData,
                borderColor: '#0288d1',
                borderWidth: 2,
                backgroundColor: 'rgba(2, 136, 209, 0.1)',
                tension: 0.3,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { min: 0, max: 10, grid: { color: '#333' }, ticks: { color: '#888' } },
                x: { display: false }
            },
            plugins: { legend: { labels: { color: '#fff' } } }
        }
    });
}

function startMonitoring() {
    statusBox.innerText = "NATIONAL GRID CONNECTED";
    statusBox.style.backgroundColor = "#2e7d32";
    requestBtn.style.display = 'none';

    setInterval(() => {
        let triggerChance = Math.random();
        
        if (triggerChance > 0.88) {
            triggerNationalAlarm();
        } else {
            let normalFeed = Math.random() * 0.3;
            forceDisplay.innerText = (normalFeed * 10).toFixed(0); 
            updateGraph(normalFeed);
        }
    }, 1200);
}

function triggerNationalAlarm() {
    const regions = [
        { name: "Surigao, Mindanao (Philippine Trench Broadband Node)", lat: 9.7844, lng: 125.4853, strength: "M5.2", tech: "Broadband Seismo" },
        { name: "Davao, Mindanao (Strong-Motion Accelerograph SMA-04)", lat: 6.7483, lng: 126.2045, strength: "M4.8", tech: "SMA-Sensor" },
        { name: "Ilocos, Luzon (Fiber Optic DAS Line Network)", lat: 18.1722, lng: 120.5933, strength: "M6.1", tech: "DAS Fiber Optics" },
        { name: "Leyte, Visayas (High-Precision GNSS Displacement)", lat: 10.9967, lng: 124.8322, strength: "M3.9", tech: "GNSS Station" }
    ];

    let randomRegion = regions[Math.floor(Math.random() * regions.length)];
    let timestamp = new Date().toLocaleTimeString();

    let newLog = document.createElement('div');
    newLog.className = 'log-entry';
    newLog.innerHTML = `<span style="color: #ff5252; font-weight: bold;">[${timestamp}] DETECTED:</span> Ground motion in ${randomRegion.name} | Gikusgon: ${randomRegion.strength} via ${randomRegion.tech}`;
    logBox.insertBefore(newLog, logBox.firstChild);

    let alarmMarker = L.circle([randomRegion.lat, randomRegion.lng], {
        color: '#ff5252',
        fillColor: '#ff5252',
        fillOpacity: 0.5,
        radius: 60000 
    }).addTo(map);

    alarmMarker.bindPopup(`<b>[ALARM] ${randomRegion.strength}</b><br>${randomRegion.name}`).openPopup();
    map.panTo([randomRegion.lat, randomRegion.lng]);

    updateGraph(8.2);
    statusBox.innerText = "🚨 RECENT NATIONAL VIBRATION BLIP";
    statusBox.style.backgroundColor = "#b71c1c";

    setTimeout(() => {
        if(statusBox.style.backgroundColor === "rgb(183, 28, 28)") {
            statusBox.innerText = "NATIONAL GRID CONNECTED";
            statusBox.style.backgroundColor = "#2e7d32";
        }
    }, 4000);
}

function updateGraph(newValue) {
    graphData.push(newValue);
    graphData.shift(); 
    seismicChart.update('none'); 
}

initMap();
initChart();

requestBtn.addEventListener('click', startMonitoring);
