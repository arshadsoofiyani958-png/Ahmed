document.addEventListener('DOMContentLoaded', () => {
    // Target Date: February 1st, 2026, 00:00:00
    // Note: Month is 0-indexed in Javascript Date constructor (0 = Jan, 1 = Feb)
    const targetDate = new Date(2026, 1, 1, 0, 0, 0).getTime();

    const units = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    };

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            // Event has passed
            clearInterval(interval);
            document.querySelector('.countdown').innerHTML = '<div class="time-unit"><span class="number">Launched!</span></div>';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        units.days.innerText = days.toString().padStart(2, '0');
        units.hours.innerText = hours.toString().padStart(2, '0');
        units.minutes.innerText = minutes.toString().padStart(2, '0');
        units.seconds.innerText = seconds.toString().padStart(2, '0');
    }

    // Initial call
    updateCountdown();
    // Update every second
    const interval = setInterval(updateCountdown, 1000);

    // Form Handling
    const form = document.getElementById('signupForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const btn = form.querySelector('.submit-btn');
        const originalText = btn.innerText;
        
        // Simulate API call
        btn.innerText = 'Subscribing...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerText = 'Subscribed!';
            btn.style.background = '#22c55e'; // Green success color
            document.getElementById('email').value = '';
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = ''; // Reset
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });

    // Mouse Move Parallax Effect for Background
    const bg = document.querySelector('.background-animation');
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        bg.style.transform = `translate(${x * 20}px, ${y * 20}px) scale(1.1)`;
    });
});
