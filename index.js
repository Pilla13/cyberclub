// безопасная инициализации
function safeInit(initFunction, functionName) {
    try {
        if (typeof initFunction === 'function') {
            initFunction();
            console.log(`${functionName} успешно инициализирована`);
        } else {
            console.log(`Функция ${functionName} не найдена`);
        }
    } catch (error) {
        console.warn(`Ошибка при инициализации ${functionName}:`, error.message);
    }
}

// иниц приложения при загрузке дом
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен, инициализация приложения...');
    
    safeInit(initNavigation, 'навигации');
    safeInit(initNavigationButtons, 'кнопок навигации');
    
    safeInit(initForms, 'форм');
    
    safeInit(initCookies, 'cookies');
    
    safeInit(initFormValidation, 'валидации форм');
    
    safeInit(initGamesCarousel, 'карусели игр');
    
    // отсл последнего посещения
    try {
        if (typeof trackLastVisit === 'function') {
            const lastVisitMessage = trackLastVisit();
            const lastVisitElement = document.getElementById('last-visit');
            if (lastVisitElement) {
                lastVisitElement.textContent = lastVisitMessage;
            }
        }
    } catch (error) {
        console.log('Не удалось отследить посещение');
    }
    
    try {
        if (typeof checkBackupUsage === 'function') {
            const backupUsage = checkBackupUsage();
            if (backupUsage.booking) {
                const backupBooking = document.getElementById('backup-booking');
                if (backupBooking) {
                    backupBooking.style.display = 'block';
                }
            }
            if (backupUsage.tournament) {
                const backupTournament = document.getElementById('backup-tournament');
                if (backupTournament) {
                    backupTournament.style.display = 'block';
                }
            }
        }
    } catch (error) {
        console.log('Не удалось проверить backup отправку');
    }
    
    console.log('Приложение успешно инициализировано');
});

// игнор ошибки блокировки трекинга
window.addEventListener('error', function(event) {
    if (event.error && event.error.message && 
        (event.error.message.includes('Tracking Prevention') || 
         event.error.message.includes('blocked access to storage'))) {
        event.preventDefault();
        return;
    }
    console.warn('Ошибка:', event.message);
});