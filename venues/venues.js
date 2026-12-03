const buttons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.venue-card');

for (let i = 0; i < buttons.length; i++) {

    buttons[i].onclick = function() {

        const filter = buttons[i].getAttribute('data-filter');

        for (let j = 0; j < buttons.length; j++) {
            buttons[j].classList.remove('active');
        }

        buttons[i].classList.add('active');

        for (let j = 0; j < cards.length; j++) {

            const category = cards[j].getAttribute('data-category');

            if (filter === 'all' || filter === category) {
                cards[j].style.display = '';
            } else {
                cards[j].style.display = 'none';
            }
        }
    };
}