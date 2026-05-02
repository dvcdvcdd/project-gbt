// ==================== DATA ====================

const hasilPertandingan = [
    {
        liga: "Premier League",
        home: { nama: "Liverpool", logo: "🔴" },
        away: { nama: "Real Madrid", logo: "⚪" },
        skor: "2 - 0",
        tanggal: "27 Nov 2024",
        stadion: "Anfield"
    },
    {
        liga: "Premier League",
        home: { nama: "Arsenal", logo: "🔴" },
        away: { nama: "Man United", logo: "🔴" },
        skor: "3 - 1",
        tanggal: "4 Des 2024",
        stadion: "Emirates Stadium"
    },
    {
        liga: "La Liga",
        home: { nama: "Barcelona", logo: "🔵" },
        away: { nama: "Real Madrid", logo: "⚪" },
        skor: "4 - 0",
        tanggal: "26 Okt 2024",
        stadion: "Estadi Olimpic"
    },
    {
        liga: "Premier League",
        home: { nama: "Man City", logo: "🔵" },
        away: { nama: "Tottenham", logo: "⚪" },
        skor: "0 - 4",
        tanggal: "23 Nov 2024",
        stadion: "Etihad Stadium"
    },
    {
        liga: "Liga Champions",
        home: { nama: "Barcelona", logo: "🔵" },
        away: { nama: "Bayern Munich", logo: "🔴" },
        skor: "4 - 1",
        tanggal: "23 Okt 2024",
        stadion: "Estadi Olimpic"
    },
    {
        liga: "Serie A",
        home: { nama: "Inter Milan", logo: "🔵" },
        away: { nama: "Juventus", logo: "⚪" },
        skor: "4 - 4",
        tanggal: "27 Okt 2024",
        stadion: "San Siro"
    }
];

const daftarHasil = [
    {
        liga: "Premier League",
        home: { nama: "Liverpool", logo: "🔴" },
        away: { nama: "Man City", logo: "🔵" },
        skor: "2 : 0", tanggal: "1 Des 2024", tanggalLabel: "1 Des"
    },
    {
        liga: "Premier League",
        home: { nama: "Arsenal", logo: "🔴" },
        away: { nama: "Man United", logo: "🔴" },
        skor: "3 : 1", tanggal: "4 Des 2024", tanggalLabel: "4 Des"
    },
    {
        liga: "La Liga",
        home: { nama: "Barcelona", logo: "🔵" },
        away: { nama: "Real Madrid", logo: "⚪" },
        skor: "4 : 0", tanggal: "26 Okt 2024", tanggalLabel: "26 Okt"
    },
    {
        liga: "Premier League",
        home: { nama: "Man City", logo: "🔵" },
        away: { nama: "Tottenham", logo: "⚪" },
        skor: "0 : 4", tanggal: "23 Nov 2024", tanggalLabel: "23 Nov"
    },
    {
        liga: "Liga Champions",
        home: { nama: "Barcelona", logo: "🔵" },
        away: { nama: "Bayern Munich", logo: "🔴" },
        skor: "4 : 1", tanggal: "23 Okt 2024", tanggalLabel: "23 Okt"
    },
    {
        liga: "Serie A",
        home: { nama: "Inter Milan", logo: "🔵" },
        away: { nama: "Juventus", logo: "⚪" },
        skor: "4 : 4", tanggal: "27 Okt 2024", tanggalLabel: "27 Okt"
    },
    {
        liga: "Premier League",
        home: { nama: "Chelsea", logo: "🔵" },
        away: { nama: "Aston Villa", logo: "🟤" },
        skor: "3 : 1", tanggal: "1 Des 2024", tanggalLabel: "1 Des"
    },
    {
        liga: "La Liga",
        home: { nama: "Atletico Madrid", logo: "🔴" },
        away: { nama: "Barcelona", logo: "🔵" },
        skor: "1 : 2", tanggal: "21 Des 2024", tanggalLabel: "21 Des"
    },
    {
        liga: "Liga Champions",
        home: { nama: "Liverpool", logo: "🔴" },
        away: { nama: "Real Madrid", logo: "⚪" },
        skor: "2 : 0", tanggal: "27 Nov 2024", tanggalLabel: "27 Nov"
    },
    {
        liga: "BRI Liga 1",
        home: { nama: "Persib Bandung", logo: "🔵" },
        away: { nama: "Persija Jakarta", logo: "🔴" },
        skor: "2 : 0", tanggal: "22 Nov 2024", tanggalLabel: "22 Nov"
    }
];

/*
   VIDEO HIGHLIGHT
*/
const videoHighlights = [
    {
        id: 1,
        judul: "Barcelona 4-0 Real Madrid | El Clasico La Liga 2024/25",
        liga: "La Liga",
        durasi: "12:02",
        tanggal: "26 Okt 2024",
        views: "42M",
        url: "https://youtu.be/OagNc-c07jA?si=BmggBD9C6NQSOJuQ",
        deskripsi: "Barcelona menghancurkan Real Madrid 4-0 di El Clasico. Lewandowski mencetak brace."
    },
    {
        id: 2,
        judul: "Inter Milan 4-4 Juventus | Derby d'Italia Serie A",
        liga: "Serie A",
        durasi: "14:33",
        tanggal: "27 Okt 2024",
        views: "8.5M",
        url: "https://youtu.be/HM4iZrm_5kY?si=Qel2SuUQP7nouGk0",
        deskripsi: "Derby d'Italia berakhir 4-4. Yildiz mencetak brace untuk Juventus."
    },
    {
        id: 3,
        judul: "Barcelona 4-1 Bayern Munich | Liga Champions 2024/25",
        liga: "Liga Champions",
        durasi: "11:47",
        tanggal: "23 Okt 2024",
        views: "18M",
        url: "https://youtu.be/jXrBfL76U2A?si=yTqx75lvX6maXn7b",
        deskripsi: "Barcelona membalas dendam dengan menghajar Bayern Munich 4-1."
    },
    {
        id: 4,
        judul: "Man City 0-4 Tottenham | Premier League 2024/25",
        liga: "Premier League",
        durasi: "10:15",
        tanggal: "23 Nov 2024",
        views: "12M",
        url: "https://youtu.be/_5E1XPzWvAY?si=frIE1N-uQNbEuzXr",
        deskripsi: "Tottenham menghancurkan Man City 4-0 di Etihad Stadium."
    },
    {
        id: 5,
        judul: "Liverpool 2-0 Real Madrid | Liga Champions 2024/25",
        liga: "Liga Champions",
        durasi: "13:20",
        tanggal: "27 Nov 2024",
        views: "15M",
        url: "https://youtu.be/LYZzxPGuZ5g?si=0AXOeCcTDWsT1Pow",
        deskripsi: "Liverpool mengalahkan Real Madrid 2-0 di Anfield."
    },
    {
        id: 6,
        judul: "Arsenal 3-1 Man United | Premier League 2024/25",
        liga: "Premier League",
        durasi: "11:55",
        tanggal: "4 Des 2024",
        views: "9.2M",
        url: "https://youtu.be/1pKtWxb9z7I?si=O4qEKD9VFC1vQeem",
        deskripsi: "Arsenal menang telak 3-1 atas Man United di Emirates Stadium."
    }
];

const beritaArtikel = [
    {
        judul: "Barcelona Hancurkan Real Madrid 4-0 di El Clasico",
        excerpt: "Lewandowski mencetak brace saat Barcelona menghancurkan Real Madrid 4-0. Lamine Yamal dan Raphinha turut menyumbang gol.",
        kategori: "La Liga",
        tanggal: "26 Okt 2024",
        penulis: "Ahmad Fadli",
        gambar: "img/berita1.png"
    },
    {
        judul: "Liverpool Puncaki Klasemen Premier League 2024/25",
        excerpt: "Di bawah asuhan Arne Slot, Liverpool tampil konsisten dan memimpin klasemen Premier League.",
        kategori: "Premier League",
        tanggal: "4 Des 2024",
        penulis: "Rina Sari",
        gambar: "img/berita2.png"
    },
    {
        judul: "Man City Alami Krisis: Kalah 0-4 dari Tottenham",
        excerpt: "Manchester City mengalami kekalahan memalukan 0-4 di kandang sendiri melawan Tottenham.",
        kategori: "Premier League",
        tanggal: "23 Nov 2024",
        penulis: "Budi Santoso",
        gambar: "img/berita3.png"
    },
    {
        judul: "Inter vs Juventus Berakhir Dramatis 4-4",
        excerpt: "Derby d'Italia berakhir spektakuler 4-4. Kenan Yildiz menjadi pahlawan Juve dengan brace-nya.",
        kategori: "Serie A",
        tanggal: "27 Okt 2024",
        penulis: "Dewi Anggraini",
        gambar: "img/berita4.png"
    },
    {
        judul: "Kylian Mbappe Resmi Debut Bersama Real Madrid",
        excerpt: "Setelah bertahun-tahun dirumorkan, Kylian Mbappe akhirnya resmi bergabung dengan Real Madrid secara gratis.",
        kategori: "Transfer",
        tanggal: "Jul 2024",
        penulis: "Riko Hermawan",
        gambar: "img/berita5.png"
    },
    {
        judul: "Persib Bandung Kalahkan Persija 2-0 di Liga 1",
        excerpt: "Persib menang 2-0 atas Persija di laga derby yang penuh tensi. Dua gol tercipta di babak kedua.",
        kategori: "BRI Liga 1",
        tanggal: "22 Nov 2024",
        penulis: "Faisal Akbar",
        gambar: "img/berita6.png"
    }
];

const dataTransfer = [
    {
        pemain: "Kylian Mbappe", posisi: "Penyerang", negara: "🇫🇷 Prancis", initial: "KM",
        klubAsal: { nama: "PSG", logo: "🔵" }, klubTujuan: { nama: "Real Madrid", logo: "⚪" },
        biaya: "Gratis", tipe: "Gratis", tanggal: "1 Jul 2024",
        detail: "Kontrak habis di PSG. Bonus tanda tangan dilaporkan €150M."
    },
    {
        pemain: "Joshua Zirkzee", posisi: "Penyerang", negara: "🇳🇱 Belanda", initial: "JZ",
        klubAsal: { nama: "Bologna", logo: "🔴" }, klubTujuan: { nama: "Man United", logo: "🔴" },
        biaya: "€42.5M", tipe: "Berbayar", tanggal: "14 Jul 2024",
        detail: "Klausul pelepasan diaktifkan oleh Manchester United."
    },
    {
        pemain: "Dani Olmo", posisi: "Gelandang Serang", negara: "🇪🇸 Spanyol", initial: "DO",
        klubAsal: { nama: "RB Leipzig", logo: "🔴" }, klubTujuan: { nama: "Barcelona", logo: "🔵" },
        biaya: "€55M", tipe: "Berbayar", tanggal: "9 Ags 2024",
        detail: "Pahlawan Euro 2024 resmi pindah ke Barcelona."
    },
    {
        pemain: "Pedro Neto", posisi: "Penyerang Sayap", negara: "🇵🇹 Portugal", initial: "PN",
        klubAsal: { nama: "Wolves", logo: "🟠" }, klubTujuan: { nama: "Chelsea", logo: "🔵" },
        biaya: "€54M", tipe: "Berbayar", tanggal: "11 Ags 2024",
        detail: "Chelsea mendatangkan Pedro Neto dari Wolverhampton."
    },
    {
        pemain: "Matthijs de Ligt", posisi: "Bek Tengah", negara: "🇳🇱 Belanda", initial: "ML",
        klubAsal: { nama: "Bayern Munich", logo: "🔴" }, klubTujuan: { nama: "Man United", logo: "🔴" },
        biaya: "€45M", tipe: "Berbayar", tanggal: "13 Ags 2024",
        detail: "De Ligt reunian dengan Erik ten Hag di Old Trafford."
    },
    {
        pemain: "Riccardo Calafiori", posisi: "Bek Kiri", negara: "🇮🇹 Italia", initial: "RC",
        klubAsal: { nama: "Bologna", logo: "🔴" }, klubTujuan: { nama: "Arsenal", logo: "🔴" },
        biaya: "€45M", tipe: "Berbayar", tanggal: "22 Jul 2024",
        detail: "Arsenal mendatangkan bek serba bisa dari Bologna."
    },
    {
        pemain: "Savinho", posisi: "Penyerang Sayap", negara: "🇧🇷 Brasil", initial: "SV",
        klubAsal: { nama: "Troyes (Girona)", logo: "🔵" }, klubTujuan: { nama: "Man City", logo: "🔵" },
        biaya: "€40M", tipe: "Berbayar", tanggal: "18 Jul 2024",
        detail: "Man City mendatangkan bintang muda Brasil setelah musim cemerlang di Girona."
    },
    {
        pemain: "Douglas Luiz", posisi: "Gelandang", negara: "🇧🇷 Brasil", initial: "DL",
        klubAsal: { nama: "Aston Villa", logo: "🟤" }, klubTujuan: { nama: "Juventus", logo: "⚪" },
        biaya: "€50M", tipe: "Berbayar", tanggal: "25 Jun 2024",
        detail: "Tukar tambah dengan McKennie dan Iling-Junior ke Aston Villa."
    },
    {
        pemain: "Randal Kolo Muani", posisi: "Penyerang", negara: "🇫🇷 Prancis", initial: "RK",
        klubAsal: { nama: "PSG", logo: "🔵" }, klubTujuan: { nama: "Juventus", logo: "⚪" },
        biaya: "Pinjaman", tipe: "Pinjaman", tanggal: "16 Jan 2025",
        detail: "Pinjaman 6 bulan dari PSG ke Juventus tanpa opsi beli."
    },
    {
        pemain: "Marcus Rashford", posisi: "Penyerang Sayap", negara: "🏴 Inggris", initial: "MR",
        klubAsal: { nama: "Man United", logo: "🔴" }, klubTujuan: { nama: "Aston Villa", logo: "🟤" },
        biaya: "Pinjaman", tipe: "Pinjaman", tanggal: "27 Jan 2025",
        detail: "Pinjaman hingga akhir musim 2024/25 dari Man United."
    },
    {
        pemain: "Khvicha Kvaratskhelia", posisi: "Penyerang Sayap", negara: "🇬🇪 Georgia", initial: "KK",
        klubAsal: { nama: "Napoli", logo: "🔵" }, klubTujuan: { nama: "PSG", logo: "🔵" },
        biaya: "€70M", tipe: "Berbayar", tanggal: "17 Jan 2025",
        detail: "PSG mendatangkan bintang Georgia dari Napoli di bursa Januari."
    },
    {
        pemain: "Renato Veiga", posisi: "Bek/Gelandang", negara: "🇵🇹 Portugal", initial: "RV",
        klubAsal: { nama: "Chelsea", logo: "🔵" }, klubTujuan: { nama: "Juventus", logo: "⚪" },
        biaya: "Pinjaman", tipe: "Pinjaman", tanggal: "22 Jan 2025",
        detail: "Pinjaman 6 bulan dari Chelsea ke Juventus dengan opsi beli."
    }
];


// ==================== HELPER: Ekstrak YouTube ID dari URL ====================
function getYouTubeId(url) {
    const patterns = [
        /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
        /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/v\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
    }
    return null;
}


// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initHamburger();
    initScrollTop();
    initScrollAnimations();

    if (document.getElementById('carouselTrack')) initCarousel();
    if (document.getElementById('newsGrid')) renderNews();

    if (document.getElementById('jadwalList')) {
        renderHasil();
        initHasilFilter();
    }
    if (document.getElementById('highlightGrid')) {
        renderHighlights();
        initVideoModal();
    }

    if (document.getElementById('transferGrid')) {
        renderTransfer();
        initTransferFilters();
    }
});


// ==================== HEADER ====================
function initHeader() {
    const header = document.getElementById('mainHeader');
    if (!header) return;
    window.addEventListener('scroll', function () {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
}


// ==================== HAMBURGER ====================
function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', function () {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}


// ==================== SCROLL TOP ====================
function initScrollTop() {
    const btn = document.getElementById('scrollTop');
    if (!btn) return;
    window.addEventListener('scroll', function () {
        btn.classList.toggle('visible', window.scrollY > 500);
    });
    btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}


// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    setTimeout(() => {
        document.querySelectorAll('.news-card, .highlight-card, .transfer-card, .jadwal-card').forEach(el => {
            observer.observe(el);
        });
    }, 200);
}


// ==================== CAROUSEL ====================
function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const dotsContainer = document.getElementById('carouselDots');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    if (!track) return;

    hasilPertandingan.forEach(match => {
        const card = document.createElement('div');
        card.classList.add('match-card');
        card.innerHTML = `
            <div class="match-league">
                <span class="league-name">${match.liga}</span>
                <span class="match-status done">✅ FT</span>
            </div>
            <div class="match-teams">
                <div class="team">
                    <div class="team-logo">${match.home.logo}</div>
                    <div class="team-name">${match.home.nama}</div>
                </div>
                <div class="match-score">
                    <div class="score">${match.skor}</div>
                    <div class="match-time">${match.tanggal}</div>
                </div>
                <div class="team">
                    <div class="team-logo">${match.away.logo}</div>
                    <div class="team-name">${match.away.nama}</div>
                </div>
            </div>
            <div class="match-info">
                <span><i class="fas fa-map-marker-alt"></i> ${match.stadion}</span>
            </div>`;
        track.appendChild(card);
    });

    let currentSlide = 0;
    let slidesPerView = getSlidesPerView();
    let totalSlides = Math.ceil(hasilPertandingan.length / slidesPerView);

    function getSlidesPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1200) return 2;
        return 3;
    }

    function createDots() {
        dotsContainer.innerHTML = '';
        totalSlides = Math.ceil(hasilPertandingan.length / slidesPerView);
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function goToSlide(index) {
        currentSlide = index;
        const card = track.querySelector('.match-card');
        if (!card) return;
        const cardWidth = card.offsetWidth + 20;
        track.style.transform = `translateX(-${currentSlide * slidesPerView * cardWidth}px)`;
        dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    prevBtn.addEventListener('click', () => goToSlide((currentSlide - 1 + totalSlides) % totalSlides));
    nextBtn.addEventListener('click', () => goToSlide((currentSlide + 1) % totalSlides));

    let autoSlide = setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
    track.addEventListener('mouseenter', () => clearInterval(autoSlide));
    track.addEventListener('mouseleave', () => {
        autoSlide = setInterval(() => goToSlide((currentSlide + 1) % totalSlides), 5000);
    });

    window.addEventListener('resize', () => {
        slidesPerView = getSlidesPerView();
        createDots();
        goToSlide(0);
    });

    createDots();
}


function renderNews() {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;

    beritaArtikel.forEach(berita => {
        const card = document.createElement('div');
        card.classList.add('news-card');
        card.innerHTML = `
            <div class="news-img">
                <img src="${berita.gambar}" alt="${berita.judul}" loading="lazy" onerror="this.style.display='none'">
                <span class="news-category">${berita.kategori}</span>
            </div>
            <div class="news-body">
                <div class="news-meta">
                    <span><i class="fas fa-calendar"></i> ${berita.tanggal}</span>
                    <span><i class="fas fa-user"></i> ${berita.penulis}</span>
                </div>
                <h3 class="news-title">${berita.judul}</h3>
                <p class="news-excerpt">${berita.excerpt}</p>
            </div>`;
        grid.appendChild(card);
    });
}

// ==================== HASIL PERTANDINGAN ====================
function renderHasil(data) {
    const list = document.getElementById('jadwalList');
    const noResults = document.getElementById('noResultsJadwal');
    if (!list) return;

    const items = data || daftarHasil;
    list.innerHTML = '';

    if (items.length === 0) {
        if (noResults) noResults.style.display = 'block';
        return;
    }
    if (noResults) noResults.style.display = 'none';

    items.forEach((j, index) => {
        const parts = j.tanggalLabel.split(' ');
        const card = document.createElement('div');
        card.classList.add('jadwal-card');
        card.innerHTML = `
            <div class="jadwal-date">
                <span class="day">${parts[0]}</span>
                <span class="month">${parts[1]}</span>
            </div>
            <div class="jadwal-detail">
                <div class="jadwal-team">
                    <div class="jadwal-team-logo">${j.home.logo}</div>
                    <span class="jadwal-team-name">${j.home.nama}</span>
                </div>
                <div class="jadwal-vs">
                    <div class="jadwal-score-display">${j.skor}</div>
                    <div class="jadwal-time-display">FT</div>
                </div>
                <div class="jadwal-team away">
                    <span class="jadwal-team-name">${j.away.nama}</span>
                    <div class="jadwal-team-logo">${j.away.logo}</div>
                </div>
            </div>
            <div class="jadwal-meta">
                <span class="jadwal-liga"><i class="fas fa-trophy"></i> ${j.liga}</span>
                <span class="jadwal-status done">✅ Selesai</span>
            </div>`;
        list.appendChild(card);
        setTimeout(() => card.classList.add('visible'), 50 + index * 80);
    });
}

function initHasilFilter() {
    const filterLiga = document.getElementById('filterLiga');
    const resetBtn = document.getElementById('resetFilters');
    if (!filterLiga) return;

    filterLiga.addEventListener('change', function () {
        const liga = this.value;
        renderHasil(liga === 'semua' ? null : daftarHasil.filter(j => j.liga === liga));
    });

    resetBtn.addEventListener('click', () => {
        filterLiga.value = 'semua';
        renderHasil();
    });
}


// ==================== HIGHLIGHTS ====================
function renderHighlights() {
    const grid = document.getElementById('highlightGrid');
    if (!grid) return;

    videoHighlights.forEach(video => {
        const ytId = getYouTubeId(video.url);
        const thumbUrl = ytId
            ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
            : '';

        const card = document.createElement('div');
        card.classList.add('highlight-card');
        card.setAttribute('data-video-id', video.id);
        card.innerHTML = `
            <div class="highlight-thumb">
                ${thumbUrl ? `<img src="${thumbUrl}" alt="${video.judul}" loading="lazy">` : ''}
                <div class="highlight-play"><i class="fas fa-play"></i></div>
                <span class="highlight-duration">${video.durasi}</span>
            </div>
            <div class="highlight-body">
                <h3 class="highlight-title">${video.judul}</h3>
                <p class="highlight-desc">${video.deskripsi}</p>
                <div class="highlight-meta">
                    <span><i class="fas fa-trophy"></i> ${video.liga}</span>
                    <span><i class="fas fa-eye"></i> ${video.views}</span>
                    <span><i class="fas fa-calendar"></i> ${video.tanggal}</span>
                </div>
            </div>`;
        grid.appendChild(card);
    });
}


// ==================== VIDEO MODAL ====================
function initVideoModal() {
    const modal = document.getElementById('videoModal');
    const closeBtn = document.getElementById('modalClose');
    const backdrop = document.getElementById('modalBackdrop');
    const wrapper = document.getElementById('videoWrapper');
    const titleEl = document.getElementById('videoModalTitle');
    const descEl = document.getElementById('videoModalDesc');
    const ytLink = document.getElementById('videoYoutubeLink');

    if (!modal || !wrapper) return;

    // Klik highlight card → buka modal
    document.querySelectorAll('.highlight-card').forEach(card => {
        card.addEventListener('click', function () {
            const videoId = parseInt(this.getAttribute('data-video-id'));
            const video = videoHighlights.find(v => v.id === videoId);
            if (!video) return;

            const ytId = getYouTubeId(video.url);

            if (ytId) {
                // Buat iframe baru setiap kali buka (bersih)
                wrapper.innerHTML = `
                    <iframe 
                        src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1" 
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowfullscreen
                        title="${video.judul}">
                    </iframe>`;
            } else {
                // Kalau bukan YouTube, tampilkan pesan
                wrapper.innerHTML = `
                    <div class="video-fallback">
                        <i class="fas fa-exclamation-triangle"></i>
                        <p>Video tidak dapat diputar</p>
                        <a href="${video.url}" target="_blank" rel="noopener" class="btn btn-primary">
                            <i class="fas fa-external-link-alt"></i> Buka Video
                        </a>
                    </div>`;
            }

            // Set info
            titleEl.textContent = video.judul;
            descEl.textContent = video.deskripsi;
            ytLink.href = video.url;

            // Buka modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Tutup modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        // Hapus iframe agar video berhenti
        wrapper.innerHTML = '';
    }

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
}


// ==================== TRANSFER ====================
function renderTransfer(data) {
    const grid = document.getElementById('transferGrid');
    const noResults = document.getElementById('noResultsTransfer');
    if (!grid) return;

    const items = data || dataTransfer;
    grid.innerHTML = '';

    if (items.length === 0) {
        if (noResults) noResults.style.display = 'block';
        return;
    }
    if (noResults) noResults.style.display = 'none';

    items.forEach((t, index) => {
        let badgeClass, badgeText;
        if (t.tipe === 'Gratis') {
            badgeClass = 'done';
            badgeText = '🆓 Transfer Gratis';
        } else if (t.tipe === 'Pinjaman') {
            badgeClass = 'rumor';
            badgeText = '🤝 Pinjaman';
        } else {
            badgeClass = 'hot';
            badgeText = '💰 ' + t.biaya;
        }

        const card = document.createElement('div');
        card.classList.add('transfer-card');
        card.innerHTML = `
            <span class="transfer-badge ${badgeClass}">${badgeText}</span>
            <div class="transfer-player">
                <div class="player-avatar">${t.initial}</div>
                <div class="player-info">
                    <h3>${t.pemain}</h3>
                    <div class="player-position">${t.posisi}</div>
                    <div class="player-nationality">${t.negara}</div>
                </div>
            </div>
            <div class="transfer-clubs">
                <div class="club">
                    <div class="club-logo">${t.klubAsal.logo}</div>
                    <div class="club-name">${t.klubAsal.nama}</div>
                    <div class="club-label">Dari</div>
                </div>
                <div class="transfer-arrow"><i class="fas fa-arrow-right"></i></div>
                <div class="club">
                    <div class="club-logo">${t.klubTujuan.logo}</div>
                    <div class="club-name">${t.klubTujuan.nama}</div>
                    <div class="club-label">Ke</div>
                </div>
            </div>
            <div class="transfer-footer">
                <span class="transfer-fee">${t.biaya}</span>
                <span class="transfer-date"><i class="fas fa-calendar"></i> ${t.tanggal}</span>
            </div>
            <div class="transfer-detail">
                <p>${t.detail}</p>
            </div>`;
        grid.appendChild(card);
        setTimeout(() => card.classList.add('visible'), 50 + index * 80);
    });
}

function initTransferFilters() {
    const searchInput = document.getElementById('searchTransfer');
    const filterButtons = document.querySelectorAll('.filter-btn');
    let currentFilter = 'semua';
    if (!searchInput) return;

    function apply() {
        const term = searchInput.value.toLowerCase().trim();
        const filtered = dataTransfer.filter(t => {
            const matchTipe = currentFilter === 'semua' || t.tipe === currentFilter;
            const matchSearch = !term ||
                t.pemain.toLowerCase().includes(term) ||
                t.klubAsal.nama.toLowerCase().includes(term) ||
                t.klubTujuan.nama.toLowerCase().includes(term) ||
                t.posisi.toLowerCase().includes(term);
            return matchTipe && matchSearch;
        });
        renderTransfer(filtered);
    }

    searchInput.addEventListener('input', apply);
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.getAttribute('data-filter');
            apply();
        });
    });
}