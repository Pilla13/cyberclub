// иниц валидации
function initFormValidation() {
    // настройка минимальной даты для бронирования
    const bookingDate = document.getElementById('booking-date');
    if (bookingDate) {
        const today = new Date().toISOString().split('T')[0];
        bookingDate.min = today;
    }
    
    // простая проверка перед отправкой
    document.getElementById('booking-form')?.addEventListener('submit', function(e) {
        if (!validateForm(this)) {
            e.preventDefault();
            showFormError('booking-message', 'Пожалуйста, заполните все обязательные поля правильно');
        }
    });
    
    document.getElementById('tournament-form')?.addEventListener('submit', function(e) {
        if (!validateForm(this)) {
            e.preventDefault();
            showFormError('tournament-message', 'Пожалуйста, заполните все обязательные поля правильно');
        }
    });
    
    // автоформат телефона
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', formatPhone);
    });
    
    // плавность валидации при потере фокуса
    const requiredInputs = document.querySelectorAll('input[required], select[required], textarea[required]');
    requiredInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (!this.value.trim()) {
                this.classList.add('error');
            } else {
                this.classList.remove('error');
            }
        });
    });
}

function formatPhone() {
    let value = this.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (!value.startsWith('+')) {
            if (value.startsWith('375')) {
                value = '+' + value;
            } else if (value.startsWith('80')) {
                value = '+375' + value.substring(2);
            } else if (value.length <= 9) {
                value = '+375' + value;
            }
        }
        
        // форматирование в вит +375 (12) 345-67-89
        if (value.length > 4) value = value.substring(0, 4) + ' ' + value.substring(4);
        if (value.length > 5) value = value.substring(0, 5) + ' (' + value.substring(5);
        if (value.length > 9) value = value.substring(0, 9) + ') ' + value.substring(9);
        if (value.length > 14) value = value.substring(0, 14) + '-' + value.substring(14);
        if (value.length > 17) value = value.substring(0, 17) + '-' + value.substring(17);
    }
    
    this.value = value;
}

// валидация всей формы
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        // проверка чекбокса
        if (field.type === 'checkbox') {
            if (!field.checked) {
                isValid = false;
                field.classList.add('error');
            } else {
                field.classList.remove('error');
            }
        }
        // проверка select
        else if (field.tagName === 'SELECT') {
            if (!field.value) {
                isValid = false;
                field.classList.add('error');
            } else {
                field.classList.remove('error');
            }
        }
        // проверка input и textarea
        else {
            if (!field.value.trim()) {
                isValid = false;
                field.classList.add('error');
            } else {
                field.classList.remove('error');
                
                // доп проверки
                if (field.type === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(field.value)) {
                        isValid = false;
                        field.classList.add('error');
                    }
                }
                
                if (field.type === 'date') {
                    const selectedDate = new Date(field.value);
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    
                    if (selectedDate < today) {
                        isValid = false;
                        field.classList.add('error');
                    }
                }
            }
        }
    });
    
    return isValid;
}

// показ ошибку формы
function showFormError(messageId, text) {
    const messageDiv = document.getElementById(messageId);
    if (messageDiv) {
        messageDiv.className = 'message error';
        messageDiv.textContent = text;
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // автоскр через 5 секунд
        setTimeout(() => {
            messageDiv.style.opacity = '0';
            setTimeout(() => {
                messageDiv.className = 'message';
                messageDiv.style.opacity = '1';
            }, 300);
        }, 5000);
    }
}

// успех формы
function showFormSuccess(messageId, text) {
    const messageDiv = document.getElementById(messageId);
    if (messageDiv) {
        messageDiv.className = 'message success';
        messageDiv.innerHTML = text;
        messageDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Автоскрытие через 5 секунд
        setTimeout(() => {
            messageDiv.style.opacity = '0';
            setTimeout(() => {
                messageDiv.className = 'message';
                messageDiv.style.opacity = '1';
            }, 300);
        }, 5000);
    }
}

// сброс ошибок при вводе
function setupValidationReset() {
    const inputs = document.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            this.classList.remove('error');
            
            // скрытие сообщение об ошибке формы
            const form = this.closest('form');
            if (form) {
                const messageId = form.id === 'booking-form' ? 'booking-message' : 'tournament-message';
                const messageDiv = document.getElementById(messageId);
                if (messageDiv && messageDiv.classList.contains('error')) {
                    messageDiv.className = 'message';
                }
            }
        });
    });
}

// иниц при загрузке
document.addEventListener('DOMContentLoaded', function() {
    initFormValidation();
    setupValidationReset();
});