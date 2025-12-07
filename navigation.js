// навигация между страницами сайта

// иниц навигации
function initNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      // удаляем активный класс у всех ссылок и страниц
      navLinks.forEach((item) => item.classList.remove("active"));
      pages.forEach((page) => page.classList.remove("active"));

      // добавляем активный класс к текущей ссылке
      this.classList.add("active");

      // показ выбранной страницы
      const pageId = this.getAttribute("data-page") + "-page";
      document.getElementById(pageId).classList.add("active");

      // сохр выбранной страницы
      saveCurrentPage(this.getAttribute("data-page"));
    });
  });

  // восст активную страницу
  const savedPage = getCurrentPage();
  document.querySelector(`.nav-link[data-page="${savedPage}"]`).click();
}

// иниц кнопок навигации
function initNavigationButtons() {
  // "Записаться на турнир" на главной странице
  document
    .getElementById("bookTournamentBtn")
    .addEventListener("click", function () {
      document.querySelector('.nav-link[data-page="tournaments"]').click();
      document
        .getElementById("tournament-form")
        .scrollIntoView({ behavior: "smooth" });
    });

  // кнопк бронирования зон
  document.querySelectorAll(".book-zone-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.querySelector('.nav-link[data-page="zones"]').click();
      const zone = this.getAttribute("data-zone");
      document.getElementById("booking-zone").value = zone;
      document
        .getElementById("booking-form")
        .scrollIntoView({ behavior: "smooth" });
    });
  });

//   document.getElementById("loginBtn").addEventListener("click", function () {
//     alert("Функция входа в систему скоро будет доступна!");
//   });

//   document.getElementById("registerBtn").addEventListener("click", function () {
//     alert("Функция регистрации скоро будет доступна!");
//   });
}

// уст минимальной даты для бронирования
function setMinBookingDate() {
  const today = new Date().toISOString().split("T")[0];

  // уст минимал дату только для бронирования зоны
  const bookingDateInput = document.getElementById("booking-date");
  if (bookingDateInput) {
    bookingDateInput.min = today;
  }

  // для даты рождения ограничения
  const birthDateInput = document.getElementById("birth-date");
  if (birthDateInput) {
    // макс дата(сегодня минус 5 лет (нельзя быть младше 5 лет))
    const minDate = new Date();
    minDate.setFullYear(minDate.getFullYear() - 100); 
    birthDateInput.min = minDate.toISOString().split("T")[0];

    const maxDate = new Date();
    maxDate.setFullYear(maxDate.getFullYear() - 5); // не младше 5 лет
    birthDateInput.max = maxDate.toISOString().split("T")[0];
  }
}
