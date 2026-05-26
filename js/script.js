// Валидация ФИО (только кириллица и пробелы)
function validateFullname(value) {
    const regex = /^[А-Яа-яЁё\s]+$/;
    return regex.test(value);
}

// Валидация телефона (+7(XXX)-XXX-XX-XX)
function validatePhone(value) {
    const regex = /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/;
    return regex.test(value);
}

// Валидация email
function validateEmail(value) {
    const regex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
    return regex.test(value);
}

// Показ всплывающей подсказки
function showTooltip(input, tooltip) {
    input.addEventListener('focus', () => {
        tooltip.style.display = 'block';
    });
    input.addEventListener('blur', () => {
        tooltip.style.display = 'none';
    });
    input.addEventListener('input', () => {
        if (input.value.length > 0) {
            tooltip.style.display = 'none';
        }
    });
}

// Инициализация регистрации
function initRegister() {
    const form = document.getElementById('registerForm');
    if (!form) return;

    const fullnameInput = document.getElementById('regFullname');
    const phoneInput = document.getElementById('regPhone');
    const emailInput = document.getElementById('regEmail');
    const passwordInput = document.getElementById('regPassword');
    const confirmInput = document.getElementById('regConfirm');

    const fullnameTooltip = fullnameInput?.parentElement?.querySelector('.tooltip');
    const phoneTooltip = phoneInput?.parentElement?.querySelector('.tooltip');
    const emailTooltip = emailInput?.parentElement?.querySelector('.tooltip');

    if (fullnameTooltip) showTooltip(fullnameInput, fullnameTooltip);
    if (phoneTooltip) showTooltip(phoneInput, phoneTooltip);
    if (emailTooltip) showTooltip(emailInput, emailTooltip);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // Валидация ФИО
        if (!validateFullname(fullnameInput.value)) {
            showError(fullnameInput, 'Введите корректное ФИО (только кириллица)');
            isValid = false;
        } else {
            clearError(fullnameInput);
        }

        // Валидация телефона
        if (!validatePhone(phoneInput.value)) {
            showError(phoneInput, 'Введите телефон в формате +7(XXX)-XXX-XX-XX');
            isValid = false;
        } else {
            clearError(phoneInput);
        }

        // Валидация email
        if (!validateEmail(emailInput.value)) {
            showError(emailInput, 'Введите корректный email');
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // Валидация пароля
        if (passwordInput.value.length < 6) {
            showError(passwordInput, 'Пароль должен быть не менее 6 символов');
            isValid = false;
        } else {
            clearError(passwordInput);
        }

        // Проверка совпадения паролей
        if (passwordInput.value !== confirmInput.value) {
            showError(confirmInput, 'Пароли не совпадают');
            isValid = false;
        } else {
            clearError(confirmInput);
        }

        if (isValid) {
            alert('Регистрация успешна! Перенаправление на страницу анкетирования.');
            window.location.href = 'questionnaire.html';
        }
    });
}

// Инициализация авторизации
function initLogin() {
    const form = document.getElementById('loginForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        if (!email || !password) {
            alert('Пожалуйста, заполните все поля');
            return;
        }

        if (!validateEmail(email)) {
            alert('Введите корректный email');
            return;
        }

        // Демо-вход: если email содержит "nutri" - в кабинет нутрициолога
        if (email.includes('nutri')) {
            window.location.href = 'nutri_cabinet.html';
        } else {
            window.location.href = 'client_cabinet.html';
        }
    });
}

// Инициализация анкетирования
function initQuestionnaire() {
    const form = document.getElementById('questionnaireForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const age = document.getElementById('age').value;
        const weight = document.getElementById('weight').value;
        const height = document.getElementById('height').value;
        const activity = document.getElementById('activity').value;
        const goalSelected = document.querySelector('input[name="goal"]:checked');

        let isValid = true;

        if (!age || age < 1 || age > 120) {
            showError(document.getElementById('age'), 'Введите корректный возраст');
            isValid = false;
        } else {
            clearError(document.getElementById('age'));
        }

        if (!weight || weight < 20 || weight > 300) {
            showError(document.getElementById('weight'), 'Введите корректный вес');
            isValid = false;
        } else {
            clearError(document.getElementById('weight'));
        }

        if (!height || height < 50 || height > 250) {
            showError(document.getElementById('height'), 'Введите корректный рост');
            isValid = false;
        } else {
            clearError(document.getElementById('height'));
        }

        if (!activity) {
            showError(document.getElementById('activity'), 'Выберите уровень активности');
            isValid = false;
        } else {
            clearError(document.getElementById('activity'));
        }

        if (!goalSelected) {
            alert('Выберите цель');
            isValid = false;
        }

        if (isValid) {
            const successDiv = document.getElementById('questionnaireSuccess');
            successDiv.style.display = 'block';
            setTimeout(() => {
                window.location.href = 'client_cabinet.html';
            }, 2000);
        }
    });
}

// Функции для показа ошибок
function showError(input, message) {
    input.classList.add('error-input');
    const errorSpan = input.parentElement.querySelector('.error-message');
    if (errorSpan) {
        errorSpan.textContent = message;
    }
}

function clearError(input) {
    input.classList.remove('error-input');
    const errorSpan = input.parentElement.querySelector('.error-message');
    if (errorSpan) {
        errorSpan.textContent = '';
    }
}

// Инициализация личного кабинета клиента
function initClientCabinet() {
    const menuBtns = document.querySelectorAll('.menu-btn');
    const tabs = document.querySelectorAll('.cabinet-tab');

    menuBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            menuBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            tabs.forEach(tab => tab.classList.remove('active-tab'));
            document.getElementById(tabId).classList.add('active-tab');
        });
    });

    const newAppointmentBtn = document.getElementById('newAppointmentBtn');
    const modal = document.getElementById('appointmentModal');
    const closeBtn = document.querySelector('.close');

    if (newAppointmentBtn) {
        newAppointmentBtn.onclick = () => {
            if (modal) modal.style.display = 'flex';
        };
    }

    if (closeBtn) {
        closeBtn.onclick = () => {
            if (modal) modal.style.display = 'none';
        };
    }

    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };

    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const date = document.getElementById('app_date').value;
            const time = document.getElementById('app_time').value;
            const comment = document.getElementById('app_comment').value;

            if (date && time) {
                const tableBody = document.getElementById('appointmentsList');
                const newRow = document.createElement('tr');
                newRow.innerHTML = `
                    <td>${date}</td>
                    <td>${time}</td>
                    <td><span class="status-pending">На рассмотрении</span></td>
                    <td>${comment || '-'}</td>
                `;
                tableBody.appendChild(newRow);
                modal.style.display = 'none';
                alert('Запрос на консультацию отправлен!');
                appointmentForm.reset();
            } else {
                alert('Заполните дату и время');
            }
        });
    }
}

// Инициализация кабинета нутрициолога
function initNutriCabinet() {
    const menuBtns = document.querySelectorAll('.menu-btn');
    const tabs = document.querySelectorAll('.cabinet-tab');

    menuBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            menuBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            tabs.forEach(tab => tab.classList.remove('active-tab'));
            document.getElementById(tabId).classList.add('active-tab');
        });
    });

    // Обработчики для кнопок в заявках
    const approveBtns = document.querySelectorAll('.approve');
    const rejectBtns = document.querySelectorAll('.reject');
    const rescheduleBtns = document.querySelectorAll('.reschedule');

    approveBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const row = btn.closest('tr');
            const statusCell = row.querySelector('.status-pending, td:nth-child(4)');
            if (statusCell) {
                statusCell.innerHTML = '<span class="status-approved">Подтверждено</span>';
                statusCell.className = '';
                statusCell.innerHTML = '<span class="status-approved">Подтверждено</span>';
            }
            alert('Заявка подтверждена');
        });
    });

    rejectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const row = btn.closest('tr');
            const statusCell = row.querySelector('.status-pending, td:nth-child(4)');
            if (statusCell) {
                statusCell.innerHTML = '<span class="status-rejected">Отклонено</span>';
            }
            alert('Заявка отклонена');
        });
    });

    rescheduleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const newDate = prompt('Введите новую дату (ДД.ММ.ГГГГ):');
            if (newDate) {
                alert(`Заявка перенесена на ${newDate}`);
            }
        });
    });

    // Просмотр анкеты
    const viewAnketaBtns = document.querySelectorAll('.view-anketa');
    const anketaModal = document.getElementById('anketaModal');
    const anketaContent = document.getElementById('anketaContent');

    viewAnketaBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (anketaModal && anketaContent) {
                anketaContent.innerHTML = `
                    <h3>Анкета клиента</h3>
                    <p><strong>Возраст:</strong> 28 лет</p>
                    <p><strong>Вес:</strong> 65 кг</p>
                    <p><strong>Рост:</strong> 168 см</p>
                    <p><strong>Активность:</strong> Средняя</p>
                    <p><strong>Аллергии:</strong> Нет</p>
                    <p><strong>Цель:</strong> Здоровье</p>
                `;
                anketaModal.style.display = 'flex';
            }
        });
    });

    // Закрытие модального окна
    const closeModal = document.querySelectorAll('.close');
    closeModal.forEach(close => {
        close.onclick = () => {
            if (anketaModal) anketaModal.style.display = 'none';
        };
    });

    // Выдача рекомендации
    const giveRecommendationBtn = document.getElementById('giveRecommendationBtn');
    if (giveRecommendationBtn) {
        giveRecommendationBtn.addEventListener('click', () => {
            alert('Рекомендация выдана клиенту!');
            if (anketaModal) anketaModal.style.display = 'none';
        });
    }

    // Публикация материалов
    const materialForm = document.getElementById('materialForm');
    if (materialForm) {
        materialForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('material_name').value;
            const type = document.getElementById('material_type').value;
            if (name) {
                alert(`Материал "${name}" (${type}) успешно опубликован!`);
                materialForm.reset();
            } else {
                alert('Введите название материала');
            }
        });
    }
}

// Запуск инициализации в зависимости от страницы
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('registerForm')) initRegister();
    if (document.getElementById('loginForm')) initLogin();
    if (document.getElementById('questionnaireForm')) initQuestionnaire();
    if (document.getElementById('recommendations')) initClientCabinet();
    if (document.getElementById('clients')) initNutriCabinet();
});