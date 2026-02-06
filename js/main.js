document.addEventListener('DOMContentLoaded', function () {
    // Flip Card Functionality
    const flipCard = document.getElementById('flipCard');
    const flipInner = document.getElementById('flipInner');
    const flipToSignup = document.getElementById('flipToSignup');
    const flipToLogin = document.getElementById('flipToLogin');

    if (flipToSignup) {
        flipToSignup.addEventListener('click', function (e) {
            e.preventDefault();
            flipInner.classList.add('flipped');
        });
    }

    if (flipToLogin) {
        flipToLogin.addEventListener('click', function (e) {
            e.preventDefault();
            flipInner.classList.remove('flipped');
        });
    }

    const detailButtons = document.querySelectorAll('.detail-btn');
    const modalTitle = document.querySelector('#productDetailModalLabel');
    const modalBody = document.querySelector('#productDetailModal .modal-body');

    detailButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Ambil data produk dari atribut data-product
            const productData = JSON.parse(this.getAttribute('data-product'));

            // Isi modal dengan data produk
            modalTitle.textContent = 'Detail ' + productData.title;
            modalBody.textContent = productData.description;
        });
    });

    // Scroll animation observer
    const observerOptions = {
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.slide-in-left, .slide-in-right, .slide-up, .zoom-in').forEach(el => {
        observer.observe(el);
    });
});
