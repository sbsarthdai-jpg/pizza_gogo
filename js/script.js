// ============================================
// 피자고고 - JavaScript
// ============================================

// ──────────────────────────────────────────
// 피자 메뉴 데이터
// ──────────────────────────────────────────
const pizzaData = [
    {
        id: 1,
        name: '불고기 피자',
        emoji: '🍕',
        desc: '달콤한 불고기와 쫄깃한 모짜렐라 치즈의 환상적인 만남! 한국인이 사랑하는 클래식 No.1',
        rating: 4.8,
        reviews: 2847,
        price: '19,900원',
        tag: 'best',
        category: '한국식'
    },
    {
        id: 2,
        name: '불닭 크런치 피자',
        emoji: '🌶️',
        desc: '매콤달콤 불닭소스에 바삭한 치킨과 쫀득한 치즈! 매운맛 러버들의 최애 픽',
        rating: 4.7,
        reviews: 1923,
        price: '21,900원',
        tag: 'new',
        category: '스파이시'
    },
    {
        id: 3,
        name: '하와이안 선셋 피자',
        emoji: '🍍',
        desc: '달콤한 파인애플과 햄, 특제 소스의 달콤하고 짭조름한 완벽한 밸런스',
        rating: 4.5,
        reviews: 1456,
        price: '19,900원',
        tag: 'popular',
        category: '클래식'
    },
    {
        id: 4,
        name: '포 치즈 골드 피자',
        emoji: '🧀',
        desc: '모짜렐라·체다·고다·파마산 4가지 치즈로 만든 궁극의 치즈 피자!',
        rating: 4.9,
        reviews: 3201,
        price: '23,900원',
        tag: 'special',
        category: '클래식'
    },
    {
        id: 5,
        name: '시크릿 가든 피자',
        emoji: '🥗',
        desc: '신선한 채소와 허브의 향연! 건강과 맛 모두를 잡은 채식주의자를 위한 피자',
        rating: 4.4,
        reviews: 892,
        price: '18,900원',
        tag: '',
        category: '채식'
    },
    {
        id: 6,
        name: '페퍼로니 클래식 피자',
        emoji: '🍖',
        desc: '정통 이탈리안 레시피로 만든 클래식 페퍼로니 피자. 어른 아이 모두가 좋아해요',
        rating: 4.6,
        reviews: 2103,
        price: '20,900원',
        tag: 'popular',
        category: '클래식'
    },
    {
        id: 7,
        name: '갈릭 쉬림프 피자',
        emoji: '🦐',
        desc: '탱글탱글한 새우와 마늘 버터의 풍부한 조합! 해산물 피자의 새로운 기준',
        rating: 4.7,
        reviews: 1678,
        price: '22,900원',
        tag: 'new',
        category: '클래식'
    },
    {
        id: 8,
        name: '김치 퀸 피자',
        emoji: '🥬',
        desc: '국내산 명품 김치와 돼지고기의 조합! 한국 피자의 정수를 보여드립니다',
        rating: 4.5,
        reviews: 1234,
        price: '20,900원',
        tag: '',
        category: '한국식'
    }
];

const TAG_LABELS = { best: 'BEST', new: 'NEW', popular: '인기', special: 'SPECIAL' };

// ──────────────────────────────────────────
// 별점 렌더링
// ──────────────────────────────────────────
function getStars(rating) {
    const full  = Math.floor(rating);
    const empty = 5 - full;
    return '★'.repeat(full) + '☆'.repeat(empty);
}

// ──────────────────────────────────────────
// 메뉴 렌더링
// ──────────────────────────────────────────
function renderMenu(items) {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;

    grid.innerHTML = items.map((p, i) => `
        <div class="menu-card" onclick="openModal(${p.id})" style="transition-delay:${i * 60}ms">
            <div class="card-img">
                <span>${p.emoji}</span>
                ${p.tag ? `<span class="card-tag tag-${p.tag}">${TAG_LABELS[p.tag]}</span>` : ''}
            </div>
            <div class="card-body">
                <div class="card-cat">${p.category}</div>
                <div class="card-name">${p.name}</div>
                <div class="card-desc">${p.desc}</div>
                <div class="card-rating">
                    <span class="stars">${getStars(p.rating)}</span>
                    <span class="rating-num">${p.rating} (${p.reviews.toLocaleString()})</span>
                </div>
                <div class="card-footer">
                    <span class="card-price">${p.price}</span>
                    <button class="card-btn" onclick="event.stopPropagation(); openModal(${p.id})">자세히 보기</button>
                </div>
            </div>
        </div>
    `).join('');

    // 애니메이션 트리거
    requestAnimationFrame(() => {
        document.querySelectorAll('.menu-card').forEach(card => card.classList.add('visible'));
    });
}

function filterMenu(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtered = category === 'all'
        ? pizzaData
        : pizzaData.filter(p => p.category === category);
    renderMenu(filtered);
}

// ──────────────────────────────────────────
// 검색
// ──────────────────────────────────────────
function searchPizza(query) {
    const dropdown = document.getElementById('searchDropdown');
    if (!dropdown) return;

    const q = query.trim();
    if (!q) {
        dropdown.classList.remove('active');
        dropdown.innerHTML = '';
        return;
    }

    const results = pizzaData.filter(p =>
        p.name.includes(q) || p.desc.includes(q) || p.category.includes(q)
    );

    if (results.length === 0) {
        dropdown.innerHTML = '<div class="search-item"><span class="s-emoji">😢</span><div><div class="s-name">검색 결과가 없습니다</div></div></div>';
    } else {
        dropdown.innerHTML = results.map(p => `
            <div class="search-item" onclick="openModal(${p.id}); clearSearch()">
                <span class="s-emoji">${p.emoji}</span>
                <div>
                    <div class="s-name">${p.name}</div>
                    <div class="s-meta">${p.category} · ${p.price}</div>
                </div>
            </div>
        `).join('');
    }

    dropdown.classList.add('active');
}

function clearSearch() {
    const input    = document.getElementById('searchInput');
    const dropdown = document.getElementById('searchDropdown');
    if (input)    input.value = '';
    if (dropdown) { dropdown.classList.remove('active'); dropdown.innerHTML = ''; }
}

document.addEventListener('click', e => {
    if (!e.target.closest('.header-search')) clearSearch();
});

// ──────────────────────────────────────────
// 모달
// ──────────────────────────────────────────
function openModal(id) {
    const pizza = pizzaData.find(p => p.id === id);
    if (!pizza) return;

    const modal = document.getElementById('pizzaModal');
    const body  = document.getElementById('modalBody');
    if (!modal || !body) return;

    body.innerHTML = `
        <span class="modal-emoji">${pizza.emoji}</span>
        <div class="modal-name">${pizza.name}</div>
        <div class="modal-cat">${pizza.category}</div>
        <div class="modal-rating">
            <span class="stars" style="font-size:20px">${getStars(pizza.rating)}</span>
            <span class="rating-num">${pizza.rating} (${pizza.reviews.toLocaleString()}개 리뷰)</span>
        </div>
        <p class="modal-desc">${pizza.desc}</p>
        <div class="modal-price">${pizza.price}</div>
        <button class="modal-order" onclick="alert('주문 기능은 준비 중입니다! 🍕\\n전화 주문: 1588-4646')">🍕 주문하기</button>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('pizzaModal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});

// ──────────────────────────────────────────
// 슬라이더
// ──────────────────────────────────────────
let currentSlide  = 0;
const TOTAL_SLIDES = 4;
let slideTimer;

function updateSlider() {
    const wrapper = document.getElementById('slidesWrapper');
    if (wrapper) wrapper.style.transform = `translateX(-${currentSlide * 100}%)`;

    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function changeSlide(dir) {
    currentSlide = (currentSlide + dir + TOTAL_SLIDES) % TOTAL_SLIDES;
    updateSlider();
    restartTimer();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
    restartTimer();
}

function restartTimer() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => changeSlide(1), 4500);
}

// ──────────────────────────────────────────
// 내비게이션
// ──────────────────────────────────────────
function toggleMenu() {
    const nav = document.getElementById('nav');
    if (nav) nav.classList.toggle('open');
}

function scrollToMenu() {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function searchLocation() {
    const input = document.getElementById('locationInput');
    const val   = input ? input.value.trim() : '';
    if (!val) { alert('지역명을 입력해주세요! 📍'); return; }
    alert(`"${val}" 지역의 피자고고 매장을 검색합니다!\n전화 문의: 1588-4646 🍕`);
}

// 스무스 앵커 링크 (모바일 메뉴 닫기 포함)
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
        const nav = document.getElementById('nav');
        if (nav) nav.classList.remove('open');
    });
});

// ──────────────────────────────────────────
// 스크롤 이벤트
// ──────────────────────────────────────────
window.addEventListener('scroll', () => {
    const header    = document.getElementById('header');
    const scrollTop = document.getElementById('scrollTop');
    const y = window.scrollY;

    if (header)    header.classList.toggle('scrolled', y > 50);
    if (scrollTop) scrollTop.classList.toggle('visible', y > 300);
});

// ──────────────────────────────────────────
// 초기화
// ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    renderMenu(pizzaData);
    restartTimer();
});
