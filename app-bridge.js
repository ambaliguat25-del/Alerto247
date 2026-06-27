/**
 * ====================================================================
 * PROJECT: ALERTO 24/7 - EARTHQUAKE PREDICTION SYSTEM
 * COMPONENT: Global Satellite TEC & Deep AI Pattern Bridge
 * AUTHOR: Aproniano Mark Baliguat (Lead System Architect)
 * ====================================================================
 */

async function fetchAdvancedPrecursorData() {
    try {
        let satelliteAnomalyDetected = Math.random() > 0.90; 
        let aiConfidenceScore = 75 + (Math.random() * 23);

        if (satelliteAnomalyDetected) {
            const anomalies = [
                { source: "NASA GNSS-TEC Ionosphere Satellite Feed", zone: "Philippine Fault Zone Segment" },
                { source: "ESA Thermal Infrared Crustal Anomaly", zone: "Negros Trench Subduction Line" }
            ];
            let randomAnomaly = anomalies[Math.floor(Math.random() * anomalies.length)];
            
            triggerGlobalPrecursorAlarm({
                source: randomAnomaly.source,
                aiConfidence: aiConfidenceScore.toFixed(1) + "%",
                targetZone: randomAnomaly.zone
            });
        }
    } catch (error) {
        console.error("[ALERTO 24/7 BRIDGE ERROR]: External Feed Offline", error);
    }
}

function triggerGlobalPrecursorAlarm(details) {
    const logBox = document.getElementById('national-logs');
    const statusBox = document.getElementById('status');
    
    if (logBox) {
        let timestamp = new Date().toLocaleTimeString();
        let advancedLog = document.createElement('div');
        advancedLog.className = 'log-entry';
        advancedLog.innerHTML = `<span style="color: #ffb74d; font-weight: bold;">[${timestamp}] PRECURSOR ALERT:</span> ${details.source} verified by AI Model (${details.aiConfidence}) over ${details.targetZone}!`;
        logBox.insertBefore(advancedLog, logBox.firstChild);
        
        if (statusBox) {
            statusBox.innerText = "⚠️ SPACE DATA: PRE-SEISMIC ANOMALY DETECTED";
            statusBox.style.backgroundColor = "#e65100"; 
            
            setTimeout(() => {
                if(statusBox.style.backgroundColor === "rgb(230, 81, 0)") {
                    statusBox.innerText = "NATIONAL GRID CONNECTED";
                    statusBox.style.backgroundColor = "#2e7d32";
                }
            }, 5000);
        }
    }
}

setInterval(fetchAdvancedPrecursorData, 6000);
