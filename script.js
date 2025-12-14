// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Установка текущего года в футере
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Инициализация темы
    initTheme();
    
    // Инициализация счетчика посещений
    initVisitCounter();
    
    // Инициализация обработчиков событий
    initEventListeners();
    
    // Анимация элементов при загрузке
    animateOnLoad();
});

// ========== ФУНКЦИОНАЛ ПЕРЕКЛЮЧЕНИЯ ТЕМЫ ==========
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Проверяем сохраненную тему в localStorage
    const savedTheme = localStorage.getItem('portfolioTheme');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
    
    // Обработчик переключения темы
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('portfolioTheme', 'dark');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('portfolioTheme', 'light');
        }
    });
}

// ========== ФУНКЦИОНАЛ СЧЕТЧИКА ПОСЕЩЕНИЙ ==========
function initVisitCounter() {
    const visitCounter = document.getElementById('visitCounter');
    const resetButton = document.getElementById('resetCounter');
    
    // Получаем текущее количество посещений из localStorage
    let visits = localStorage.getItem('portfolioVisits');
    
    if (!visits) {
        visits = 1; // Первое посещение
    } else {
        visits = parseInt(visits) + 1; // Увеличиваем счетчик
    }
    
    // Сохраняем обновленное значение
    localStorage.setItem('portfolioVisits', visits);
    
    // Анимация счетчика
    animateCounter(visitCounter, 0, visits, 1000);
    
    // Обработчик сброса счетчика
    resetButton.addEventListener('click', function() {
        if (confirm('Вы уверены, что хотите сбросить счетчик посещений?')) {
            localStorage.setItem('portfolioVisits', 0);
            animateCounter(visitCounter, visits, 0, 500);
            visits = 0;
            
            // Показываем уведомление
            showNotification('Счетчик посещений сброшен!', 'info');
        }
    });
}

// Анимация счетчика
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentValue = Math.floor(progress * (end - start) + start);
        element.textContent = currentValue;
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// ========== ФУНКЦИОНАЛ КОНТАКТНЫХ КНОПОК ==========
function initEventListeners() {
    const emailBtn = document.getElementById('emailBtn');
    const callBtn = document.getElementById('callBtn');
    const contactInfo = document.getElementById('contactInfo');
    
    // Обработчик кнопки email
    emailBtn.addEventListener('click', function() {
        contactInfo.innerHTML = `
            <h4>Email для связи:</h4>
            <p><strong>alinadesign@example.com</strong></p>
            <p>Обычно отвечаю в течение 24 часов</p>
        `;
        contactInfo.classList.add('active');
        
        // Показываем уведомление
        showNotification('Email скопирован в буфер обмена!', 'success');
        
        // Копируем email в буфер обмена
        navigator.clipboard.writeText('alinadesign@example.com').catch(err => {
            console.error('Ошибка копирования: ', err);
        });
    });
    
    // Обработчик кнопки звонка
    callBtn.addEventListener('click', function() {
        contactInfo.innerHTML = `
            <h4>Телефон для связи:</h4>
            <p><strong>+7 (999) 123-45-67</strong></p>
            <p>Доступен с 10:00 до 20:00 по мск</p>
            <p><em>Вы также можете написать в WhatsApp или Telegram на этот номер</em></p>
        `;
        contactInfo.classList.add('active');
        
        // Показываем уведомление
        showNotification('Номер телефона скопирован!', 'success');
        
        // Копируем номер в буфер обмена
        navigator.clipboard.writeText('+79991234567').catch(err => {
            console.error('Ошибка копирования: ', err);
        });
    });
    
    // Обновление года опыта при клике на счетчик
    const experienceElement = document.getElementById('experienceYears');
    let experience = parseInt(experienceElement.textContent);
    
    experienceElement.addEventListener('click', function() {
        experience++;
        experienceElement.textContent = experience;
        
        // Показываем уведомление
        showNotification(`Опыт обновлен: ${experience} года`, 'info');
    });
}

// ========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==========

// Показать уведомление
function showNotification(message, type = 'info') {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
        max-width: 300px;
    `;
    
    // Добавляем стили для анимации
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    // Добавляем уведомление на страницу
    document.body.appendChild(notification);
    
    // Удаляем уведомление через 3 секунды
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Анимация при загрузке
function animateOnLoad() {
    // Анимация для элементов с задержкой
    const animateElements = document.querySelectorAll('.profile-section, .about-section, .skills-section, .contact-section, .counter-section');
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100 * index);
    });
    
    // Обновление времени выполнения (случайное от 15 до 25 минут)
    const completionTime = document.getElementById('completionTime');
    const randomTime = Math.floor(Math.random() * 10) + 15;
    completionTime.textContent = `${randomTime} минут`;
}

// ========== ДОПОЛНИТЕЛЬНЫЙ ФУНКЦИОНАЛ ==========

// Определение времени суток для персонализированного приветствия
function getTimeBasedGreeting() {
    const hour = new Date().getHours();
    
    if (hour >= 5 && hour < 12) return 'Доброе утро!';
    if (hour >= 12 && hour < 18) return 'Добрый день!';
    if (hour >= 18 && hour < 23) return 'Добрый вечер!';
    return 'Доброй ночи!';
}

// Показ приветствия при загрузке (опционально)
setTimeout(() => {
    const greeting = getTimeBasedGreeting();
    console.log(`${greeting} Добро пожаловать на сайт-портфолио Алины Сакварелидзе!`);
}, 500);