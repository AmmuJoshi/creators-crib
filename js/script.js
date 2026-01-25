function scrollCards(value) {
    document.getElementById('cardScroller').scrollBy({
        left: value,
        behavior: 'smooth'
    });
}
//  section 0
window.addEventListener('scroll', function () {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) { // adjust scroll distance as needed
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

