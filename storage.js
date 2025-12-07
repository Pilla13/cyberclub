let isStorageBlocked = false;

// проверка доступности локал стор
function isLocalStorageAvailable() {
  if (isStorageBlocked) return false;

  try {
    const testKey = "__test__";
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch (error) {
    if (error.message && error.message.includes("Tracking Prevention")) {
      isStorageBlocked = true;
      console.log("LocalStorage заблокирован политикой трекинга браузера");
    } else {
      console.log("LocalStorage недоступен:", error.message);
    }
    return false;
  }
}

function isLocalStorageAvailable() {
  try {
    const testKey = "__test__";
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch (error) {
    console.log("LocalStorage недоступен:", error.message);
    return false;
  }
}

// безопасное сохранение в LocalStorage
function safeSetItem(key, value) {
  if (!isLocalStorageAvailable()) return false;

  try {
    const serializedValue =
      typeof value === "object" ? JSON.stringify(value) : value;
    localStorage.setItem(key, serializedValue);
    return true;
  } catch (error) {
    console.log(`Не удалось сохранить ${key} в LocalStorage:`, error.message);
    return false;
  }
}

// получение из LocalStorage
function safeGetItem(key, isJson = false) {
  if (!isLocalStorageAvailable()) return isJson ? null : "";

  try {
    const value = localStorage.getItem(key);
    if (value === null) return isJson ? null : "";

    if (isJson) {
      return JSON.parse(value);
    }
    return value;
  } catch (error) {
    console.log(`Не удалось получить ${key} из LocalStorage:`, error.message);
    return isJson ? null : "";
  }
}

// сохр данных бронирования
function saveBookingToStorage(bookingData) {
  const bookings = safeGetItem("cyberBookings", true) || [];
  bookings.push(bookingData);
  safeSetItem("cyberBookings", bookings);
}

// сохр данных записи на турнир
function saveTournamentToStorage(tournamentData) {
  const tournaments = safeGetItem("cyberTournaments", true) || [];
  tournaments.push(tournamentData);
  safeSetItem("cyberTournaments", tournaments);
}

// сохр данных пользователя
function saveUserData(name, phone, email = null) {
  if (name) safeSetItem("userName", name);
  if (phone) safeSetItem("userPhone", phone);
  if (email) safeSetItem("userEmail", email);
}

// получение сохраненных данных пользователя
function getUserData() {
  return {
    name: safeGetItem("userName"),
    phone: safeGetItem("userPhone"),
    email: safeGetItem("userEmail"),
  };
}

// отслеживание последнего посещения
function trackLastVisit() {
  const now = new Date();
  const lastVisit = safeGetItem("lastVisit");

  let message = "Вы впервые на нашем сайте!";

  if (lastVisit) {
    try {
      const lastVisitDate = new Date(lastVisit);
      const timeDiff = Math.floor(
        (now - lastVisitDate) / (1000 * 60 * 60 * 24)
      );

      if (timeDiff === 0) {
        message = "Вы уже были у нас сегодня!";
      } else if (timeDiff === 1) {
        message = "Вы были у нас вчера!";
      } else {
        message = `Вы были у нас ${timeDiff} дней назад.`;
      }
    } catch (error) {
      message = "Добро пожаловать!";
    }
  }

  // сохр текущее посещение
  safeSetItem("lastVisit", now.toISOString());

  return message;
}

// получение сохраненной активной страницы
function getCurrentPage() {
  return safeGetItem("currentPage") || "home";
}

// сохр активной страницы
function saveCurrentPage(page) {
  safeSetItem("currentPage", page);
}

function checkBackupUsage() {
  return {
    booking: safeGetItem("usedBackupBooking") === "true",
    tournament: safeGetItem("usedBackupTournament") === "true",
  };
}
