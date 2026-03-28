function updateDateTime() {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour12: false });
    const date = now.toLocaleDateString('en-US');
    document.getElementById('date-time').textContent = `Date: ${date} | Time: ${time}`;
}

window.onload = function() {
    updateDateTime();
    setInterval(updateDateTime, 1000);
};