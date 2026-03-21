document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('startBtn');
    const backBtn = document.getElementById('backBtn');
    const coverPage = document.getElementById('coverPage');
    const mainContainer = document.getElementById('mainContainer');

    const pullBtn = document.getElementById('pullBtn');
    const pullBtnText = document.getElementById('pullBtnText');
    const envelope = document.querySelector('.envelope');
    const heartBuilder = document.getElementById('heartBuilder');
    const letterPreview = document.getElementById('letterPreview');
    const letterModal = document.getElementById('letterModal');
    const closeModal = document.getElementById('closeModal');
    const bgMusic = document.getElementById('bgMusic');

    let clickCount = 0;

    bgMusic.volume = 0.5;

    const resetHeartAndPull = () => {
        clickCount = 0;
        heartBuilder.classList.remove('stage-1', 'stage-2', 'stage-3', 'shake');
        pullBtnText.textContent = "Tarik Surat";
        envelope.classList.remove('open');
        pullBtn.innerHTML = '<i class="fas fa-heart"></i> Tarik Surat';
        
        backBtn.style.opacity = '1';
        backBtn.style.visibility = 'visible';
    };

    const createLoveRain = () => {
        for (let i = 0; i < 40; i++) {
            setTimeout(() => {
                const heart = document.createElement('i');
                heart.classList.add('fas', 'fa-heart', 'love-rain');
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animationDuration = Math.random() * 2 + 3 + 's';
                heart.style.fontSize = Math.random() * 1.5 + 1 + 'rem';
                document.body.appendChild(heart);

                setTimeout(() => {
                    heart.remove();
                }, 5000);
            }, i * 100); 
        }
    };

    startBtn.addEventListener('click', () => {
        bgMusic.play().catch(error => console.log("Autoplay diblokir"));
        
        coverPage.classList.add('hidden');
        setTimeout(() => {
            mainContainer.classList.remove('hidden');
        }, 500);
    });

    backBtn.addEventListener('click', () => {
        mainContainer.classList.add('hidden');
        
        setTimeout(() => {
            coverPage.classList.remove('hidden');
            resetHeartAndPull();
            letterModal.classList.remove('active');
        }, 500);
    });

    pullBtn.addEventListener('click', () => {
        if (!envelope.classList.contains('open')) {
            clickCount++;

            heartBuilder.classList.remove('shake');
            void heartBuilder.offsetWidth; 

            if (clickCount === 1) {
                heartBuilder.classList.add('stage-1', 'shake');
                pullBtnText.textContent = "Satu klik lagi...";
            } else if (clickCount === 2) {
                heartBuilder.classList.add('stage-2', 'shake');
                pullBtnText.textContent = "Hati mulai utuh...";
            } else if (clickCount === 3) {
                heartBuilder.classList.add('stage-3');
                createLoveRain();
                
                setTimeout(() => {
                    envelope.classList.add('open');
                    pullBtn.innerHTML = '<i class="fas fa-heart-broken"></i> Tutup Surat';
                    backBtn.style.opacity = '0';
                    backBtn.style.visibility = 'hidden';
                }, 1000); 
            }
        } else {
            envelope.classList.remove('open');
            resetHeartAndPull();
        }
    });

    letterPreview.addEventListener('click', () => {
        if (envelope.classList.contains('open')) {
            letterModal.classList.add('active');
        }
    });

    closeModal.addEventListener('click', () => {
        letterModal.classList.remove('active');
    });

    letterModal.addEventListener('click', (e) => {
        if (e.target === letterModal) {
            letterModal.classList.remove('active');
        }
    });

    if(typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": { "value": 40, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": ["#fde047", "#ffffff"] },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.6, "random": true },
                "size": { "value": 4, "random": true },
                "line_linked": { "enable": false },
                "move": { "enable": true, "speed": 1.5, "direction": "bottom", "random": true, "straight": false, "out_mode": "out" }
            },
            "interactivity": { "detect_on": "canvas", "events": { "onclick": { "enable": true, "mode": "push" } } },
            "retina_detect": true
        });
    }
});
