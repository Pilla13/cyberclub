// иниц форм
function initForms() {
    // бронирование
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmit);
        
        // сохр данных при отправке формы
        bookingForm.addEventListener('submit', function() {
            saveUserData(
                document.getElementById('booking-name').value,
                document.getElementById('booking-phone').value
            );
        });
    }
    
    // форма записи на турнир
    const tournamentForm = document.getElementById('tournament-form');
    if (tournamentForm) {
        tournamentForm.addEventListener('submit', handleTournamentSubmit);
        
        // сохр данных при отправке формы
        tournamentForm.addEventListener('submit', function() {
            saveUserData(
                document.getElementById('tournament-name').value,
                document.getElementById('tournament-phone').value,
                document.getElementById('tournament-email').value
            );
        });
    }

    prefillForms();
}

function prefillForms() {
    const userData = getUserData();
    
    if (userData.name) {
        document.getElementById('booking-name').value = userData.name;
        document.getElementById('tournament-name').value = userData.name;
    }
    
    if (userData.phone) {
        document.getElementById('booking-phone').value = userData.phone;
        document.getElementById('tournament-phone').value = userData.phone;
    }
    
    if (userData.email) {
        document.getElementById('tournament-email').value = userData.email;
        document.getElementById('booking-email').value = userData.email;
        document.getElementById('tournament-email-input').value = userData.email;
    }
}

// обраб отправки формы бронирования с отправкой на почту
async function handleBookingSubmit(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('booking-submit');
    const submitText = document.getElementById('booking-submit-text');
    const loader = document.getElementById('booking-loader');
    const messageDiv = document.getElementById('booking-message');
    
    // получаем данные формы
    const bookingData = {
        name: document.getElementById('booking-name').value,
        phone: document.getElementById('booking-phone').value,
        zone: document.getElementById('booking-zone').value,
        date: document.getElementById('booking-date').value,
        time: document.getElementById('booking-time').value,
        hours: document.getElementById('booking-hours').value,
        comment: document.getElementById('booking-comment').value,
        timestamp: new Date().toISOString()
    };
    
    // сохр в локал
    saveBookingToStorage(bookingData);
    
    // Показываем индикатор загрузки
    submitText.textContent = 'Отправка...';
    loader.style.display = 'inline-block';
    submitBtn.disabled = true;
    
    try {
        // отправка формы через библиотеку
        const formData = new FormData(e.target);
        
        const response = await fetch(e.target.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            showFormSuccess('booking-message', 
                `✓ Спасибо, ${bookingData.name}! Ваша заявка на бронирование зоны "${bookingData.zone}" на ${bookingData.date} в ${bookingData.time} на ${bookingData.hours} час(ов) принята. Мы свяжемся с вами в ближайшее время.`);
            
            e.target.reset();
            
            prefillForms();
            
        } else {
            throw new Error('Ошибка при отправке формы');
        }
    } catch (error) {
        showFormError('booking-message', 
            'Не удалось отправить форму через сайт. Пожалуйста, используйте альтернативный способ отправки.');

        document.getElementById('backup-booking').style.display = 'block';
        
        // созд ссылку для отправки на почту
        const emailSubject = `Бронирование места: ${bookingData.zone}`;
        const emailBody = `Имя: ${bookingData.name}%0D%0AТелефон: ${bookingData.phone}%0D%0AЗона: ${bookingData.zone}%0D%0AДата: ${bookingData.date}%0D%0AВремя: ${bookingData.time}%0D%0AКоличество часов: ${bookingData.hours}%0D%0AКомментарий: ${bookingData.comment || 'нет'}`;
        const mailtoLink = `mailto:cyberMinsk@mail.ru?subject=${encodeURIComponent(emailSubject)}&body=${emailBody}`;
        
        document.getElementById('backup-booking-link').href = mailtoLink;
        document.getElementById('backup-booking-link').addEventListener('click', function() {
            localStorage.setItem('usedBackupBooking', 'true');
        });
    } finally {
        // восст кнопку
        submitText.textContent = 'Отправить заявку';
        loader.style.display = 'none';
        submitBtn.disabled = false;
    }
}

// Обработка отправки формы записи на турнир с отправкой на почту
async function handleTournamentSubmit(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('tournament-submit');
    const submitText = document.getElementById('tournament-submit-text');
    const loader = document.getElementById('tournament-loader');
    const messageDiv = document.getElementById('tournament-message');
    
    // Получаем данные формы
    const tournamentData = {
        name: document.getElementById('tournament-name').value,
        team: document.getElementById('tournament-team').value,
        game: document.getElementById('tournament-game').value,
        players: document.getElementById('tournament-players').value,
        email: document.getElementById('tournament-email').value,
        phone: document.getElementById('tournament-phone').value,
        experience: document.getElementById('tournament-experience').value,
        timestamp: new Date().toISOString()
    };
    
    // Сохраняем в localStorage
    saveTournamentToStorage(tournamentData);
    
    // Показываем индикатор загрузки
    submitText.textContent = 'Отправка...';
    loader.style.display = 'inline-block';
    submitBtn.disabled = true;
    
    try {
        // Отправляем форму через Formspree
        const formData = new FormData(e.target);
        
        const response = await fetch(e.target.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            // Показываем сообщение об успехе
            const teamInfo = tournamentData.team ? ` (команда "${tournamentData.team}")` : '';
            showFormSuccess('tournament-message',
                `✓ Спасибо, ${tournamentData.name}! Ваша заявка на участие в турнире по ${tournamentData.game}${teamInfo} принята. Подробности будут отправлены на email ${tournamentData.email}.`);
            
            // Очищаем форму
            e.target.reset();
            
            // Восстанавливаем предзаполненные данные
            prefillForms();
            
        } else {
            throw new Error('Ошибка при отправке формы');
        }
    } catch (error) {
        // Показываем сообщение об ошибке и альтернативный способ отправки
        showFormError('tournament-message',
            'Не удалось отправить форму через сайт. Пожалуйста, используйте альтернативный способ отправки.');
        
        // Показываем альтернативный способ отправки
        document.getElementById('backup-tournament').style.display = 'block';
        
        // Создаем ссылку для отправки на почту
        const emailSubject = `Запись на турнир: ${tournamentData.game}`;
        const emailBody = `Имя капитана: ${tournamentData.name}%0D%0AНазвание команды: ${tournamentData.team || 'индивидуально'}%0D%0AИгра: ${tournamentData.game}%0D%0AКоличество игроков: ${tournamentData.players}%0D%0AEmail: ${tournamentData.email}%0D%0AТелефон: ${tournamentData.phone}%0D%0AОпыт участия: ${tournamentData.experience || 'нет'}`;
        const mailtoLink = `mailto:cyberMinsk@mail.ru?subject=${encodeURIComponent(emailSubject)}&body=${emailBody}`;
        
        document.getElementById('backup-tournament-link').href = mailtoLink;
        document.getElementById('backup-tournament-link').addEventListener('click', function() {
            // Сохраняем факт использования альтернативной отправки
            localStorage.setItem('usedBackupTournament', 'true');
        });
    } finally {
        // Восстанавливаем кнопку
        submitText.textContent = 'Записаться на турнир';
        loader.style.display = 'none';
        submitBtn.disabled = false;
    }
}