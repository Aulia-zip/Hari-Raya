// 1. Generate Partikel 🌙💫 secara otomatis
function createParticles() {
    const container = document.getElementById('particles');
    const emojis = ['🌙', '💫', '✨'];
    
    setInterval(() => {
        const p = document.createElement('div');
        p.className = 'particle';
        p.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 3 + 2) + 's';
        container.appendChild(p);
        
        // Hapus partikel setelah animasi selesai agar tidak membebani memori
        setTimeout(() => p.remove(), 5000);
    }, 300);
}

// 2. Navigasi Halaman
function showKetupatPage() {
    document.getElementById('page-1').classList.remove('active');
    document.getElementById('page-2').classList.add('active');
}

// 3. Interaksi Ketupat
function openKetupat() {
    const wrapper = document.getElementById('ketupat-trigger');
    const popup = document.getElementById('letter-popup');
    
    // Animasi 'Pecah' atau Terbuka
    wrapper.style.transform = 'scale(0.5)';
    wrapper.style.opacity = '0';
    wrapper.style.transition = '0.5s';
    
    setTimeout(() => {
        wrapper.style.display = 'none';
        popup.classList.remove('hidden');
        
        // Tambahkan efek ledakan partikel saat terbuka
        for(let i=0; i<20; i++) {
            spawnGoldDust();
        }
    }, 500);
}

function spawnGoldDust() {
    const dot = document.createElement('div');
    dot.style.position = 'fixed';
    dot.style.left = '50%';
    dot.style.top = '40%';
    dot.style.width = '5px';
    dot.style.height = '5px';
    dot.style.background = '#f1c40f';
    dot.style.borderRadius = '50%';
    document.body.appendChild(dot);
    
    const angle = Math.random() * Math.PI * 2;
    const dist = 100 + Math.random() * 100;
    
    dot.animate([
        { transform: 'translate(0,0)', opacity: 1 },
        { transform: `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist}px)`, opacity: 0 }
    ], { duration: 1000, easing: 'ease-out' }).onfinish = () => dot.remove();
}

// Inisialisasi
createParticles();