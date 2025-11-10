document.addEventListener('DOMContentLoaded', function() {
    const photoFrame = document.getElementById('photoFrame');
    const music = document.getElementById('birthdayMusic');
    
    // Воспроизведение музыки при загрузке страницы
    music.play().catch(function(error) {
        console.log('Автовоспроизведение заблокировано:', error);
    });
    
    // Показ рамки с фото через 5 секунд
    setTimeout(function() {
        photoFrame.classList.add('show');
        
        // Автоматическое скрытие рамки через 10 секунд
        setTimeout(function() {
            photoFrame.classList.remove('show');
        }, 10000);
        
    }, 5000);
    
    // Добавляем обработчик клика для перезапуска музыки
    document.body.addEventListener('click', function() {
        if (music.paused) {
            music.play();
        }
    });
    
    // Создаем конфетти при загрузке
    createConfetti();
});

function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.opacity = '0.8';
        confetti.style.zIndex = '9999';
        
        document.body.appendChild(confetti);
        
        // Анимация падения
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 0.8 },
            { transform: `translateY(${window.innerHeight + 100}px) rotate(${360 * 3}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.1, 0.2, 0.8, 0.9)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
}