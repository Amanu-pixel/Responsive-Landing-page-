document.addEventListener('DOMContentLoaded', function() {
    
    // ========== MOBILE MENU LOGIC ==========
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }
    
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }
    
    // Close menu on link click
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });
    
    // ========== FIX BACKGROUND SCALING & FALLBACK ==========
    const bgImg = document.querySelector('.home__bg');
    if (bgImg) {
        bgImg.onerror = function() {
            this.src = "https://placehold.co/1920x1080/0a0a0a/ff6b00?text=AI+Future";
        };
        bgImg.style.transformOrigin = "center center";
    }
    
    // ========== GSAP ANIMATIONS ==========
    gsap.defaults({ opacity: 0, ease: "power4.out", duration: 1.2 });
    
    const tl = gsap.timeline();
    
    // Get all grid boxes
    const boxes = document.querySelectorAll('.home__box');
    
    // Stagger the boxes with subtle reveal
    tl.from(boxes, {
        duration: 0.6,
        scaleX: 0,
        opacity: 0,
        transformOrigin: "left center",
        stagger: 0.02,
        ease: "back.out(0.8)"
    }, 0);
    
    // Background image with scaling
    tl.from('.home__bg', {
        scale: 1.3,
        opacity: 0,
        duration: 1.8,
        ease: "power2.out"
    }, 0.2);
    
    // Nav elements
    tl.from('.nav__logo, .nav__toggler, .nav__list .nav__link', {
        y: -40,
        opacity: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: "back.out(0.6)"
    }, 0.15);
    
    // Home icon
    tl.from('.home__icon', {
        y: 70,
        opacity: 0,
        duration: 0.9,
        ease: "elastic.out(1, 0.5)"
    }, 0.6);
    
    // SplitText for title characters
    const titleElement = document.querySelector('.home__title');
    if (titleElement && typeof SplitText !== 'undefined') {
        const splitTitle = new SplitText(titleElement, { type: "chars", charsClass: "title-char" });
        tl.from(splitTitle.chars, {
            y: 50,
            rotateX: -90,
            autoAlpha: 0,
            stagger: 0.04,
            duration: 0.8,
            ease: "back.out(1)"
        }, 0.8);
    } else {
        // Fallback animation
        tl.from('.home__title', {
            y: 40,
            opacity: 0,
            duration: 0.8
        }, 0.8);
    }
    
    // Description
    tl.from('.home__description', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    }, 1.1);
    
    // Buttons
    tl.from('.home__buttons', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1
    }, 1.3);
    
    // Infinite gentle pulse on background
    if (bgImg) {
        gsap.to('.home__bg', {
            scale: 1.25,
            duration: 12,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1.5
        });
    }
    
    // Floating animation for boxes grid
    gsap.to('.home__boxes', {
        y: 8,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        opacity: 0.9
    });
    
    // Subtle floating for icon
    gsap.to('.home__icon', {
        y: -6,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });
    
    // ========== HEADER SCROLL EFFECT ==========
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.85)';
            header.style.backdropFilter = 'blur(16px)';
            header.style.borderBottomColor = 'rgba(255, 107, 0, 0.4)';
        } else {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.65)';
            header.style.backdropFilter = 'blur(12px)';
            header.style.borderBottomColor = 'rgba(255, 107, 0, 0.2)';
        }
    });
    
    // ========== RESPONSIVE GRID BOXES ==========
    const boxesContainer = document.querySelector('.home__boxes');
    
    function adjustGridBoxes() {
        if (!boxesContainer) return;
        const screenWidth = window.innerWidth;
        let targetColumns = screenWidth >= 1150 ? 12 : (screenWidth >= 768 ? 10 : 8);
        boxesContainer.style.gridTemplateColumns = `repeat(${targetColumns}, 1fr)`;
        
        const neededBoxes = targetColumns;
        const currentBoxes = boxesContainer.children.length;
        
        if (currentBoxes < neededBoxes) {
            for (let i = currentBoxes; i < neededBoxes; i++) {
                const newBox = document.createElement('div');
                newBox.classList.add('home__box');
                boxesContainer.appendChild(newBox);
            }
        } else if (currentBoxes > neededBoxes) {
            for (let i = currentBoxes - 1; i >= neededBoxes; i--) {
                if (boxesContainer.children[i]) {
                    boxesContainer.removeChild(boxesContainer.children[i]);
                }
            }
        }
    }
    
    adjustGridBoxes();
    window.addEventListener('resize', adjustGridBoxes);
    
    // ========== BUTTON HOVER ANIMATIONS ==========
    const allBtns = document.querySelectorAll('.home__button');
    allBtns.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, { scale: 1.02, duration: 0.2, ease: "power2.out" });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { scale: 1, duration: 0.2 });
        });
    });
    
    // ========== HOME SECTION HEIGHT ==========
    const homeSection = document.querySelector('.home');
    if (homeSection) {
        const setHeight = () => {
            homeSection.style.minHeight = `${window.innerHeight}px`;
        };
        setHeight();
        window.addEventListener('resize', setHeight);
    }
    
    // ========== RESPONSIVE TITLE LINE BREAK ==========
    function updateTitleBr() {
        if (window.innerWidth < 600) {
            if (titleElement) titleElement.innerHTML = "Build with the<br>AI Smart Toolbox";
        } else {
            if (titleElement) titleElement.innerHTML = "Build with the <br> AI Smart Toolbox";
        }
    }
    
    updateTitleBr();
    window.addEventListener('resize', updateTitleBr);
    
});