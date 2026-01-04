// Data Destinasi Wisata
const destinationsData = [
    {
        id: 1,
        name: "Pantai Indah",
        category: "alam",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        description: "Pantai dengan pasir putih yang lembut dan air laut yang jernih. Tempat ideal untuk berenang, berselancar, dan menikmati matahari terbenam.",
        location: "Desa Pantai Indah, Kecamatan Pesisir",
        hours: "24 Jam",
        price: "Rp 15.000",
        facilities: ["Area Parkir", "Toilet", "Warung Makan", "Tempat Bilas", "Penyewaan Alat Selancar"],
        rating: 4.8
    },
    {
        id: 2,
        name: "Gunung Megah",
        category: "alam",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        description: "Gunung dengan pemandangan spektakuler dari puncaknya. Cocok untuk pendakian dan camping dengan fasilitas yang memadai.",
        location: "Desa Pegunungan, Kecamatan Alam",
        hours: "06:00 - 18:00",
        price: "Rp 20.000",
        facilities: ["Pos Pendakian", "Area Camping", "Warung", "Toilet", "Pemandu Wisata"],
        rating: 4.9
    },
    {
        id: 3,
        name: "Air Terjun Eksotis",
        category: "alam",
        image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        description: "Air terjun setinggi 50 meter dengan kolam alami di bawahnya. Airnya yang sejuk sangat menyegarkan setelah perjalanan.",
        location: "Desa Sejuk, Kecamatan Hutan",
        hours: "07:00 - 17:00",
        price: "Rp 10.000",
        facilities: ["Area Parkir", "Toilet", "Gazebo", "Warung", "Tempat Ganti Pakaian"],
        rating: 4.7
    },
    {
        id: 4,
        name: "Museum Sejarah Daerah",
        category: "budaya",
        image: "https://images.unsplash.com/photo-1534008897995-27a23e859048?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1474&q=80",
        description: "Museum yang menyimpan berbagai artefak dan peninggalan sejarah daerah dari masa ke masa.",
        location: "Jalan Sejarah No. 45, Pusat Kota",
        hours: "08:00 - 16:00",
        price: "Rp 5.000",
        facilities: ["Perpustakaan", "Toilet", "Area Parkir", "Gift Shop", "Pemandu Museum"],
        rating: 4.5
    },
    {
        id: 5,
        name: "Candi Kuno",
        category: "budaya",
        image: "https://images.unsplash.com/photo-1588666309990-d68f08e3d4c6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1450&q=80",
        description: "Candi peninggalan kerajaan kuno yang masih terawat dengan baik. Arsitekturnya sangat mengagumkan.",
        location: "Desa Candi, Kecamatan Tua",
        hours: "08:00 - 17:00",
        price: "Rp 10.000",
        facilities: ["Area Parkir", "Toilet", "Warung", "Pemandu Wisata", "Mushola"],
        rating: 4.6
    },
    {
        id: 6,
        name: "Taman Rekreasi Keluarga",
        category: "buatan",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        description: "Taman rekreasi dengan berbagai wahana seru untuk seluruh keluarga. Dilengkapi area bermain anak dan tempat makan.",
        location: "Jalan Rekreasi No. 12, Kota",
        hours: "09:00 - 21:00",
        price: "Rp 25.000",
        facilities: ["Wahana Permainan", "Food Court", "Toilet", "Area Parkir", "Tempat Menyusui"],
        rating: 4.4
    }
];

// Data Akomodasi
const accommodationData = [
    {
        id: 1,
        name: "Hotel Mewah",
        type: "Hotel",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        description: "Hotel bintang 4 dengan fasilitas lengkap dan pelayanan terbaik. Terletak di pusat kota dengan akses mudah ke destinasi wisata.",
        price: "Rp 500.000 - 1.200.000/malam",
        contact: "(021) 1234-5678"
    },
    {
        id: 2,
        name: "Homestay Asri",
        type: "Homestay",
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1450&q=80",
        description: "Homestay dengan suasana asri dan keluarga. Cocok untuk yang ingin merasakan kehidupan lokal.",
        price: "Rp 150.000 - 300.000/malam",
        contact: "0812-3456-7890"
    },
    {
        id: 3,
        name: "Penginapan Lokal",
        type: "Penginapan",
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80",
        description: "Penginapan sederhana dengan harga terjangkau. Dekat dengan pasar tradisional dan kuliner lokal.",
        price: "Rp 80.000 - 150.000/malam",
        contact: "0857-1234-5678"
    },
    {
        id: 4,
        name: "Resort Pantai",
        type: "Hotel",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        description: "Resort mewah di tepi pantai dengan pemandangan laut langsung. Dilengkapi spa dan restoran seafood.",
        price: "Rp 800.000 - 2.500.000/malam",
        contact: "(021) 8765-4321"
    }
];

// Data Kuliner
const culinaryData = [
    {
        id: 1,
        name: "Nasi Khas Daerah",
        type: "Makanan",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80",
        description: "Nasi dengan lauk khas daerah yang dibuat dengan rempah-rempah pilihan.",
        location: "Warung Makan Sederhana, Jalan Kuliner No. 5",
        hours: "10:00 - 22:00"
    },
    {
        id: 2,
        name: "Es Tradisional",
        type: "Minuman",
        image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        description: "Minuman es segar dengan racikan khusus dan bahan-bahan alami.",
        location: "Kedai Es Segar, Pasar Tradisional",
        hours: "08:00 - 18:00"
    },
    {
        id: 3,
        name: "Kue Tradisional",
        type: "Makanan",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1365&q=80",
        description: "Kue-kue tradisional yang dibuat dengan resep turun-temurun.",
        location: "Toko Kue Nenek, Jalan Tradisional No. 12",
        hours: "07:00 - 20:00"
    },
    {
        id: 4,
        name: "Sate Khas Daerah",
        type: "Makanan",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80",
        description: "Sate dengan bumbu khas daerah yang tidak ditemukan di tempat lain.",
        location: "Warung Sate Enak, Jalan Malam No. 8",
        hours: "17:00 - 23:00"
    },
    {
        id: 5,
        name: "Minuman Jahe Rempah",
        type: "Minuman",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
        description: "Minuman hangat dari jahe dan rempah-rempah lokal, sangat cocok untuk malam hari.",
        location: "Kedai Rempah, Pusat Kota",
        hours: "15:00 - 23:00"
    }
];

// Data Event
const eventsData = [
    {
        id: 1,
        name: "Festival Budaya Daerah",
        date: "15 Juli 2023",
        description: "Festival tahunan yang menampilkan berbagai kesenian dan budaya daerah.",
        location: "Alun-alun Kota",
        time: "09:00 - 22:00"
    },
    {
        id: 2,
        name: "Lomba Dayung Tradisional",
        date: "17 Agustus 2023",
        description: "Lomba dayung menggunakan perahu tradisional di sungai utama daerah.",
        location: "Sungai Indah",
        time: "08:00 - 15:00"
    },
    {
        id: 3,
        name: "Pameran Kerajinan Tangan",
        date: "22 September 2023",
        description: "Pameran dan penjualan produk kerajinan tangan khas daerah.",
        location: "Gedung Kesenian",
        time: "10:00 - 20:00"
    },
    {
        id: 4,
        name: "Festival Kuliner Nusantara",
        date: "10 Oktober 2023",
        description: "Festival yang menampilkan berbagai kuliner dari seluruh nusantara.",
        location: "Taman Kota",
        time: "12:00 - 23:00"
    }
];

// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const filterBtns = document.querySelectorAll('.filter-btn');
const destinationsContainer = document.querySelector('.destinations-container');
const accommodationContainer = document.querySelector('.accommodation-container');
const culinaryContainer = document.querySelector('.culinary-container');
const eventsContainer = document.querySelector('.events-container');
const modal = document.getElementById('destinationModal');
const closeModal = document.querySelector('.close-modal');
const modalBody = document.getElementById('modalBody');

// Banner Slider
const bannerSlides = document.querySelectorAll('.banner-slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentSlide = 0;
let slideInterval;

// Inisialisasi Peta
let map;

// Fungsi untuk mengubah section aktif
function changeActiveSection(sectionId) {
    // Hapus kelas aktif dari semua section dan nav link
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Tambah kelas aktif ke section dan nav link yang sesuai
    const activeSection = document.getElementById(sectionId);
    const activeNavLink = document.querySelector(`[href="#${sectionId}"]`);
    
    if (activeSection && activeNavLink) {
        activeSection.classList.add('active');
        activeNavLink.classList.add('active');
    }
    
    // Jika section peta aktif, inisialisasi peta
    if (sectionId === 'map' && !map) {
        initializeMap();
    }
}

// Fungsi untuk menginisialisasi peta
function initializeMap() {
    map = L.map('map-view').setView([-6.2, 106.8], 10);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Tambahkan marker untuk beberapa destinasi
    const markers = [
        {
            name: "Pantai Indah",
            position: [-6.12, 106.75],
            description: "Pantai dengan pasir putih yang indah"
        },
        {
            name: "Gunung Megah",
            position: [-6.25, 106.85],
            description: "Gunung dengan pemandangan spektakuler"
        },
        {
            name: "Air Terjun Eksotis",
            position: [-6.18, 106.9],
            description: "Air terjun yang menyegarkan"
        },
        {
            name: "Museum Sejarah Daerah",
            position: [-6.2, 106.82],
            description: "Museum dengan koleksi sejarah daerah"
        }
    ];
    
    markers.forEach(marker => {
        L.marker(marker.position)
            .addTo(map)
            .bindPopup(`<b>${marker.name}</b><br>${marker.description}`);
    });
}

// Fungsi untuk menampilkan destinasi
function displayDestinations(filter = 'all') {
    destinationsContainer.innerHTML = '';
    
    const filteredDestinations = filter === 'all' 
        ? destinationsData 
        : destinationsData.filter(dest => dest.category === filter);
    
    filteredDestinations.forEach(destination => {
        const destinationCard = document.createElement('div');
        destinationCard.className = 'destination-card';
        destinationCard.setAttribute('data-category', destination.category);
        
        destinationCard.innerHTML = `
            <div class="destination-img">
                <img src="${destination.image}" alt="${destination.name}">
            </div>
            <div class="destination-info">
                <span class="destination-category ${destination.category}">${getCategoryName(destination.category)}</span>
                <h3>${destination.name}</h3>
                <p>${destination.description.substring(0, 100)}...</p>
                <div class="destination-meta">
                    <span><i class="fas fa-map-marker-alt"></i> ${destination.location}</span>
                    <span><i class="fas fa-star"></i> ${destination.rating}</span>
                </div>
                <button class="detail-btn" data-id="${destination.id}">Lihat Detail</button>
            </div>
        `;
        
        destinationsContainer.appendChild(destinationCard);
    });
    
    // Tambah event listener untuk tombol detail
    const detailBtns = document.querySelectorAll('.detail-btn');
    detailBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            showDestinationModal(id);
        });
    });
}

// Fungsi untuk mendapatkan nama kategori
function getCategoryName(category) {
    switch(category) {
        case 'alam': return 'Wisata Alam';
        case 'budaya': return 'Wisata Budaya';
        case 'buatan': return 'Wisata Buatan';
        default: return 'Wisata';
    }
}

// Fungsi untuk menampilkan modal destinasi
function showDestinationModal(id) {
    const destination = destinationsData.find(dest => dest.id === id);
    
    if (!destination) return;
    
    modalBody.innerHTML = `
        <img src="${destination.image}" alt="${destination.name}" class="modal-destination-img">
        <div class="modal-destination-info">
            <span class="destination-category ${destination.category}">${getCategoryName(destination.category)}</span>
            <h2>${destination.name}</h2>
            <p class="modal-destination-description">${destination.description}</p>
            
            <div class="modal-destination-details">
                <div class="modal-detail-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <div>
                        <h4>Lokasi</h4>
                        <p>${destination.location}</p>
                    </div>
                </div>
                <div class="modal-detail-item">
                    <i class="fas fa-clock"></i>
                    <div>
                        <h4>Jam Operasional</h4>
                        <p>${destination.hours}</p>
                    </div>
                </div>
                <div class="modal-detail-item">
                    <i class="fas fa-ticket-alt"></i>
                    <div>
                        <h4>Harga Tiket</h4>
                        <p>${destination.price}</p>
                    </div>
                </div>
                <div class="modal-detail-item">
                    <i class="fas fa-star"></i>
                    <div>
                        <h4>Rating</h4>
                        <p>${destination.rating}/5.0</p>
                    </div>
                </div>
            </div>
            
            <div class="modal-destination-facilities">
                <h3>Fasilitas</h3>
                <ul class="modal-facilities-list">
                    ${destination.facilities.map(facility => `<li>${facility}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Fungsi untuk menampilkan akomodasi
function displayAccommodations() {
    accommodationContainer.innerHTML = '';
    
    accommodationData.forEach(accommodation => {
        const accommodationCard = document.createElement('div');
        accommodationCard.className = 'accommodation-card';
        
        accommodationCard.innerHTML = `
            <div class="accommodation-img">
                <img src="${accommodation.image}" alt="${accommodation.name}">
            </div>
            <div class="accommodation-info">
                <span class="accommodation-type">${accommodation.type}</span>
                <h3>${accommodation.name}</h3>
                <p>${accommodation.description}</p>
                <div class="accommodation-contact">
                    <div class="accommodation-price">${accommodation.price}</div>
                    <button class="contact-btn" data-contact="${accommodation.contact}">Hubungi</button>
                </div>
            </div>
        `;
        
        accommodationContainer.appendChild(accommodationCard);
    });
    
    // Tambah event listener untuk tombol hubungi
    const contactBtns = document.querySelectorAll('.contact-btn');
    contactBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const contact = btn.getAttribute('data-contact');
            alert(`Kontak: ${contact}`);
        });
    });
}

// Fungsi untuk menampilkan kuliner
function displayCulinary() {
    culinaryContainer.innerHTML = '';
    
    culinaryData.forEach(culinary => {
        const culinaryCard = document.createElement('div');
        culinaryCard.className = 'culinary-card';
        
        culinaryCard.innerHTML = `
            <div class="culinary-img">
                <img src="${culinary.image}" alt="${culinary.name}">
            </div>
            <div class="culinary-info">
                <span class="culinary-type">${culinary.type}</span>
                <h3>${culinary.name}</h3>
                <p>${culinary.description}</p>
                <div class="culinary-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${culinary.location}</span>
                </div>
            </div>
        `;
        
        culinaryContainer.appendChild(culinaryCard);
    });
}

// Fungsi untuk menampilkan event
function displayEvents() {
    eventsContainer.innerHTML = '';
    
    eventsData.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';
        
        const dateParts = event.date.split(' ');
        
        eventCard.innerHTML = `
            <div class="event-date">
                <span class="day">${dateParts[0]}</span>
                <span class="month">${dateParts[1]} ${dateParts[2]}</span>
            </div>
            <div class="event-info">
                <h3>${event.name}</h3>
                <p>${event.description}</p>
                <div class="event-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${event.location} | ${event.time}</span>
                </div>
                <button class="register-btn" data-event="${event.name}">Daftar Sekarang</button>
            </div>
        `;
        
        eventsContainer.appendChild(eventCard);
    });
    
    // Tambah event listener untuk tombol daftar
    const registerBtns = document.querySelectorAll('.register-btn');
    registerBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const eventName = btn.getAttribute('data-event');
            alert(`Terima kasih telah mendaftar untuk event: ${eventName}\nInfo lebih lanjut akan dikirim via email.`);
        });
    });
}

// Fungsi untuk banner slider
function showSlide(n) {
    // Sembunyikan semua slide
    bannerSlides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Hapus aktif dari semua dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Pastikan index slide valid
    if (n >= bannerSlides.length) {
        currentSlide = 0;
    } else if (n < 0) {
        currentSlide = bannerSlides.length - 1;
    } else {
        currentSlide = n;
    }
    
    // Tampilkan slide aktif
    bannerSlides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function startSlider() {
    slideInterval = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(slideInterval);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Tampilkan data awal
    displayDestinations();
    displayAccommodations();
    displayCulinary();
    displayEvents();
    
    // Mulai slider banner
    startSlider();
    
    // Event listener untuk navigasi
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('href').substring(1);
            changeActiveSection(sectionId);
            
            // Tutup menu hamburger jika terbuka
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
    
    // Event listener untuk hamburger menu
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Event listener untuk filter destinasi
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Hapus kelas aktif dari semua tombol filter
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Tambah kelas aktif ke tombol yang diklik
            btn.classList.add('active');
            
            // Filter destinasi
            const filter = btn.getAttribute('data-filter');
            displayDestinations(filter);
        });
    });
    
    // Event listener untuk banner slider
    prevBtn.addEventListener('click', () => {
        prevSlide();
        stopSlider();
        startSlider();
    });
    
    nextBtn.addEventListener('click', () => {
        nextSlide();
        stopSlider();
        startSlider();
    });
    
    // Event listener untuk dots slider
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            stopSlider();
            startSlider();
        });
    });
    
    // Event listener untuk modal
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Hover untuk banner slider (hentikan saat hover)
    const banner = document.querySelector('.home-banner');
    banner.addEventListener('mouseenter', stopSlider);
    banner.addEventListener('mouseleave', startSlider);
});