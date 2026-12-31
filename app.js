// 1. Preloader: disabled for now
const preloader = document.getElementById('preloader');
if (preloader) preloader.remove();

if (false) {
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
}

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

// 9. Loopsii-style scroll-scrubbed slide-in, split & exit transition into Tarot Club
const tarotIntro = document.getElementById('tarot-intro');
const loopsiiCard = document.getElementById('loopsiiCard');
const loopsiiExitBg = document.getElementById('loopsiiExitBg');
const loopsiiLeft = document.getElementById('loopsiiLeft');
const loopsiiRight = document.getElementById('loopsiiRight');
const loopsiiPills = Array.from(document.querySelectorAll('.loopsii-pill'));
const parenL = document.querySelector('.loopsii-paren-l');
const parenR = document.querySelector('.loopsii-paren-r');

function clamp01(v) {
    return Math.max(0, Math.min(1, v));
}

function updateLoopsiiScroll() {
    if (!tarotIntro || !loopsiiCard) return;
    const rect = tarotIntro.getBoundingClientRect();
    const vh = window.innerHeight;
    const trackH = tarotIntro.offsetHeight;

    // 1) --intro: 0 -> 1 as card slides up into viewport (rect.top: vh -> 0)
    const intro = clamp01((vh - rect.top) / vh);

    // 2) --leave: 0 -> 1 as card exits into #tarot-club (rect.bottom: vh -> 0)
    const leave = clamp01((vh - rect.bottom) / vh);

    loopsiiCard.style.setProperty('--intro', intro.toFixed(4));
    loopsiiCard.style.setProperty('--leave', leave.toFixed(4));

    // Reveal white backdrop behind shrinking card on exit so it transitions seamlessly into #tarot-club
    loopsiiExitBg.style.opacity = leave > 0 ? '1' : '0';

    // 3) Pinned split progress: 0 -> 1 while pinned between intro=1 and leave=0
    const pinDistance = Math.max(1, trackH - 2 * vh);
    const pinProgress = clamp01(-rect.top / pinDistance);

    // Phase A (0 -> 0.35): headings & parentheses move outward first so they never collide with pills
    const splitP = clamp01(pinProgress / 0.38);
    const splitEase = 1 - Math.pow(1 - splitP, 3);

    // Headings start pulled inward near the center, then slide outward to corners
    const isMobile = window.innerWidth <= 900;
    const inX = isMobile ? 0 : Math.min(130, window.innerWidth * 0.1);
    const inY = isMobile ? 40 : Math.min(95, vh * 0.095);
    loopsiiLeft.style.transform = `translate3d(${(1 - splitEase) * inX}px, ${(1 - splitEase) * inY}px, 0)`;
    loopsiiRight.style.transform = `translate3d(${-(1 - splitEase) * inX}px, ${-(1 - splitEase) * inY}px, 0)`;

    // Parentheses start closed together at (0,0) and expand diagonally outward
    const parenX = isMobile ? 125 : Math.min(255, window.innerWidth * 0.21);
    const parenY = isMobile ? 95 : 105;
    parenL.style.transform = `translate3d(${-splitEase * parenX}px, ${-splitEase * parenY}px, 0)`;
    parenR.style.transform = `translate3d(${splitEase * parenX}px, ${splitEase * parenY}px, 0)`;

    // Phase B (0.24 -> 0.90): staggered pill reveal with subtle overshoot after headings clear the center
    loopsiiPills.forEach((pill, i) => {
        const start = 0.24 + (i / loopsiiPills.length) * 0.56;
        const local = clamp01((pinProgress - start) / 0.16);
        const c1 = 1.70158;
        const c3 = c1 + 1;
        const overshoot = local === 0 ? 0 : local === 1 ? 1 : 1 + c3 * Math.pow(local - 1, 3) + c1 * Math.pow(local - 1, 2);
        const scale = 0.84 + overshoot * 0.16;
        const ty = (1 - overshoot) * 14;
        pill.style.opacity = String(clamp01(local * 1.35));
        pill.style.transform = `translate3d(0, ${ty}px, 0) scale(${scale})`;
    });
}

window.addEventListener('scroll', updateLoopsiiScroll, { passive: true });
window.addEventListener('resize', updateLoopsiiScroll, { passive: true });
updateLoopsiiScroll();

// Section 02: Story Horizontal Timeline with GSAP ScrollTrigger
const storySection = document.getElementById('story');
const storyTrack = document.getElementById('storyTrack');

if (storySection && storyTrack && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(storyTrack, {
        x: () => -(storyTrack.scrollWidth - window.innerWidth + 64),
        ease: 'none',
        scrollTrigger: {
            trigger: storySection,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            end: () => `+=${Math.max(0, storyTrack.scrollWidth - window.innerWidth)}`
        }
    });
}

// Section 04: Pathways Spiral Gallery (Three.js)
const spiralContainer = document.getElementById('spiralGallery');
const spiralReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (spiralContainer && typeof THREE !== 'undefined') {
    const CONFIG = {
        radius: 5,
        tileHeight: 2.45,
        tileAspect: 1.5,
        tileCount: 16,
        verticalSpacing: 0.95,
        turnAngle: 46,
        tileRotation: 1,
        cornerRadius: 0.05,
        curve: 0.1,
        autoScroll: 0.1,
        easing: 0.1,
        inputSpeed: 1.1,
        drag: true,
        scrollSpread: 0.5,
        scrollGrowth: 0.65,
        scale: 1.3,
        reveal: !spiralReducedMotion.matches,
        revealDuration: 2.0,
        focusDuration: 2.1,
        focusScale: 0.7
    };

    const PATHWAY_ITEMS = [
        { src: './images/pathways/fool.jpg', href: './pathways/seer.html' },
        { src: './images/pathways/error.jpg', href: './pathways/error.html' },
        { src: './images/pathways/door.jpg', href: './pathways/door.html' },
        { src: './images/pathways/visionary.jpg', href: './pathways/visionary.html' },
        { src: './images/pathways/sun.jpg', href: './pathways/sun.html' },
        { src: './images/pathways/tyrant.jpg', href: './pathways/tyrant.html' },
        { src: './images/pathways/white-tower.jpg', href: './pathways/white-tower.html' },
        { src: './images/pathways/hanged-man.jpg', href: './pathways/hanged-man.html' },
        { src: './images/pathways/darkness.jpg', href: './pathways/darkness.html' },
        { src: './images/pathways/death.jpg', href: './pathways/death.html' },
        { src: './images/pathways/twilight-giant.jpg', href: './pathways/twilight-giant.html' },
        { src: './images/pathways/demoness.jpg', href: './pathways/demoness.html' },
        { src: './images/pathways/red-priest.jpg', href: './pathways/red-priest.html' },
        { src: './images/pathways/hermit.jpg', href: './pathways/hermit.html' },
        { src: './images/pathways/paragon.jpg', href: './pathways/paragon.html' },
        { src: './images/pathways/wheel-of-fortune.jpg', href: './pathways/wheel-of-fortune.html' },
        { src: './images/pathways/mother.jpg', href: './pathways/mother.html' },
        { src: './images/pathways/moon.jpg', href: './pathways/moon.html' },
        { src: './images/pathways/abyss.jpg', href: './pathways/abyss.html' },
        { src: './images/pathways/chained.jpg', href: './pathways/chained.html' },
        { src: './images/pathways/black-emperor.jpg', href: './pathways/black-emperor.html' },
        { src: './images/pathways/justiciar.jpg', href: './pathways/justiciar.html' }
    ];

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, spiralContainer.clientWidth / spiralContainer.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(spiralContainer.clientWidth, spiralContainer.clientHeight);
    spiralContainer.appendChild(renderer.domElement);

    const spiralGroup = new THREE.Group();
    scene.add(spiralGroup);

    const tileWidth = CONFIG.tileHeight * CONFIG.tileAspect;
    const geometry = new THREE.PlaneGeometry(tileWidth, CONFIG.tileHeight, 16, 12);

    // Apply subtle inward curve across tile width
    const pos = geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const normX = x / (tileWidth * 0.5);
        pos.setZ(i, -CONFIG.curve * (normX * normX));
    }
    geometry.computeVertexNormals();

    const loader = new THREE.TextureLoader();
    const tiles = [];

    for (let i = 0; i < CONFIG.tileCount; i++) {
        const item = PATHWAY_ITEMS[i % PATHWAY_ITEMS.length];
        const texture = loader.load(item.src);
        texture.colorSpace = THREE.SRGBColorSpace;

        const material = new THREE.MeshBasicMaterial({
            map: texture,
            side: THREE.DoubleSide,
            transparent: true
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.userData.index = i;
        mesh.userData.href = item.href;
        spiralGroup.add(mesh);
        tiles.push(mesh);
    }

    let scrollOffset = 0;
    let targetScroll = 0;
    let targetVelocity = 0;
    let scrollVelocity = 0;
    let revealProgress = CONFIG.reveal ? 0 : 1;
    let focusedIndex = -1;
    let focusProgress = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let dragDistance = 0;

    if (CONFIG.reveal) {
        const start = performance.now();
        const tickReveal = (now) => {
            const t = Math.min(1, (now - start) / (CONFIG.revealDuration * 1000));
            revealProgress = 1 - Math.pow(1 - t, 3);
            if (t < 1) requestAnimationFrame(tickReveal);
        };
        requestAnimationFrame(tickReveal);
    }

    const updateSize = () => {
        const w = spiralContainer.clientWidth;
        const h = spiralContainer.clientHeight;
        if (!w || !h) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        const autoScale = Math.min(1, w / 960);
        spiralGroup.scale.setScalar(CONFIG.scale * autoScale);
    };
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });

    // Wheel interaction over gallery: scrolling down spins the spiral, scrolling up exits naturally
    spiralContainer.addEventListener('wheel', (e) => {
        if (focusedIndex !== -1) return;
        if (e.deltaY < 0) return;
        e.preventDefault();
        const delta = e.deltaY * 0.0018 * CONFIG.inputSpeed;
        targetScroll += delta;
        targetVelocity = Math.min(0.45, targetVelocity + Math.abs(delta) * 1.4);
    }, { passive: false });

    // Pointer drag & click-to-focus
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    spiralContainer.addEventListener('pointerdown', (e) => {
        if (!CONFIG.drag) return;
        isDragging = true;
        dragDistance = 0;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        spiralContainer.setPointerCapture(e.pointerId);
    });

    spiralContainer.addEventListener('pointermove', (e) => {
        if (!isDragging || focusedIndex !== -1) return;
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        dragDistance += Math.hypot(dx, dy);
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        const delta = (dy - dx * 0.5) * 0.005 * CONFIG.inputSpeed;
        targetScroll += delta;
        targetVelocity = Math.min(0.45, targetVelocity + Math.abs(delta) * 1.8);
    });

    spiralContainer.addEventListener('pointerup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        if (dragDistance < 6) {
            const rect = spiralContainer.getBoundingClientRect();
            pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(pointer, camera);
            const hits = raycaster.intersectObjects(tiles);
            if (hits.length > 0) {
                const href = hits[0].object.userData.href;
                if (href) {
                    if (href.startsWith('http')) {
                        window.open(href, '_blank', 'noopener');
                    } else {
                        window.location.href = href;
                    }
                }
            }
        }
    });

    let lastTime = performance.now();
    const turnRad = (CONFIG.turnAngle * Math.PI) / 180;

    const animate = (now) => {
        requestAnimationFrame(animate);
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (!isDragging && focusedIndex === -1 && !spiralReducedMotion.matches) {
            targetScroll += CONFIG.autoScroll * dt * 2.2;
        }

        const easeFactor = 1 - Math.exp(-dt / Math.max(0.08, CONFIG.easing * 1.4));
        scrollOffset += (targetScroll - scrollOffset) * easeFactor;
        targetVelocity *= Math.exp(-dt * 5);
        scrollVelocity += (targetVelocity - scrollVelocity) * (1 - Math.exp(-dt * 8));

        const targetFocus = focusedIndex !== -1 ? 1 : 0;
        const focusEase = 1 - Math.exp(-dt / (CONFIG.focusDuration * 0.25));
        focusProgress += (targetFocus - focusProgress) * focusEase;

        const spread = 1 + scrollVelocity * CONFIG.scrollSpread;
        const growth = 1 + scrollVelocity * CONFIG.scrollGrowth;
        const currentRadius = CONFIG.radius * growth * revealProgress;
        const currentVSpacing = CONFIG.verticalSpacing * growth;
        const halfCount = CONFIG.tileCount / 2;

        tiles.forEach((mesh, i) => {
            // Wrap index infinitely around scrollOffset
            let rel = ((i - scrollOffset) % CONFIG.tileCount + CONFIG.tileCount) % CONFIG.tileCount;
            if (rel > halfCount) rel -= CONFIG.tileCount;

            const angle = rel * turnRad * spread + (1 - revealProgress) * Math.PI * 2;
            const x = Math.sin(angle) * currentRadius;
            const z = Math.cos(angle) * currentRadius - currentRadius * 0.2;
            const y = -rel * currentVSpacing;

            const rotY = angle * CONFIG.tileRotation * revealProgress;

            if (focusedIndex === i && focusProgress > 0.01) {
                const targetZ = camera.position.z - 5.2;
                const focusScaleVal = (CONFIG.focusScale * 3.2) / CONFIG.tileHeight;
                mesh.position.set(
                    THREE.MathUtils.lerp(x, 0, focusProgress),
                    THREE.MathUtils.lerp(y, 0, focusProgress),
                    THREE.MathUtils.lerp(z, targetZ, focusProgress)
                );
                mesh.rotation.set(0, THREE.MathUtils.lerp(rotY, 0, focusProgress), 0);
                mesh.scale.setScalar(THREE.MathUtils.lerp(1, focusScaleVal, focusProgress));
                mesh.material.opacity = 1;
            } else {
                mesh.position.set(x, y, z);
                mesh.rotation.set(0, rotY, 0);
                mesh.scale.setScalar(1);
                mesh.material.opacity = THREE.MathUtils.lerp(1, 0.22, focusProgress);
            }
        });

        renderer.render(scene, camera);
    };

    requestAnimationFrame(animate);
}
