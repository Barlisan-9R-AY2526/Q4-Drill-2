function checkHeatIndex() {
    
    const temp = parseFloat(document.getElementById('temperature').value);
    const humidity = parseFloat(document.getElementById('humidity').value);

    if (isNaN(temp) || isNaN(humidity)) {
        window.alert('Please enter valid numerical values for temperature and humidity.');
        return;
    }

    const heatIndex = temp + (0.33 * humidity) - 4;

    let status = '';

    if (temp >= 20 && temp <= 24 && humidity >= 30 && humidity <= 50 && heatIndex <= 27) {
        status = 'Comfortable / Cool';
    } else if (temp >= 25 && temp <= 27 && humidity >= 40 && humidity <= 60 && heatIndex >= 28 && heatIndex <= 32) {
        status = 'Warm';
    } else if (temp >= 28 && temp <= 31 && humidity >= 50 && humidity <= 70 && heatIndex >= 33 && heatIndex <= 37) {
        status = 'Hot';
    } else if (temp >= 32 && temp <= 35 && humidity >= 60 && humidity <= 80 && heatIndex >= 38 && heatIndex <= 41) {
        status = 'Very Hot / Caution';
    } else if (temp >= 36 && humidity >= 70 && humidity <= 100 && heatIndex >= 42) {
        status = 'Extreme Heat / Danger';
    } else {
        status = 'Unclassified / Outside standard ranges';
    }

    window.alert(`Heat Index: ${heatIndex.toFixed(2)}°C\nStatus: ${status}`);
}