// Инициализация Telegram Web App
const tg = window.Telegram.WebApp;
tg.expand(); // Раскрываем на весь экран

// Элементы DOM
const connectButton = document.getElementById('connectButton');
const walletStatus = document.getElementById('walletStatus');
const statsSection = document.getElementById('statsSection');
const actionsSection = document.getElementById('actionsSection');
const battleScreen = document.getElementById('battleScreen');

const nftName = document.getElementById('nftName');
const power = document.getElementById('power');
const speed = document.getElementById('speed');
const wisdom = document.getElementById('wisdom');
const energyValue = document.getElementById('energyValue');
const energyFill = document.getElementById('energyFill');
const level = document.getElementById('level');

// Элементы битвы
const battleBtn = document.getElementById('battleBtn');
const backButton = document.getElementById('backButton');
const playerHp = document.getElementById('playerHp');
const enemyHp = document.getElementById('enemyHp');
const battleLog = document.getElementById('battleLog');
const playerName = document.getElementById('playerName');
const enemyName = document.getElementById('enemyName');

// Состояние игры
let gameState = {
    connected: false,
    energy: 85,
    maxEnergy: 100,
    level: 3,
    nftType: "Nebular Wisp",
    power: 7,
    speed: 9,
    wisdom: 5,
    hp: 100
};

// Примерные враги для битвы
const enemies = [
    { name: "Quantum Phantom", power: 6, speed: 8, wisdom: 7, hp: 90 },
    { name: "Crystal Golem", power: 9, speed: 4, wisdom: 3, hp: 120 },
    { name: "Nano Swarm", power: 5, speed: 10, wisdom: 8, hp: 80 },
    { name: "Dark Matter Beast", power: 8, speed: 6, wisdom: 9, hp: 110 }
];

// Функция обновления интерфейса
function updateUI() {
    // Обновляем статистику
    nftName.textContent = gameState.nftType;
    power.textContent = gameState.power;
    speed.textContent = gameState.speed;
    wisdom.textContent = gameState.wisdom;
    level.textContent = gameState.level;
    
    // Обновляем энергию
    energyValue.textContent = `${gameState.energy}/${gameState.maxEnergy}`;
    energyFill.style.width = `${(gameState.energy / gameState.maxEnergy) * 100}%`;
    
    // Обновляем статус кошелька
    if (gameState.connected) {
        walletStatus.innerHTML = '<i class="fas fa-check-circle"></i> <span>TON Connected</span>';
        walletStatus.style.background = 'rgba(0, 255, 100, 0.1)';
        walletStatus.style.borderColor = '#00ff55';
        connectButton.style.display = 'none';
        statsSection.style.display = 'block';
        actionsSection.style.display = 'block';
    } else {
        walletStatus.innerHTML = '<i class="fas fa-wallet"></i> <span>Connect Wallet</span>';
        walletStatus.style.background = 'rgba(0, 224, 255, 0.1)';
        walletStatus.style.borderColor = '#00e0ff';
        connectButton.style.display = 'flex';
        statsSection.style.display = 'none';
        actionsSection.style.display = 'none';
    }
}

// Функция подключения кошелька (заглушка для демо)
function connectWallet() {
    // В реальном приложении здесь будет TON Connect
    gameState.connected = true;
    updateUI();
    
    // Показываем уведомление
    showNotification('TON Wallet connected successfully!', 'success');
}

// Функция битвы
function startBattle() {
    if (gameState.energy < 20) {
        showNotification('Not enough energy! Wait for recharge.', 'error');
        return;
    }
    
    // Расходуем энергию
    gameState.energy -= 20;
    updateUI();
    
    // Выбираем случайного врага
    const enemy = enemies[Math.floor(Math.random() * enemies.length)];
    let playerHP = 100;
    let enemyHP = enemy.hp;
    
    // Показываем экран битвы
    actionsSection.style.display = 'none';
    battleScreen.style.display = 'block';
    
    // Устанавливаем имена
    playerName.textContent = gameState.nftType;
    enemyName.textContent = enemy.name;
    
    // Очищаем лог
    battleLog.innerHTML = '';
    
    // Функция добавления сообщения в лог
    function addLog(message, type = 'info') {
        const p = document.createElement('p');
        p.textContent = `⚡ ${message}`;
        
        if (type === 'damage') p.style.color = '#ff5555';
        else if (type === 'heal') p.style.color = '#55ff55';
        else if (type === 'special') p.style.color = '#ffaa00';
        
        battleLog.appendChild(p);
        battleLog.scrollTop = battleLog.scrollHeight;
    }
    
    // Симуляция битвы
    addLog('Battle started!');
    addLog(`Your ${gameState.nftType} vs ${enemy.name}`);
    
    let turn = 0;
    const battleInterval = setInterval(() => {
        if (playerHP <= 0 || enemyHP <= 0 || turn > 10) {
            clearInterval(battleInterval);
            
            if (playerHP > enemyHP) {
                addLog('🎉 VICTORY! You won the battle!', 'special');
                gameState.level++;
                showNotification('Level up! +1 Level', 'success');
            } else {
                addLog('💀 DEFEAT! Try again!', 'damage');
            }
            
            addLog('Battle ended.');
            return;
        }
        
        turn++;
        
        // Атака игрока
        const playerDamage = Math.floor(gameState.power * (0.8 + Math.random() * 0.4));
        enemyHP -= playerDamage;
        enemyHp.style.width = `${(enemyHP / enemy.hp) * 100}%`;
        addLog(`${gameState.nftType} attacks for ${playerDamage} damage!`, 'damage');
        
        // Атака врага (с небольшой задержкой)
        setTimeout(() => {
            const enemyDamage = Math.floor(enemy.power * (0.7 + Math.random() * 0.6));
            playerHP -= enemyDamage;
            playerHp.style.width = `${(playerHP / 100) * 100}%`;
            addLog(`${enemy.name} attacks for ${enemyDamage} damage!`, 'damage');
        }, 500);
        
    }, 1000);
}

// Функция показа уведомления
function showNotification(message, type = 'info') {
    // Создаем элемент уведомления
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(0, 255, 100, 0.9)' : 'rgba(255, 50, 50, 0.9)'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 1000;
        font-weight: bold;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Удаляем через 3 секунды
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Добавляем CSS для анимации уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Функция возврата из битвы
function backToMain() {
    battleScreen.style.display = 'none';
    actionsSection.style.display = 'block';
    
    // Сбрасываем HP бары
    playerHp.style.width = '100%';
    enemyHp.style.width = '100%';
}

// Обработчики событий
connectButton.addEventListener('click', connectWallet);
walletStatus.addEventListener('click', connectWallet);

battleBtn.addEventListener('click', () => {
    if (!gameState.connected) {
        showNotification('Please connect wallet first!', 'error');
        return;
    }
    startBattle();
});

backButton.addEventListener('click', backToMain);

// Кнопки действий (заглушки)
document.getElementById('questBtn').addEventListener('click', () => {
    showNotification('Quests coming soon!', 'info');
});

document.getElementById('leaderboardBtn').addEventListener('click', () => {
    showNotification('Leaderboard coming soon!', 'info');
});

document.getElementById('marketBtn').addEventListener('click', () => {
    showNotification('Marketplace coming soon!', 'info');
});

// Инициализация звёздного фона
function initStars() {
    const cosmicBg = document.querySelector('.cosmic-bg');
    
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        if (i % 3 === 0) star.classList.add('small');
        if (i % 7 === 0) star.classList.add('large');
        
        // Случайная позиция
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        // Случайная задержка анимации
        star.style.animationDelay = `${Math.random() * 3}s`;
        
        cosmicBg.appendChild(star);
    }
}

// Запуск при загрузке
document.addEventListener('DOMContentLoaded', () => {
    updateUI();
    initStars();
    
    // Автоматическое восстановление энергии каждую минуту
    setInterval(() => {
        if (gameState.energy < gameState.maxEnergy) {
            gameState.energy++;
            updateUI();
        }
    }, 60000); // 1 минута
    
    console.log('Stellar Echo Mini App loaded!');
});

// Подсказка для пользователя
console.log(`
🚀 Stellar Echo Mini App Ready!
📱 Open in Telegram: t.me/stellarecho_game_bot/stellarecho
🔗 GitHub: luno32
✨ Features:
   - TON Wallet integration (demo)
   - NFT battle simulation
   - Energy system
   - Level progression
`);