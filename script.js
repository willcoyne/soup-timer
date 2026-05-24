// Background images
const backgroundImages = [
    'meandsoup.jpg',
    'meandsoup2.jpg',
    'meandsoup3.jpg'
];
let currentImageIndex = 0;

// Target dates
const targetDate1 = new Date('2026-08-23T09:00:00').getTime(); // August 23, 2026 at 9am
const targetDate2 = new Date('2026-07-09T21:00:00').getTime(); // July 9, 2026 at 9pm

function updateTimer(targetDate, timerId) {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        // Countdown has finished
        document.getElementById(`days${timerId}`).innerText = '0';
        document.getElementById(`hours${timerId}`).innerText = '0';
        document.getElementById(`minutes${timerId}`).innerText = '0';
        document.getElementById(`seconds${timerId}`).innerText = '0';
        return;
    }

    // Calculate time units
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update the DOM
    document.getElementById(`days${timerId}`).innerText = days;
    document.getElementById(`hours${timerId}`).innerText = pad(hours);
    document.getElementById(`minutes${timerId}`).innerText = pad(minutes);
    document.getElementById(`seconds${timerId}`).innerText = pad(seconds);
}

function pad(num) {
    return num < 10 ? '0' + num : num;
}

// Function to change background image
function changeBackgroundImage() {
    document.body.style.backgroundImage = `url('${backgroundImages[currentImageIndex]}')`;
    currentImageIndex = (currentImageIndex + 1) % backgroundImages.length;
}

// Update timers immediately on page load
updateTimer(targetDate1, 1);
updateTimer(targetDate2, 2);
changeBackgroundImage();

// Update timers every second
setInterval(() => {
    updateTimer(targetDate1, 1);
    updateTimer(targetDate2, 2);
}, 1000);

// Change background image every 3 seconds
setInterval(() => {
    changeBackgroundImage();
}, 3000);
