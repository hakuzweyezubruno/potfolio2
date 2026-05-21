const humMenu = document.querySelector('.hum-menu');
const navLinks = document.querySelector('.nav-links');

humMenu.addEventListener('click', function() {
    navLinks.classList.toggle('hidden');
});