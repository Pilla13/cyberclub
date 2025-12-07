function initGamesCarousel() {
    const gamesTrack = document.getElementById('games-track');
    const gamesPrev = document.getElementById('games-prev');
    const gamesNext = document.getElementById('games-next');
    const gamesProgress = document.getElementById('games-progress');
    const gamesPosition = document.getElementById('games-position');
    const gamesTotal = document.getElementById('games-total');
    const categoryFilters = document.querySelectorAll('.category-filter');
    
    if (!gamesTrack) return;
    
    const gameItems = gamesTrack.querySelectorAll('.game-item');
    const totalGames = gameItems.length;
    let currentPosition = 0;
    let visibleGames = 4;
    
    // общее количество игр
    if (gamesTotal) {
        gamesTotal.textContent = totalGames;
    }
    
    function updateVisibleGames() {
        if (window.innerWidth < 576) {
            visibleGames = 1;
        } else if (window.innerWidth < 768) {
            visibleGames = 1;
        } else if (window.innerWidth < 992) {
            visibleGames = 2;
        } else if (window.innerWidth < 1200) {
            visibleGames = 3;
        } else {
            visibleGames = 4;
        }
        updateProgress();
    }
    
    // обнова прогресс бара и позиции
    function updateProgress() {
        const maxScroll = Math.max(0, totalGames - visibleGames);
        const progress = maxScroll > 0 ? (currentPosition / maxScroll) * 100 : 0;
        
        if (gamesProgress) {
            gamesProgress.style.width = `${progress}%`;
        }
        
        if (gamesPosition) {
            const start = currentPosition + 1;
            const end = Math.min(currentPosition + visibleGames, totalGames);
            gamesPosition.textContent = `${start}-${end}`;
        }
        
        // блок кнопок в крайних положениях
        if (gamesPrev) {
            gamesPrev.disabled = currentPosition === 0;
            gamesPrev.style.opacity = currentPosition === 0 ? '0.5' : '1';
        }
        
        if (gamesNext) {
            gamesNext.disabled = currentPosition >= maxScroll;
            gamesNext.style.opacity = currentPosition >= maxScroll ? '0.5' : '1';
        }
        
        // сохранені позицию в локал стор
        try {
            localStorage.setItem('gamesCarouselPosition', currentPosition);
        } catch (error) {
            console.log('LocalStorage недоступен в этом режиме просмотра');
        }
    }
    
    // прокрутка к пред играм
    function scrollPrev() {
        if (currentPosition > 0) {
            currentPosition--;
            const gameWidth = gameItems[0]?.offsetWidth || 300;
            const gap = 20;
            gamesTrack.scrollLeft = currentPosition * (gameWidth + gap);
            updateProgress();
        }
    }
    
    // прокуртка к след играм
    function scrollNext() {
        const maxScroll = Math.max(0, totalGames - visibleGames);
        if (currentPosition < maxScroll) {
            currentPosition++;
            const gameWidth = gameItems[0]?.offsetWidth || 300;
            const gap = 20;
            gamesTrack.scrollLeft = currentPosition * (gameWidth + gap);
            updateProgress();
        }
    }
    
    // фильтр игр по категориям
    function filterGames(category) {
        categoryFilters.forEach(filter => filter.classList.remove('active'));
        
        if (event && event.target) {
            event.target.classList.add('active');
        }
        
        // показываем/скрываем игры в зависимости от категории
        gameItems.forEach(game => {
            const gameGenreElement = game.querySelector('.game-genre');
            if (!gameGenreElement) {
                game.style.display = 'block';
                return;
            }
            
            const gameGenre = gameGenreElement.textContent.toLowerCase();
            
            if (category === 'all') {
                game.style.display = 'block';
            } else if (category === 'fps' && (gameGenre === 'fps' || gameGenre === 'action')) {
                game.style.display = 'block';
            } else if (category === 'moba' && gameGenre === 'moba') {
                game.style.display = 'block';
            } else if (category === 'sports' && gameGenre === 'sports') {
                game.style.display = 'block';
            } else if (category === 'rpg' && gameGenre === 'rpg') {
                game.style.display = 'block';
            } else if (category === 'strategy' && (gameGenre === 'strategy' || gameGenre === 'moba')) {
                game.style.display = 'block';
            } else {
                game.style.display = 'none';
            }
        });
        
        // сброс позиции карусели
        currentPosition = 0;
        if (gamesTrack) {
            gamesTrack.scrollLeft = 0;
        }
        updateProgress();
        
        // сохр выбранную категорию в локал
        try {
            localStorage.setItem('gamesCategory', category);
        } catch (error) {
            console.log('LocalStorage недоступен в этом режиме просмотра');
        }
    }
    
    // обраб событий для кнопок навигации
    if (gamesPrev) {
        gamesPrev.addEventListener('click', scrollPrev);
    }
    
    if (gamesNext) {
        gamesNext.addEventListener('click', scrollNext);
    }
    
    // обраб для фильтров категорий
    categoryFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterGames(category);
        });
    });
    
    // обраб прокрутки колесом мыши
    if (gamesTrack) {
        gamesTrack.addEventListener('wheel', function(e) {
            e.preventDefault();
            gamesTrack.scrollLeft += e.deltaY * 2;
            
            // обновление позиции после прокрутки
            setTimeout(() => {
                const gameWidth = gameItems[0]?.offsetWidth || 300;
                const gap = 20;
                currentPosition = Math.round(gamesTrack.scrollLeft / (gameWidth + gap));
                updateProgress();
            }, 100);
        });
    }
    
    // восстанавливаем состояние из LocalStorage
    function restoreState() {
    currentPosition = 0;
    if (gamesTrack) {
        gamesTrack.scrollLeft = 0;
    }
    
    // уст фильтр "все игры" по умол
    const allFilter = document.querySelector('.category-filter[data-category="all"]');
    if (allFilter) {
        allFilter.classList.add('active');
    }
    
    updateProgress();
}
    
    // иниц
    window.addEventListener('load', () => {
        updateVisibleGames();
        restoreState();
        
    });
    
    window.addEventListener('resize', updateVisibleGames);
    
    // иниц при загрузке DOM
    updateVisibleGames();
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initGamesCarousel };
}