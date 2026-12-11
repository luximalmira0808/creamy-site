// ===== Бургер-меню =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

function openMenu() {
    nav.classList.add('nav--open');
    burger.classList.add('burger--active');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Закрыть меню');
    document.body.classList.add('no-scroll');
}

function closeMenu() {
    nav.classList.remove('nav--open');
    burger.classList.remove('burger--active');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
    document.body.classList.remove('no-scroll');
}

if (burger && nav) {
    // Открытие и закрытие меню
    burger.addEventListener('click', () => {
        if (nav.classList.contains('nav--open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Закрытие после нажатия на ссылку
    nav.querySelectorAll('.nav__link').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    // Закрытие клавишей Esc
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });

    // Закрытие при переходе на широкий экран
    window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
        if (event.matches) closeMenu();
    });

    // Закрытие свайпом вправо
    let startX = 0;

    nav.addEventListener('touchstart', (event) => {
        startX = event.touches[0].clientX;
    });

    nav.addEventListener('touchend', (event) => {
        const endX = event.changedTouches[0].clientX;

        if (endX - startX > 80) {
            closeMenu();
        }
    });
}


// ===== Слайдер отзывов =====
const track = document.querySelector('.reviews__track');

if (track) {
    document.querySelectorAll('.slider-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = track.querySelector('.review');

            if (card) {
                const step = card.offsetWidth + 16;
                track.scrollBy({
                    left: step * Number(btn.dataset.dir),
                    behavior: 'smooth'
                });
            }
        });
    });
}


// ===== Модальные окна =====
document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
    const dialog = document.getElementById(btn.dataset.openDialog);

    if (dialog) {
        btn.addEventListener('click', () => dialog.showModal());

        // Закрытие при нажатии на фон
        dialog.addEventListener('click', (event) => {
            if (event.target === dialog) {
                dialog.close();
            }
        });
    }
});


// ===== Форма бронирования =====
const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
    const dateInput = bookingForm.querySelector('#date');
    const successMessage = bookingForm.querySelector('.form__success');

    // Запрет выбора прошедшей даты
    if (dateInput) {
        dateInput.min = new Date().toISOString().split('T')[0];
    }

    bookingForm.addEventListener('submit', (event) => {
        event.preventDefault();

        bookingForm.classList.add('form--checked');

        if (!bookingForm.checkValidity()) {
            bookingForm.querySelector(':invalid').focus();
            return;
        }

        if (successMessage) {
            successMessage.hidden = false;
        }

        bookingForm.reset();
        bookingForm.classList.remove('form--checked');
    });
}


// ===== Счётчик символов =====
const commentField = document.querySelector('#comment');
const charCounter = document.querySelector('#char-counter');

if (commentField && charCounter) {
    commentField.addEventListener('input', () => {
        charCounter.textContent = `${commentField.value.length} / 300`;
    });

    // Обновление после очистки формы
    commentField.addEventListener('change', () => {
        charCounter.textContent = `${commentField.value.length} / 300`;
    });
}


// ===== Автоматический код телефона =====
const phoneField = document.querySelector('#phone');

if (phoneField) {
    phoneField.addEventListener('focus', () => {
        if (phoneField.value.trim() === '') {
            phoneField.value = '+7 ';
        }
    });
}