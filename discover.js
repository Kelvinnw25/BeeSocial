// discover.js

document.addEventListener("DOMContentLoaded", () => {
    initSwipe();
});

/**
 * ==========================================================
 * Fungsi untuk Halaman Discover (discover.html)
 * ==========================================================
 */
function initSwipe() {
    const nopeBtn = document.getElementById('nope-btn');
    const likeBtn = document.getElementById('like-btn');
    const swipeCard = document.querySelector('.swipe-card');

    // Data dummy untuk simulasi
    const profiles = [
        { name: "Edmund Setiady, 20", img: "https://i.imgur.com/uG9g5rG.jpeg" },
        { name: "Chandra, 21", img: "https://i.imgur.com/cE0Yq3e.jpeg" },
        { name: "Ronald, 20", img: "https://i.imgur.com/6Xw6gYm.jpeg" }
    ];
    let currentIndex = 0;

    function loadProfile(profile) {
        if(swipeCard) {
            swipeCard.querySelector('img').src = profile.img;
            swipeCard.querySelector('h3').textContent = profile.name;
        }
    }

    // Muat profil pertama (jika ada)
    if (profiles.length > 0 && swipeCard) {
        loadProfile(profiles[currentIndex]);
    } else if(swipeCard) {
        swipeCard.innerHTML = '<h3>Tidak ada orang baru di sekitarmu.</h3>';
    }

    function handleSwipe(action) {
        if (!swipeCard) return;

        swipeCard.classList.add(action === 'like' ? 'swipe-right' : 'swipe-left');

        setTimeout(() => {
            swipeCard.classList.remove('swipe-right', 'swipe-left');
            currentIndex = (currentIndex + 1) % profiles.length;
            loadProfile(profiles[currentIndex]);
            }, 500); 
    }

    if(nopeBtn) nopeBtn.addEventListener('click', () => handleSwipe('nope'));
    if(likeBtn) likeBtn.addEventListener('click', () => handleSwipe('like'));
}