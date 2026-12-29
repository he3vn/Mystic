// 1. Preloader: auto-rotating tutorial124 3D thumbnail wheel ending on images/hero/12.jpeg
const preloader = document.getElementById('preloader');
const mwgPreview = document.getElementById('mwgPreview');
const mwgWheel = document.getElementById('mwgWheel');
const mwgRing = document.getElementById('mwgRing');
const previewImgs = Array.from(mwgPreview.querySelectorAll('img'));
const ringItems = Array.from(mwgRing.querySelectorAll('.mwg-media'));

const total = ringItems.length;
const angleStep = 360 / total;
const radius = 155;

ringItems.forEach((el, i) => {
    el.style.transform = `rotateY(${i * angleStep}deg) translateZ(${radius}px)`;
});

let pIdx = 0;
const pInterval = setInterval(() => {
    if (pIdx < total - 1) {
        previewImgs[pIdx].classList.remove('active');
        ringItems[pIdx].classList.remove('active');
        pIdx++;
        previewImgs[pIdx].classList.add('active');
        ringItems[pIdx].classList.add('active');
        mwgRing.style.transform = `rotateY(${-pIdx * angleStep}deg)`;
    } else {
        clearInterval(pInterval);
        mwgWheel.classList.add('hide');
        setTimeout(() => {
            mwgPreview.classList.add('expand');
        }, 120);
        setTimeout(() => {
            preloader.classList.add('done');
            setTimeout(() => preloader.remove(), 700);
        }, 1050);
    }
}, 420);

// 2. Seamless zero-flash dual-video crossfade loop
const FADE_SEC = 1.5;
const vidA = document.getElementById('bgVideoA');
const vidB = document.getElementById('bgVideoB');
let activeVid = vidA;
let standbyVid = vidB;
let isFading = false;

function checkVideoLoop() {
    if (activeVid.duration && !isFading) {
        const remaining = activeVid.duration - activeVid.currentTime;
        if (remaining <= FADE_SEC) {
            isFading = true;
            standbyVid.classList.remove('under', 'fade-in');
            standbyVid.currentTime = 0;
            standbyVid.play().then(() => {
                requestAnimationFrame(() => {
                    standbyVid.classList.add('fade-in');
                });
            }).catch(() => {});

            setTimeout(() => {
                standbyVid.classList.remove('fade-in');
                standbyVid.classList.add('under');
                activeVid.classList.remove('under', 'fade-in');
                activeVid.pause();
                activeVid.currentTime = 0;

                const prev = activeVid;
                activeVid = standbyVid;
                standbyVid = prev;
                isFading = false;
            }, FADE_SEC * 1000 + 80);
        }
    }
    requestAnimationFrame(checkVideoLoop);
}

vidA.play().catch(() => {});
requestAnimationFrame(checkVideoLoop);

// 3. Translations (EN / FR / JP)
const i18n = {
    en: {
        titles: [
            'LORD OF MYSTERIES',
            'ABOVE THE GRAY FOG',
            "THE FOOL'S COURT",
            'SEEK THE SEQUENCE'
        ],
        navStory: 'Story: The Tarot Club',
        navPathways: 'Pathways',
        navCharacters: 'Characters',
        navAuthor: 'Author',
        char: 'FAV CHARACTER',
        antag: 'FAV ANTAGONIST',
        why: 'WHY I LOVE IT',
        whyBody: 'Unmatched worldbuilding, mysterious pathways, and the Tarot Club gatherings above the gray fog make every volume unforgettable.'
    },
    fr: {
        titles: [
            'SEIGNEUR DES MYSTÈRES',
            'AU-DESSUS DU BROUILLARD',
            'LA COUR DU FOU',
            'CHERCHE LA SÉQUENCE'
        ],
        navStory: 'Histoire : Le Club du Tarot',
        navPathways: 'Voies',
        navCharacters: 'Personnages',
        navAuthor: 'Auteur',
        char: 'PERSO PRÉFÉRÉ',
        antag: 'ANTAGONISTE PRÉFÉRÉ',
        why: "POURQUOI J'AIME",
        whyBody: 'Un univers fascinant, des voies mystérieuses et les réunions du Club du Tarot au-dessus du brouillard gris rendent chaque tome inoubliable.'
    },
    jp: {
        titles: [
            '神秘の主',
            '灰色の霧の上',
            '愚者の宮廷',
            '序列を求めよ'
        ],
        navStory: '物語：タロット会',
        navPathways: '経路',
        navCharacters: '登場人物',
        navAuthor: '作者',
        char: '好きなキャラ',
        antag: '好きな敵役',
        why: '好きな理由',
        whyBody: '圧倒的な世界観、神秘的な経路、そして灰色の霧の上で開かれるタロット会の集会がすべての巻を忘れられないものにしています。'
    }
};

let currentLang = 'en';
let currentStage = 0;

const barTitle = document.getElementById('barTitle');
const navStory = document.getElementById('navStory');
const navPathways = document.getElementById('navPathways');
const navCharacters = document.getElementById('navCharacters');
const navAuthor = document.getElementById('navAuthor');
const langBox = document.getElementById('langBox');
const langTrigger = document.getElementById('langTrigger');
const langCode = document.getElementById('langCode');
const langOptions = document.querySelectorAll('.lang-option');
const labelChar = document.getElementById('labelChar');
const labelAntag = document.getElementById('labelAntag');
const labelWhy = document.getElementById('labelWhy');
const whyText = document.getElementById('whyText');
const cardAntag = document.getElementById('cardAntag');
const cardWhy = document.getElementById('cardWhy');

function setTitleText(text) {
    if (barTitle.textContent === text) return;
    barTitle.classList.add('switching');
    setTimeout(() => {
        barTitle.textContent = text;
        barTitle.classList.remove('switching');
    }, 180);
}

function applyLang(lang) {
    currentLang = lang;
    const t = i18n[lang];
    langCode.textContent = lang.toUpperCase();
    navStory.textContent = t.navStory;
    navPathways.textContent = t.navPathways;
    navCharacters.textContent = t.navCharacters;
    navAuthor.textContent = t.navAuthor;
    labelChar.textContent = t.char;
    labelAntag.textContent = t.antag;
    labelWhy.textContent = t.why;
    whyText.textContent = t.whyBody;
    setTitleText(t.titles[currentStage]);
    langOptions.forEach((opt) => opt.classList.toggle('active', opt.dataset.lang === lang));
}

// 4. Top-bar expandable menu
const topBarWrap = document.getElementById('topBarWrap');
const barHamburger = document.getElementById('barHamburger');

barHamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = topBarWrap.classList.toggle('menu-open');
    barHamburger.setAttribute('aria-expanded', String(isOpen));
});

document.addEventListener('click', (e) => {
    if (!topBarWrap.contains(e.target)) {
        topBarWrap.classList.remove('menu-open');
        barHamburger.setAttribute('aria-expanded', 'false');
    }
});

// 5. Language dropdown
langTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = langBox.classList.toggle('open');
    langTrigger.setAttribute('aria-expanded', String(isOpen));
});

langOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
        applyLang(opt.dataset.lang);
        langBox.classList.remove('open');
        langTrigger.setAttribute('aria-expanded', 'false');
    });
});

document.addEventListener('click', (e) => {
    if (!langBox.contains(e.target)) {
        langBox.classList.remove('open');
        langTrigger.setAttribute('aria-expanded', 'false');
    }
});

// 6. Accordion expand/collapse
document.querySelectorAll('.acc-card').forEach((card) => {
    const header = card.querySelector('.acc-header');
    const toggle = card.querySelector('.acc-toggle');
    header.addEventListener('click', () => {
        const isOpen = card.classList.toggle('open');
        toggle.textContent = isOpen ? '( - )' : '( + )';
    });
});

// 7. Clickable 2-second flashing carousels
function startFlasher(containerId) {
    const container = document.getElementById(containerId);
    const imgs = container.querySelectorAll('img');
    let idx = 0;

    function next() {
        imgs[idx].classList.remove('active');
        idx = (idx + 1) % imgs.length;
        imgs[idx].classList.add('active');
    }

    let timer = setInterval(next, 2000);
    container.addEventListener('click', (e) => {
        e.stopPropagation();
        next();
        clearInterval(timer);
        timer = setInterval(next, 2000);
    });
}

startFlasher('flashChar');
startFlasher('flashAntag');

// 8. Scroll-driven title text changes & sequential card reveals
window.addEventListener('scroll', () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;

    let stage = 0;
    if (progress > 0.72) stage = 3;
    else if (progress > 0.44) stage = 2;
    else if (progress > 0.16) stage = 1;

    if (stage !== currentStage) {
        currentStage = stage;
        setTitleText(i18n[currentLang].titles[stage]);
    }

    cardAntag.classList.toggle('revealed', progress > 0.2);
    cardWhy.classList.toggle('revealed', progress > 0.48);
}, { passive: true });
