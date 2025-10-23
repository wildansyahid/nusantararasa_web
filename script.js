// ==============================
// DATA MENU (Menggunakan Ekstensi .jpeg dan .jpg yang Umum)
// =======================================================
const DISH_DATA = {
    // MENU LAMA (DIPERTAHANKAN)
    'Nasi Lengkap Ayam Geprek': {
        description: 'Nasi, Ayam Geprek Sambal Bawang, Tahu, Tempe, Lalapan.',
        price: 37400,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM3_Ufct456Z73DKtQzLXY2YZWjH44SriNvw&s',
        category: 'Nasi'
    },
    'Nasi Lengkap Rendang Daging': {
        description: 'Nasi, Rendang Daging Sapi, Sayur Singkong, Sambal Hijau.',
        price: 52800,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxreD5hEmebFsBcq_SFdxa2QM6GlRcGzpabA&s',
        category: 'Nasi'
    },
    'Nasi Lengkap Sate Ayam Madura': {
        description: 'Nasi, 5 Tusuk Sate Ayam, Bumbu Kacang Kental, Acar.',
        price: 29700,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHtNaCVQ5DrB3D6yp6XZby18LjdIG87E1kog&s',
        category: 'Nasi'
    },
    'Soto Ayam Lamongan': {
        description: 'Soto ayam khas Lamongan dengan kuah kuning koya, telur, dan irisan jeruk nipis.',
        price: 25000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSefZ1du9I_zrO7awKZaZHDuv4pFGM-3GeSwQ&s',
        category: 'Kuah'
    },
    'Gado-Gado Siram Spesial': {
        description: 'Sayuran segar, lontong, tahu, tempe, disiram bumbu kacang pekat.',
        price: 28500,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu4_ZYYAiIFHF5myhIrx-3uC7eHn_oOi2XsQ&s',
        category: 'Jajanan'
    },
    'Nasi Goreng Kampung': {
        description: 'Nasi digoreng dengan bumbu tradisional, telur, suwiran ayam, dan kerupuk.',
        price: 27000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk0G_nOcFzZGMQ05PSpp5fi-ENkEJhWHiQQw&s',
        category: 'Nasi'
    },
    'Rawon Komplit Jawa Timur': {
        description: 'Sup daging kuah hitam khas Jawa Timur dengan tauge pendek dan sambal.',
        price: 45000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhEX-MGqDBYmD8BeO78ZBwhmEUcOEL22Rilg&s',
        category: 'Kuah'
    },
    'Lumpia Semarang': {
        description: 'Jajanan khas Semarang berisi rebung dan udang, disajikan dengan saus kental.',
        price: 18000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSSzHiLxHGI1ZPSd5sBxnSMCGMe-7Mnvsa4g&s',
        category: 'Jajanan'
    },
    'Sayur Asem Jakarta': {
        description: 'Sayuran rebus dengan kuah asam manis pedas khas Betawi.',
        price: 15000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlNDmf_3wkWZIaPdSSxlw5mE0IedALTo3Khg&s',
        category: 'Kuah'
    },
    'Pepes Ikan Mas': {
        description: 'Ikan mas dibumbui rempah, dibungkus daun pisang, dan dikukus.',
        price: 35000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVzkn1fAaivNsesXLqMM3AL2M08T3A6whIHA&s',
        category: 'Lauk'
    },
    'Serabi Solo': {
        description: 'Kue tradisional dari tepung beras dan santan, disajikan dengan topping manis.',
        price: 10000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2OTcBQpV4XIFHkBev75yH5T7RfK2NhrCMfg&s',
        category: 'Jajanan'
    },
    'Pempek Palembang Komplit': {
        description: 'Adonan ikan dan sagu, digoreng, disajikan dengan kuah cuka hitam pedas.',
        price: 32000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS7RAw05C_7DMg3ONbfw6lDZ17a4owl1aZKw&s',
        category: 'Jajanan'
    },
    'Es Teh Manis': {
        description: 'Teh hitam klasik disajikan dingin dengan pemanis.',
        price: 5000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR--e3U9YZ2Bq5AGtHNQFYM4VHkRPEZAYtZWw&s',
        category: 'Minuman'
    },
    'Es Jeruk Peras': {
        description: 'Perasan jeruk segar disajikan dingin.',
        price: 12000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFKkD_1lwiQwrs2tTny-W8BXHlmAxzbblk7g&s',
        category: 'Minuman'
    },
    'Thai Tea Ori': {
        description: 'Minuman teh susu manis khas Thailand.',
        price: 18000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAyVx30NHCaYAPwd0kc-kLxVylJFbIXfpvzg&s',
        category: 'Minuman'
    },
    'Es Kuwut Bali': {
        description: 'Minuman segar dari kelapa muda, melon, biji selasih, dan jeruk nipis.',
        price: 22000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0szN3osouvVYmAId1JPXf5W-ucY-TukgFBg&s',
        category: 'Minuman'
    },
    
    // MENU BARU TAMBAHAN
    'Nasi Goreng': {
        description: 'Nasi digoreng dengan bumbu khas dan tambahan ayam, udang, atau telur.',
        price: 28000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Nasi+Goreng',
        category: 'Nasi'
    },
    'Nasi Uduk': {
        description: 'Nasi gurih dimasak dengan santan, disajikan dengan lauk telur, ayam goreng, tempe orek.',
        price: 24000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Nasi+Uduk',
        category: 'Nasi'
    },
    'Nasi Liwet Solo': {
        description: 'Nasi gurih dengan suwiran ayam, telur pindang, dan sambal goreng.',
        price: 32000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Nasi+Liwet+Solo',
        category: 'Nasi'
    },
    'Nasi Padang Komplit': {
        description: 'Nasi putih dengan lauk utama Rendang, Ayam Pop, dan Sambal Ijo.',
        price: 48000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Nasi+Padang',
        category: 'Nasi'
    },
    'Nasi Kuning': {
        description: 'Nasi gurih berwarna kuning dari kunyit, lengkap dengan perkedel, telur, dan ayam.',
        price: 26000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Nasi+Kuning',
        category: 'Nasi'
    },
    'Soto Betawi': {
        description: 'Kuah santan gurih dengan daging sapi dan emping.',
        price: 35000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Soto+Betawi',
        category: 'Kuah'
    },
    'Coto Makassar': {
        description: 'Kuah kental kacang tanah, daging sapi atau jeroan.',
        price: 38000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Coto+Makassar',
        category: 'Kuah'
    },
    'Sayur Lodeh': {
        description: 'Sayur campur dalam kuah santan gurih, cocok sebagai pelengkap.',
        price: 19000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Sayur+Lodeh',
        category: 'Kuah'
    },
    'Rendang Daging Sapi': {
        description: 'Daging sapi dimasak lama dengan santan dan rempah khas Padang.',
        price: 45000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Rendang+Daging',
        category: 'Lauk'
    },
    'Ayam Betutu Bali': {
        description: 'Ayam berbumbu khas Bali yang pedas, dibungkus daun pisang dan dikukus.',
        price: 42000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Ayam+Betutu',
        category: 'Lauk'
    },
    'Ikan Bakar Jimbaran': {
        description: 'Ikan segar dibakar dengan bumbu kecap atau sambal matah.',
        price: 55000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Ikan+Bakar+Jimbaran',
        category: 'Lauk'
    },
    'Gudeg Jogja': {
        description: 'Nangka muda dimasak manis dengan santan, telur pindang, dan krecek.',
        price: 30000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Gudeg+Jogja',
        category: 'Lauk'
    },
    'Pisang Goreng Crispy': {
        description: 'Pisang dilapisi tepung lalu digoreng garing dengan taburan gula halus.',
        price: 15000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Pisang+Goreng',
        category: 'Jajanan'
    },
    'Tempe Mendoan': {
        description: 'Tempe tipis berbalut tepung lembek, khas Banyumas, disajikan dengan sambal kecap.',
        price: 12000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Tempe+Mendoan',
        category: 'Jajanan'
    },
    'Aneka Cireng (Cimol/Cilor)': {
        description: 'Jajanan aci goreng khas Sunda dengan bumbu pedas/gurih.',
        price: 16000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Cireng+Aci',
        category: 'Jajanan'
    },
    'Klepon': {
        description: 'Bola ketan isi gula merah, disajikan dengan parutan kelapa.',
        price: 10000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Klepon',
        category: 'Jajanan'
    },
    'Lemper Ayam': {
        description: 'Ketan isi suwiran ayam gurih dibungkus daun pisang.',
        price: 12000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Lemper+Ayam',
        category: 'Jajanan'
    },
    'Onde-onde': {
        description: 'Bola wijen isi kacang hijau manis, digoreng garing.',
        price: 14000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Onde-onde',
        category: 'Jajanan'
    },
    'Dadar Gulung': {
        description: 'Kulit dadar hijau pandan yang lembut, berisi kelapa parut dan gula merah.',
        price: 11000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Dadar+Gulung',
        category: 'Jajanan'
    },
    'Nagasari Pisang': {
        description: 'Kue pisang dalam adonan tepung beras, dibungkus daun pisang dan dikukus.',
        price: 13000,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2OTcBQpV4XIFHkBev75yH5T7RfK2NhrCMfg&s',
        category: 'Jajanan'
    },
    'Kue Lapis Legit': {
        description: 'Kue berlapis dengan aroma rempah, kaya rasa dan tekstur.',
        price: 25000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Lapis+Legit',
        category: 'Jajanan'
    },
    'Getuk Lindri': {
        description: 'Olahan singkong warna-warni, disajikan dengan kelapa parut.',
        price: 10000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Getuk+Lindri',
        category: 'Jajanan'
    },
    'Wajik Ketan': {
        description: 'Ketan manis dengan gula merah, memiliki tekstur lengket legit.',
        price: 18000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Wajik+Ketan',
        category: 'Jajanan'
    },
    'Bika Ambon': {
        description: 'Kue berserat khas Medan dengan rasa manis dan aroma pandan/jeruk.',
        price: 22000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Bika+Ambon',
        category: 'Jajanan'
    },
    'Wedang Jahe': {
        description: 'Minuman hangat dari jahe dan gula merah, cocok untuk menghangatkan badan.',
        price: 13000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Wedang+Jahe',
        category: 'Minuman'
    },
    'Bandrek': {
        description: 'Jahe, gula merah, dan rempah-rempah khas Sunda, disajikan hangat.',
        price: 15000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Bandrek',
        category: 'Minuman'
    },
    'Bajigur': {
        description: 'Minuman santan, gula aren, dan jahe khas Jawa Barat, disajikan hangat.',
        price: 14000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Bajigur',
        category: 'Minuman'
    },
    'Kopi Gayo Arabika': {
        description: 'Kopi arabika khas dataran tinggi Gayo, Aceh.',
        price: 20000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Kopi+Gayo',
        category: 'Minuman'
    },
    'Teh Talua Padang': {
        description: 'Teh dengan campuran kuning telur dan pemanis, unik dan berenergi.',
        price: 18000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Teh+Talua',
        category: 'Minuman'
    },
    'Es Cendol Dawet': {
        description: 'Tepung beras hijau dengan santan, es serut, dan siraman gula merah.',
        price: 17000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Es+Cendol',
        category: 'Minuman'
    },
    'Es Teler Spesial': {
        description: 'Campuran alpukat, nangka, kelapa muda, dan susu kental manis.',
        price: 25000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Es+Teler',
        category: 'Minuman'
    },
    'Es Campur Buah': {
        description: 'Aneka buah-buahan, cincau, agar-agar, sirup, dan susu.',
        price: 22000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Es+Campur',
        category: 'Minuman'
    },
    'Es Doger Bandung': {
        description: 'Es serut dengan santan pink, tape, ketan hitam, dan susu kental manis.',
        price: 19000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Es+Doger',
        category: 'Minuman'
    },
    'Es Pisang Ijo Makassar': {
        description: 'Pisang dilapisi adonan hijau dengan bubur sumsum dan sirup merah.',
        price: 23000,
        image: 'https://placehold.co/400x300/A5D6A7/004D40?text=Es+Pisang+Ijo',
        category: 'Minuman'
    }
};

// ==============================
// UTILITIES & STATE
// ==============================
const formatRupiah = (num) => {
    try {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);
    } catch (e) {
        return 'Rp ' + (num || 0);
    }
};

let cart = [];
let currentDishForModal = null;
const $ = (id) => document.getElementById(id) || null;

function closeModal(modalId) {
    const el = $(modalId);
    if (!el) return;
    
    el.classList.remove('is-open');

    setTimeout(() => {
        el.style.display = 'none';
        if (modalId === 'quantityModal') {
            const qi = $('quantityInput');
            if (qi) qi.value = 1;
            currentDishForModal = null;
        }
    }, 300); 
}

function openModal(modalId) {
    const el = $(modalId);
    if (!el) return;
    el.style.display = 'flex';
    setTimeout(() => {
        el.classList.add('is-open');
    }, 10);
    
    if (modalId === 'cartModal') renderCart();
}

function navigateTo(pageId) {
    const pages = document.querySelectorAll('.page-container');
    const target = $(pageId);
    
    pages.forEach(c => {
        c.style.opacity = '0';
        c.style.transform = 'translateY(10px)';
    });

    setTimeout(() => {
        pages.forEach(c => c.classList.add('hidden'));

        if (target) {
            target.classList.remove('hidden');
            setTimeout(() => {
                target.style.opacity = '1';
                target.style.transform = 'translateY(0)';
            }, 10);

            window.scrollTo(0, 0);
            
            const floating = $('floating-order-box');
            if (pageId === 'all-menu-page') {
                const categoryFilter = $('categoryFilter');
                if (categoryFilter) {
                    // Menonaktifkan animasi filter saat navigasi
                    document.querySelector('.animate-title').style.opacity = 1;
                    document.querySelector('.animate-description').style.opacity = 0;
                    document.querySelector('.animate-filter').style.opacity = 0;
                    // Hanya panggil renderAllMenu jika belum dipanggil oleh searchBestMenu
                    if (!categoryFilter.value || categoryFilter.value === 'Semua') {
                        categoryFilter.value = 'Semua';
                        renderAllMenu('Semua');
                    } else {
                        // Jika sudah ada filter dari searchBestMenu, biarkan nilainya
                        renderAllMenu(categoryFilter.value);
                    }
                }
                if (floating) floating.classList.add('hidden');
            } else {
                if (floating) floating.classList.remove('hidden');
            }
        }
    }, 500); 
}

// FUNGSI BARU: Mengarahkan dari Floating Box ke Halaman Menu dengan Filter
function searchBestMenu() {
    const selectedCategory = $('homeCategoryFilter').value;
    const allMenuPage = $('all-menu-page');
    
    if (allMenuPage) {
        // 1. Set filter pada halaman tujuan (categoryFilter adalah dropdown di all-menu-page)
        const categoryFilter = $('categoryFilter');
        if (categoryFilter) {
            categoryFilter.value = selectedCategory;
        }

        // 2. Navigasi ke halaman menu
        navigateTo('all-menu-page');
        
        // 3. Render menu dengan filter yang dipilih
        // NOTE: renderAllMenu akan dipanggil di dalam navigateTo setelah setting categoryFilter.value
    }
}


window.onclick = function(event) {
    document.querySelectorAll('.modal').forEach(modal => {
        if (event.target === modal) closeModal(modal.id);
    });
};

function renderFavorites() {
    const favorites = [
        'Nasi Lengkap Ayam Geprek',
        'Nasi Lengkap Rendang Daging',
        'Nasi Lengkap Sate Ayam Madura'
    ];
    favorites.forEach(name => {
        const dish = DISH_DATA[name];
        if (!dish) return;
        const normalized = name.toLowerCase().replace(/\s+/g, '-');
        
        const desc = $(`desc-${normalized}`);
        const price = $(`price-${normalized}`);
        
        if (desc) desc.textContent = dish.description;
        if (price) price.textContent = formatRupiah(dish.price);
    });
}

// Map Judul Group ke Ikon Font Awesome
const ICON_MAP = {
    'Hidangan Utama': '<i class="fas fa-utensils text-primary mr-3 shake-icon"></i>', 
    'Kuah': '<i class="fas fa-soup text-primary mr-3 shake-icon"></i>', 
    'Jajanan': '<i class="fas fa-cookie-bite text-primary mr-3 shake-icon"></i>', 
    'Minuman': '<i class="fas fa-cocktail text-primary mr-3 shake-icon"></i>', 
};

// ==============================
// LOGIKA UNTUK FILTER KATEGORI 
// ==============================
function mapFilterToCategory(filterValue) {
    if (!filterValue || filterValue === 'Semua') return 'Semua';
    if (filterValue === 'NasiLauk') return ['Nasi', 'Lauk']; 
    return [filterValue]; 
}

function renderAllMenu(filterCategory) {
    const mainContainer = $('menuSectionsContainer');
    if (!mainContainer) return;
    mainContainer.innerHTML = '';
    
    const HIDANGAN_UTAMA_DATA_CATEGORIES = ['Nasi', 'Lauk'];
    const categoriesToDisplay = mapFilterToCategory(filterCategory); 

    const filteredMenu = Object.keys(DISH_DATA)
        .filter(dishName => {
            const dish = DISH_DATA[dishName];
            if (categoriesToDisplay === 'Semua') return true;
            return categoriesToDisplay.includes(dish.category);
        })
        .map(dishName => ({ name: dishName, ...DISH_DATA[dishName] }));

    let menuGroups = {};

    if (categoriesToDisplay === 'Semua') {
        menuGroups['Hidangan Utama'] = filteredMenu.filter(dish => HIDANGAN_UTAMA_DATA_CATEGORIES.includes(dish.category));
        
        ['Kuah', 'Jajanan', 'Minuman'].forEach(cat => {
            menuGroups[cat] = filteredMenu.filter(dish => dish.category === cat);
        });
    } else if (filterCategory === 'NasiLauk') {
        menuGroups['Hidangan Utama'] = filteredMenu;
    } else {
        const categoryName = categoriesToDisplay[0]; 
        menuGroups[categoryName] = filteredMenu;
    }

    let delayCounter = 0;
    
    Object.keys(menuGroups).forEach(groupTitle => {
        const menuList = menuGroups[groupTitle];
        if (menuList.length === 0) return;

        const section = document.createElement('section');
        section.className = 'mb-16';

        const icon = ICON_MAP[groupTitle] || '<i class="fas fa-star text-primary mr-3 shake-icon"></i>';
        
        // HANYA MENAMPILKAN JUDUL GROUP SAJA (Judul halaman sudah statis di HTML)
        section.innerHTML += `
            <div class="centered-title-container">
                <h3 class="text-3xl font-bold text-gray-800 centered-title">
                    ${icon} ${groupTitle}
                </h3>
            </div>
        `;
       
        const grid = document.createElement('div');
        grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6';
        
        menuList.forEach(dish => {
            const safeDescription = dish.description || '';
            const card = document.createElement('div');
            card.className = 'menu-card bg-white rounded-xl shadow-lg overflow-hidden flex flex-col items-center p-6 text-center opacity-0 transform translate-y-4 hover:shadow-2xl'; 
            card.style.transitionDelay = `${delayCounter}ms`;
            
            card.innerHTML = `
                <img src="${dish.image}" alt="${dish.name}" class="w-full h-48 object-cover rounded-lg mb-4 border-4 border-secondary/50">
                <h3 class="text-xl font-semibold text-gray-800 mb-2">${dish.name}</h3>
                <p class="text-sm text-gray-600 mb-4 h-10 line-clamp-2">${safeDescription}</p>
                <span class="text-xs text-primary font-semibold uppercase mb-2 bg-secondary/30 px-2 py-0.5 rounded">${dish.category}</span>
                <span class="text-2xl font-bold text-primary mt-auto">${formatRupiah(dish.price)}</span>
                <button class="mt-4 w-full btn-primary text-sm transition duration-300">Pesan Yuk</button>
                <button class="mt-2 w-full text-primary hover:text-secondary text-xs font-semibold">Lihat Detail Menu</button>
            `;
            const btnPesan = card.querySelector('button.btn-primary');
            if (btnPesan) btnPesan.addEventListener('click', () => showQuantityModal(dish.name));
            const btnDetail = card.querySelectorAll('button')[1];
            if (btnDetail) btnDetail.addEventListener('click', () => showDishDetail(dish.name));
            
            grid.appendChild(card);
            
            setTimeout(() => {
                card.classList.remove('opacity-0', 'translate-y-4');
            }, 50);

            delayCounter += 50; 
        });

        section.appendChild(grid);
        mainContainer.appendChild(section);
    });
    
    if (filteredMenu.length === 0) {
        mainContainer.innerHTML = '<p class="text-center text-lg text-gray-500 py-10">Maaf, belum ada menu di kategori ini.</p>';
    }
}

// ... (Fungsi-fungsi kuantitas, keranjang, dan modal lainnya) ...

function showQuantityModal(dishName) {
    const dish = DISH_DATA[dishName];
    if (!dish) return;
    currentDishForModal = dishName;
    const titleEl = $('quantityModalTitle');
    const priceEl = $('quantityModalPrice');
    const imgEl = $('quantityModalImage');
    if (titleEl) titleEl.textContent = dishName;
    if (priceEl) priceEl.textContent = formatRupiah(dish.price);
    if (imgEl) imgEl.src = dish.image;
    const qInput = $('quantityInput');
    if (qInput) { qInput.value = 1; }
    updateQuantityTotal();
    openModal('quantityModal');
}

function updateQuantityTotal() {
    const qInput = $('quantityInput');
    if (!qInput) return;
    let qty = parseInt(qInput.value, 10);
    if (isNaN(qty) || qty < 1) {
        qty = 1;
        qInput.value = 1;
    }
    const dish = DISH_DATA[currentDishForModal];
    if (dish) {
        const totalEl = $('quantityModalTotalPrice');
        if (totalEl) totalEl.textContent = formatRupiah(qty * dish.price);
    }
}

function changeQuantity(delta) {
    const qInput = $('quantityInput');
    if (!qInput) return;
    let qty = parseInt(qInput.value, 10) || 1;
    qty = Math.max(1, qty + delta);
    qInput.value = qty;
    updateQuantityTotal();
}

function addItemToCart() {
    if (!currentDishForModal) return;
    const qtyInput = $('quantityInput');
    const qty = qtyInput ? (parseInt(qtyInput.value, 10) || 1) : 1;
    const dish = DISH_DATA[currentDishForModal];
    if (!dish) return;

    const existingIndex = cart.findIndex(i => i.name === currentDishForModal);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += qty;
    } else {
        cart.push({ name: currentDishForModal, price: dish.price, quantity: qty, image: dish.image });
    }

    alert(`${qty}x ${currentDishForModal} telah ditambahkan ke keranjang!`);
    closeModal('quantityModal');
    updateCartCount();
}

function updateCartItem(index, delta) {
    if (!cart[index]) return;
    cart[index].quantity += delta;
    if (cart[index].quantity < 1) cart.splice(index, 1);
    renderCart();
    updateCartCount();
}

function renderCart() {
    const list = $('cartItemsList');
    const totalEl = $('cartTotal');
    if (!list || !totalEl) return;
    
    let total = 0;
    
    list.innerHTML = '';
    
    if (cart.length === 0) {
        list.innerHTML = '<li class="text-center py-8 text-gray-500">Keranjang masih kosong. Yuk, pesan sekarang!</li>';
    } else {
        cart.forEach((item, idx) => {
            const subtotal = item.price * item.quantity;
            total += subtotal;
            const li = document.createElement('li');
            
            // CLASS BARU UNTUK TAMPILAN ITEM KERANJANG YANG LEBIH ATRAKTIF
            li.className = 'flex items-center justify-between py-4 border-b border-gray-100 hover:bg-gray-50 transition duration-150 rounded-lg -mx-2 px-2'; 
            
            li.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-md mr-4 border border-gray-200 shadow-sm">
                
                <div class="flex-1 min-w-0">
                    <p class="text-base font-semibold text-gray-800 line-clamp-1">${item.name}</p>
                    <p class="text-sm text-secondary font-medium">${formatRupiah(item.price)} / pcs</p>
                </div>
                
                <div class="text-right ml-4 flex flex-col items-end">
                    <span class="block text-lg font-bold text-primary mb-2">${formatRupiah(subtotal)}</span>
                    <div class="flex items-center border border-primary/50 rounded-full">
                        <button data-index="${idx}" data-delta="-1" class="p-1 rounded-l-full bg-primary/10 hover:bg-red-500 hover:text-white transition text-sm w-7 h-7 flex items-center justify-center font-bold text-primary">-</button>
                        <span class="mx-2 text-sm font-semibold">${item.quantity}</span>
                        <button data-index="${idx}" data-delta="1" class="p-1 rounded-r-full bg-primary/10 hover:bg-green-500 hover:text-white transition text-sm w-7 h-7 flex items-center justify-center font-bold text-primary">+</button>
                    </div>
                </div>
            `;
            const minus = li.querySelector('button[data-delta="-1"]');
            const plus = li.querySelector('button[data-delta="1"]');
            if (minus) minus.addEventListener('click', () => updateCartItem(idx, -1));
            if (plus) plus.addEventListener('click', () => updateCartItem(idx, 1));
            list.appendChild(li);
        });
    }
    // Hanya memperbarui tampilan total
    totalEl.textContent = formatRupiah(total);
}

function updateCartCount() {
    const count = cart.reduce((s, i) => s + i.quantity, 0);
    const el = $('cartCount');
    if (!el) return;
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
}

// FUNGSI BARU: Menyimpan pesanan ke Local Storage
function saveOrderToLocalStorage(total) {
    const existingOrders = JSON.parse(localStorage.getItem('admin_orders') || '[]');
    
    const newOrder = {
        id: Date.now(), 
        date: new Date().toLocaleString('id-ID', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        items: cart.map(item => ({
            name: item.name,
            qty: item.quantity,
            price: item.price
        })),
        total: total,
        status: 'Menunggu Diproses' 
    };
    
    existingOrders.push(newOrder);
    localStorage.setItem('admin_orders', JSON.stringify(existingOrders));
}


function showPaymentOptions() {
    if (cart.length === 0) {
        alert("Keranjang Anda masih kosong. Silakan tambahkan menu untuk memesan.");
        return;
    }
    
    const total = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
    
    const qrisTotalDisplay = $('qrisTotalDisplay');
    if(qrisTotalDisplay) qrisTotalDisplay.textContent = formatRupiah(total);
    
    // PERBAIKAN PENTING: Ubah perilaku tombol konfirmasi untuk menyimpan pesanan
    const confirmButton = $('qrisModal').querySelector('.bg-green-600');
    if (confirmButton) {
        confirmButton.onclick = null; 
        confirmButton.onclick = function() {
            saveOrderToLocalStorage(total);

            alert('Pesanan dikonfirmasi! Terima kasih. Admin akan segera memproses.');
            closeModal('qrisModal'); 
            cart = []; 
            updateCartCount();
        };
    }
    closeModal('cartModal');
    openModal('qrisModal');
}

// ==============================
// GEMINI API
// ==============================
const apiKey = ""; 
const model = "gemini-2.5-flash-preview-09-2025";
const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

async function geminiApiCall(payload, maxRetries = 2) {
    if (!apiKey) {
        return null;
    }
    for (let i = 0; i <= maxRetries; i++) {
        try {
            const res = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (!res.ok) {
                const errorData = await res.json();
                if (errorData.error) throw new Error(errorData.error.message || `HTTP ${res.status}`);
                throw new Error(`HTTP ${res.status}`);
            }
            return await res.json();
        } catch (err) {
            console.error('geminiApiCall error:', err);
            if (i === maxRetries) throw err;
            const delay = Math.pow(2, i) * 1000 + Math.random() * 1000;
            await new Promise(r => setTimeout(r, delay));
        }
    }
    return null;
}

async function showDishDetail(dishName) {
    const dish = DISH_DATA[dishName]; 
    if (!dish) return;

    const modal = $('detailModal');
    const title = $('detailModalTitle');
    const content = $('detailModalContent');
    const spinner = $('spinner');
    const img = $('detailDishImage');

    if (modal) openModal('detailModal');
    if (title) title.textContent = dishName; 
    if (img) img.src = dish.image;
    
    // Tampilkan deskripsi yang sudah ada sebagai placeholder/instant detail
    if (content) content.innerHTML = `<p class="text-lg font-semibold text-gray-700 mb-4">${dish.description}</p><hr class="mb-4">`;
    if (spinner) spinner.style.display = 'flex';
    
    if (!apiKey) {
        if (spinner) spinner.style.display = 'none';
        if (content) {
            content.innerHTML += `<p class="text-sm text-gray-500 mt-4">Fitur detail diperkaya AI (fakta menarik) belum aktif. Silakan isi variabel 'apiKey' di script.js untuk mengaktifkan fitur ini.</p>`;
        }
        return;
    }

    const systemPrompt = "Anda adalah seorang ahli kuliner Indonesia yang bersemangat. Berikan deskripsi dan fakta menarik singkat dalam bahasa Indonesia. Gunakan format Markdown yang bersih.";
    const userQuery = `Berikan fakta menarik, sejarah singkat, atau detail rasa yang lebih mendalam tentang menu: ${dishName}. Gunakan format Markdown.`;

    const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        config: { systemInstruction: systemPrompt }
    };

    try {
        const result = await geminiApiCall(payload);
        
        let ai_text = result?.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, fakta menarik menu tidak dapat dimuat saat ini.";

        if (content) {
            content.innerHTML = `<p class="text-lg font-semibold text-gray-700 mb-4">${dish.description}</p><hr class="mb-4">${ai_text.replace(/\n/g, "<br>")}`;
        }

    } catch (err) {
        console.error('showDishDetail error:', err);
        if (content) {
            content.innerHTML = `<p class="text-lg font-semibold text-gray-700 mb-4">${dish.description}</p><hr class="mb-4"><p class="text-red-500">Terjadi kesalahan saat mengambil detail AI: ${err.message}</p>`;
        }
    } finally {
        if (spinner) spinner.style.display = 'none';
    }
}

// ==============================
// INIT
// ==============================
function initializeApp() {
    try {
        const pages = document.querySelectorAll('.page-container');
        pages.forEach(c => {
            c.classList.add('hidden');
            c.style.opacity = '0';
            c.style.transform = 'translateY(10px)';
        });
        
        const homePage = $('home-page');
        if (homePage) {
            homePage.classList.remove('hidden');
            setTimeout(() => {
                homePage.style.opacity = '1';
                homePage.style.transform = 'translateY(0)';
                const headerContent = $('header-content');
                if (headerContent) {
                    headerContent.classList.remove('opacity-0', 'translate-y-[-20px]');
                    headerContent.classList.add('opacity-100', 'translate-y-0');
                }
            }, 10);
        }

        renderFavorites();
        updateCartCount();
        renderAllMenu('Semua'); 

        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (!nav) return;
            if (window.scrollY > 50) nav.classList.add('shadow-2xl');
            else nav.classList.remove('shadow-2xl');
        });
    } catch (err) {
        console.error('initializeApp caught:', err);
    }
}