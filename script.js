const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const headerText = document.getElementById('headerText');

// Move the "No" button randomly
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
});

// Celebration logic
yesBtn.addEventListener('click', () => {
    headerText.innerHTML = "I knew you'd say yes, Kutlo! 😉❤️";
    
    // Hide the buttons and the music player to show the message
    document.querySelector('.btn-group').style.display = 'none';
    document.querySelector('.music-player').style.opacity = '0.5';

    // Infinite Confetti Loop
    var duration = 15 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      var particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
});
