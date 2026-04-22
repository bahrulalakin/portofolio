// 1. Fitur Menu Mobile (Hamburger Menu)
const mobileMenu = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Menutup menu mobile saat salah satu tautan diklik
document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
    navLinks.classList.remove('active');
}));


// 2. Efek Animasi Mengetik (Typing Effect) Berulang
const greetingElement = document.querySelector('.greeting');
const textToType = 'Hallo Everyone';
let charIndex = 0;
let isDeleting = false;

// Kosongkan teks awal
greetingElement.textContent = ''; 

function typeWriter() {
    let typingSpeed = 100; // Kecepatan mengetik standar (milidetik)

    if (!isDeleting && charIndex < textToType.length) {
        // Mode Mengetik: Tambahkan huruf satu per satu
        greetingElement.textContent = textToType.substring(0, charIndex + 1);
        charIndex++;
    } else if (isDeleting && charIndex > 0) {
        // Mode Menghapus: Kurangi huruf satu per satu
        greetingElement.textContent = textToType.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Efek menghapus dibuat lebih cepat
    }

    // Mengatur kapan harus berganti mode (Mengetik <-> Menghapus)
    if (!isDeleting && charIndex === textToType.length) {
        // Selesai mengetik: Berhenti sebentar (2 detik) sebelum mulai menghapus
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        // Selesai menghapus: Berhenti sebentar (0.5 detik) sebelum mengetik lagi
        isDeleting = false;
        typingSpeed = 500; 
    }

    // Panggil kembali fungsi ini secara terus-menerus (looping)
    setTimeout(typeWriter, typingSpeed);
}

// Jalankan animasi mengetik saat halaman pertama kali dimuat
window.addEventListener('DOMContentLoaded', typeWriter);


// 3. Highlight Menu Navigasi Saat Di-scroll (Scroll Spy)
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Deteksi jika posisi scroll sudah mencapai bagian atas section
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active-link');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active-link');
        }
    });
});