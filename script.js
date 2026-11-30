
let activeCategory = 'all';

function filterMedia(category) {
    activeCategory = category;

    document.querySelectorAll('.filter-nav button').forEach(button => {
        button.classList.toggle('active', button.dataset.filter === category);
    });

    applyFilters();
}

function applyFilters() {
    const query = document.querySelector('#media-search')?.value.trim().toLowerCase() || '';

    document.querySelectorAll('.card').forEach(card => {
        const matchesCategory = activeCategory === 'all' || card.classList.contains(activeCategory);
        const matchesSearch = card.textContent.toLowerCase().includes(query);
        card.classList.toggle('is-hidden', !(matchesCategory && matchesSearch));
    });
}

function updateCounts() {
    const cards = [...document.querySelectorAll('.card')];
    document.querySelectorAll('.filter-nav button').forEach(button => {
        const category = button.dataset.filter;
        const count = category === 'all'
            ? cards.length
            : cards.filter(card => card.classList.contains(category)).length;
        const countElement = button.querySelector('.filter-count');
        if (countElement) countElement.textContent = String(count).padStart(2, '0');
    });
}

document.querySelector('#media-search')?.addEventListener('input', applyFilters);
updateCounts();