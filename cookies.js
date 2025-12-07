// проверка принятия cookies
function checkCookies() {
    if (!document.cookie.includes('cookiesAccepted=true')) {
        // Показываем уведомление через 2 секунды
        setTimeout(() => {
            document.getElementById('cookie-notification').classList.add('show');
        }, 2000);
    }
}

// приняли cookies - устанавливаем их на 30дней, скрываем увед и в локал сохраняем настройку для быстрого доступа
function acceptCookies() {
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 30);
    document.cookie = `cookiesAccepted=true; expires=${expiryDate.toUTCString()}; path=/`;
    
    document.getElementById('cookie-notification').classList.remove('show');
    
    localStorage.setItem('cookiesAccepted', 'true');
}

// случай отклонения cookies - в целях отслеживания "заказа" устанавливаем их на 1 день, скрываем увед и сохраняем настройку в локал
function declineCookies() {
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 1);
    document.cookie = `cookiesAccepted=false; expires=${expiryDate.toUTCString()}; path=/`;
    
    document.getElementById('cookie-notification').classList.remove('show');
    
    localStorage.setItem('cookiesAccepted', 'false');
}

// инициализация управления cookies
function initCookies() {
    const cookieAccept = document.getElementById('cookie-accept');
    const cookieDecline = document.getElementById('cookie-decline');
    
    if (cookieAccept) {
        cookieAccept.addEventListener('click', acceptCookies);
    }
    
    if (cookieDecline) {
        cookieDecline.addEventListener('click', declineCookies);
    }
    
    checkCookies(); // проверяем кукісы прі загрузке
}