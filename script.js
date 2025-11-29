// --- 1. MENU MOBILE ---
function toggleMenu() {
    const nav = document.getElementById('navLinks');
    nav.classList.toggle('active');
}

// --- 2. SCROLL SPY ---
const sections = document.querySelectorAll('section');
const navLi = document.querySelectorAll('.nav-links ul li a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLi.forEach(a => {
        a.classList.remove('active-link');
        if (a.getAttribute('href').includes(current)) {
            a.classList.add('active-link');
        }
    });
});

// --- 3. MODAL POPUP ---
const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("img01");
const captionText = document.getElementById("caption");
const images = document.querySelectorAll('.portfolio-item img');

images.forEach(img => {
    img.addEventListener('click', function() {
        modal.style.display = "block";
        modalImg.src = this.src;
        captionText.innerHTML = this.alt;
    });
});

function closeModal() {
    modal.style.display = "none";
}

// --- 4. BACK TO TOP BUTTON ---
let mybutton = document.getElementById("myBtn");

window.onscroll = function() {
    // Gabungan logika scroll spy di atas dan back to top
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
    
    // Re-trigger scroll spy logic here if needed, or keep separate listeners
};

function topFunction() {
    window.scrollTo({top: 0, behavior: 'smooth'});
}