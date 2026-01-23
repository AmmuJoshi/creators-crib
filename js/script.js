function scrollCards(value) {
    document.getElementById('cardScroller').scrollBy({
        left: value,
        behavior: 'smooth'
    });
}