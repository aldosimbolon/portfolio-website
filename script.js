document.addEventListener('DOMContentLoaded', function() {

    // Fungsi untuk animasi elemen saat di-scroll
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // BARU: Logika untuk efek mengetik
    const typedTextSpan = document.getElementById('typed-text');
    if (typedTextSpan) {
        const words = JSON.parse(typedTextSpan.getAttribute('data-words'));
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typeSpeed = 100;
        const deleteSpeed = 50;
        const delayBetweenWords = 2000;

        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                // Proses menghapus
                typedTextSpan.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                // Proses mengetik
                typedTextSpan.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                // Selesai mengetik satu kata, tunggu lalu mulai hapus
                setTimeout(() => isDeleting = true, delayBetweenWords);
            } else if (isDeleting && charIndex === 0) {
                // Selesai menghapus, ganti ke kata berikutnya
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }

            const currentSpeed = isDeleting ? deleteSpeed : typeSpeed;
            setTimeout(type, currentSpeed);
        }

        type(); // Mulai animasi
    }
});