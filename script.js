// Typewriter Effect
const texts = [
    "Luiz Felipe.",
    "Desenvolvedor Backend.",
    "Entusiasta de IA.",
    "Linux User."
];

let count = 0; let index = 0;
let currentText = ''; let letter = '';
let isDeleting = false;

function type() {
    if (count === texts.length) count = 0;
    currentText = texts[count];

    if (isDeleting) letter = currentText.slice(0, --index);
    else letter = currentText.slice(0, ++index);

    const typewriter = document.getElementById('typewriter');
    if(typewriter) typewriter.textContent = letter;

    let typeSpeed = 100;
    if (isDeleting) typeSpeed /= 2;

    if (!isDeleting && letter.length === currentText.length) {
        typeSpeed = 2000; isDeleting = true;
    } else if (isDeleting && letter.length === 0) {
        isDeleting = false; count++; typeSpeed = 500;
    }
    setTimeout(type, typeSpeed);
}
document.addEventListener('DOMContentLoaded', type);

// Hamburger Menu (Mobile)
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Animação do hamburger (opcional)
    const lines = document.querySelectorAll('.line');
    lines.forEach(line => line.classList.toggle('open'));
});

// Smooth Scroll e fechamento de menu mobile
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        navLinks.classList.remove('active'); 
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset do Navbar fixo
                behavior: 'smooth'
            });
        }
    });
});

// Lógica do Modal Pro Max
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const closeBtn = document.querySelector('.close-modal');
const infoButtons = document.querySelectorAll('.btn-info');

infoButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const title = e.target.getAttribute('data-title');
        const details = e.target.getAttribute('data-info');

        modalTitle.innerText = title;
        modalDesc.innerText = details;
        modal.style.display = 'flex';
    });
});

// Fechar Modal
closeBtn.addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

// Mock Formulário de Contato
const contactForm = document.getElementById('contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = "Enviando...";
        
        setTimeout(() => {
            alert('Transmissão enviada com sucesso! Conexão estabelecida.');
            contactForm.reset();
            btn.innerText = originalText;
        }, 1000);
    });
}