const newsItems = document.querySelectorAll('.newsItem');
let index = 0;

function typeWriter(text, i, fnCallback) {
    if (i < text.length) {
        document.querySelector('.text-ticker').innerHTML = text.substring(0, i + 1);
        setTimeout(() => {
            typeWriter(text, i + 1, fnCallback);
        }, 100);
    } else if (typeof fnCallback === 'function') {
        setTimeout(fnCallback, 1000);
    }
}

function startTextAnimation(i) {
    if (typeof newsItems[i] === 'undefined') {
        setTimeout(() => {
            startTextAnimation(0);
        }, 2000);
    } else {
        const text = newsItems[i].getAttribute('data-text');
        typeWriter(text, 0, () => {
            startTextAnimation(i + 1);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    startTextAnimation(0);
});