/* script.js (Versi Global) */

// Menjalankan fungsi utama setelah semua konten halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
    
  // Cek ID dari body untuk menjalankan JS yang spesifik
  // Pastikan kamu sudah menambahkan id="..." di tag <body> di file HTML-mu
    const bodyId = document.body.id;

    if (bodyId === 'page-onboarding') {
        initOnboardingCarousel();
    } else if (bodyId === 'page-passions') {
        initPassions();
    } else if (bodyId === 'page-discover') {
        initSwipe();
    } else if (bodyId === 'page-messages') {
        initMessages();
    }
    
  // Halaman 'matches' dan 'profile' tidak punya JS interaktif
  // jadi tidak perlu ada 'else if' untuk mereka.
});

/**
 * ==========================================================
 * 1. Halaman Onboarding (index.html)
 * Mengurus carousel/slider gambar dan dots.
 * ==========================================================
 */
function initOnboardingCarousel() {
    const slider = document.querySelector('.carousel-slider');
    const slides = document.querySelectorAll('.carousel-slide');
    const dotsContainer = document.querySelector('.carousel-dots');
    
    // Jika elemen tidak ditemukan, hentikan fungsi
    if (!slider || !slides || !dotsContainer) return;

    let currentIndex = 0;
    
    // Buat dots navigasi secara dinamis
    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.dataset.index = index;
        dotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.dot');

    // Fungsi untuk update dot yang aktif
    function updateDots() {
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentIndex].classList.add('active');
    }

  // Fungsi untuk pindah slide
    function goToSlide(index) {
        slider.style.transform = `translateX(-${index * 100}%)`;
        currentIndex = index;
        updateDots();
    }

    // Event listener untuk klik dot
    dotsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('dot')) {
        goToSlide(e.target.dataset.index);
        }
    });

  // Efek auto-slide setiap 4 detik
    setInterval(() => {
        let nextIndex = (currentIndex + 1) % slides.length;
        goToSlide(nextIndex);
    }, 4000);
}


/**
 * ==========================================================
 * 2. Halaman Passions (passions.html)
 * Mengurus pemilihan hobi (efek toggle).
 * ==========================================================
 */
function initPassions() {
    const passionsGrid = document.querySelector('.passions-grid');
    if (!passionsGrid) return;

  // Event listener untuk seluruh grid hobi
    passionsGrid.addEventListener('click', (e) => {
        // Cari elemen .passion-tag terdekat yang diklik
        const tag = e.target.closest('.passion-tag');
        if (tag) {
        // Efek toggle (memilih/melepas)
        tag.classList.toggle('selected');
        }
    });
}

/**
 * ==========================================================
 * 3. Halaman Discover (discover.html)
 * Mengurus logika swipe kartu.
 * ==========================================================
 */
function initSwipe() {
    const nopeBtn = document.getElementById('nope-btn');
    const likeBtn = document.getElementById('like-btn');
    const swipeCard = document.querySelector('.swipe-card');

    // Jika elemen tidak ditemukan, hentikan fungsi
    if (!swipeCard || !nopeBtn || !likeBtn) return;

    // Data profil bohongan (dummy) untuk simulasi
    const profiles = [
        { name: "Edmund Setiady, 20", img: "https://i.imgur.com/uG9g5rG.jpeg" },
        { name: "Chandra, 21", img: "https://i.imgur.com/cE0Yq3e.jpeg" },
        { name: "Ronald, 20", img: "https://i.imgur.com/6Xw6gYm.jpeg" }
        // Ganti dengan URL gambar asli atau placeholder yang valid
    ];
    let currentIndex = 0;

  // Fungsi untuk memuat data profil ke kartu
    function loadProfile(profile) {
        swipeCard.querySelector('img').src = profile.img;
        swipeCard.querySelector('h3').textContent = profile.name;
    }

    // Muat profil pertama saat halaman dibuka
    loadProfile(profiles[currentIndex]);

    // Fungsi untuk menangani aksi swipe (efek visual)
    function handleSwipe(action) {
        // 1. Tambahkan kelas animasi swipe (kiri atau kanan)
        swipeCard.classList.add(action === 'like' ? 'swipe-right' : 'swipe-left');

        // 2. Tunggu animasi selesai (durasi 500ms sesuai CSS)
        setTimeout(() => {
        // 3. Reset kelas animasi agar kartu kembali ke posisi awal
        swipeCard.classList.remove('swipe-right', 'swipe-left');

        // 4. Muat profil berikutnya (looping)
        currentIndex = (currentIndex + 1) % profiles.length;
        loadProfile(profiles[currentIndex]);
        }, 500); 
    }

    // Pasang event listener ke tombol
    nopeBtn.addEventListener('click', () => handleSwipe('nope'));
    likeBtn.addEventListener('click', () => handleSwipe('like'));
}


/**
 * ==========================================================
 * 4. Halaman Messages (messages.html)
 * Mengurus logika buka/tutup modal chat (mobile)
 * dan ganti jendela chat (desktop).
 * ==========================================================
 */
function initMessages() {
    const chatPreviews = document.querySelectorAll('.message-preview');
    const chatModalOverlay = document.getElementById('chat-modal-overlay');
    const chatWindow = document.getElementById('chat-window');

    if (!chatPreviews.length) return;

    chatPreviews.forEach(preview => {
        preview.addEventListener('click', (e) => {
        e.preventDefault(); // Mencegah link '#' berpindah
        
        // Ambil data dummy dari preview yang diklik
        const name = preview.querySelector('h4').textContent;
        const avatar = preview.querySelector('.message-avatar').src;

        // Cek apakah kita di mode mobile atau desktop
        if (window.innerWidth < 768) {
            // --- LOGIKA MOBILE (Tampilkan Modal) ---
            if (chatModalOverlay) {
            // Isi data ke modal
            chatModalOverlay.querySelector('.chat-avatar').src = avatar;
            chatModalOverlay.querySelector('.chat-header-info h4').textContent = name;
            
            // Tampilkan modal dengan efek
            chatModalOverlay.style.display = 'block';
            setTimeout(() => {
                chatModalOverlay.classList.add('show');
            }, 10); // delay kecil untuk transisi
            }
        } else {
            // --- LOGIKA DESKTOP (Tampilkan di Jendela Samping) ---
            if (chatWindow) {
            // Hapus status aktif dari semua preview
            chatPreviews.forEach(p => p.classList.remove('active'));
            // Tambahkan status aktif ke yang diklik
            preview.classList.add('active');

            // Isi data ke jendela chat
            chatWindow.querySelector('.chat-avatar').src = avatar;
            chatWindow.querySelector('.chat-header-info h4').textContent = name;
            }
        }
        });
    });

  // Logika untuk menutup modal di mobile
    if (chatModalOverlay) {
        // Tutup jika klik di luar area modal (di area gelap)
        chatModalOverlay.addEventListener('click', (e) => {
        if (e.target === chatModalOverlay) {
            closeChatModal();
        }
        });
        
        // Tutup jika klik tombol back (expand_more)
        const closeBtn = document.getElementById('modal-close-btn');
        if(closeBtn) {
            closeBtn.addEventListener('click', closeChatModal);
        }
    }
}

/**
 * Helper function untuk menutup modal chat
 * (Dipanggil oleh initMessages)
 */
function closeChatModal() {
    const chatModalOverlay = document.getElementById('chat-modal-overlay');
    if (chatModalOverlay) {
        chatModalOverlay.classList.remove('show');
        // Tunggu animasi selesai baru di-hide
        setTimeout(() => {
        chatModalOverlay.style.display = 'none';
        }, 400); // 400ms = durasi transisi di CSS
    }
}