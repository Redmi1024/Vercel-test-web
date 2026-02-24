// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化倒计时
    initCountdown();
    
    // 初始化愿望墙
    initWishWall();
    
    // 初始化烟花效果
    initFireworks();
    
    // 初始化音乐控制
    initMusicControl();
    
    // 添加页面加载动画
    animateOnLoad();
});

// 倒计时功能
function initCountdown() {
    // 2026年春节日期（假设为2月1日）
    const springFestival = new Date('2026-02-01T00:00:00');
    
    function updateCountdown() {
        const now = new Date();
        const diff = springFestival - now;
        
        if (diff <= 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            document.querySelector('.countdown-text').textContent = '春节快乐！🎊';
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    // 立即更新一次
    updateCountdown();
    
    // 每秒更新一次
    setInterval(updateCountdown, 1000);
}

// 愿望墙功能
function initWishWall() {
    const wishInput = document.getElementById('wishInput');
    const submitWish = document.getElementById('submitWish');
    const wishWall = document.getElementById('wishWall');
    
    // 预设一些愿望
    const presetWishes = [
        '新年快乐，万事如意！',
        '身体健康，阖家幸福！',
        '工作顺利，步步高升！',
        '财源广进，富贵有余！',
        '心想事成，梦想成真！'
    ];
    
    // 添加预设愿望
    presetWishes.forEach(wish => {
        addWishToWall(wish);
    });
    
    // 提交愿望事件
    submitWish.addEventListener('click', function() {
        const wishText = wishInput.value.trim();
        if (wishText) {
            addWishToWall(wishText);
            wishInput.value = '';
            
            // 触发烟花效果
            createFirework(window.innerWidth / 2, window.innerHeight / 2);
        }
    });
    
    // 回车提交愿望
    wishInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            submitWish.click();
        }
    });
}

// 添加愿望到愿望墙
function addWishToWall(wishText) {
    const wishWall = document.getElementById('wishWall');
    const wishItem = document.createElement('div');
    wishItem.className = 'wish-item';
    wishItem.textContent = wishText;
    
    // 随机颜色
    const colors = [
        'linear-gradient(135deg, rgba(255, 193, 7, 0.8), rgba(255, 152, 0, 0.8))',
        'linear-gradient(135deg, rgba(244, 67, 54, 0.8), rgba(255, 87, 34, 0.8))',
        'linear-gradient(135deg, rgba(156, 39, 176, 0.8), rgba(233, 30, 99, 0.8))',
        'linear-gradient(135deg, rgba(33, 150, 243, 0.8), rgba(3, 169, 244, 0.8))'
    ];
    wishItem.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    wishWall.appendChild(wishItem);
    
    // 限制愿望数量
    if (wishWall.children.length > 20) {
        wishWall.removeChild(wishWall.firstChild);
    }
}

// 烟花效果
function initFireworks() {
    // 点击页面任意位置触发烟花
    document.addEventListener('click', function(e) {
        // 排除按钮和输入框
        if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT') {
            createFirework(e.clientX, e.clientY);
        }
    });
}

// 创建烟花效果
function createFirework(x, y) {
    const fireworks = document.getElementById('fireworks');
    const colors = ['#ff5252', '#ffeb3b', '#4caf50', '#2196f3', '#9c27b0', '#ff9800'];
    
    // 创建多个烟花粒子
    for (let i = 0; i < 30; i++) {
        const firework = document.createElement('div');
        firework.className = 'firework';
        
        // 随机颜色
        firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // 随机方向和距离
        const angle = (Math.PI * 2 * i) / 30;
        const velocity = 50 + Math.random() * 100;
        const xOffset = Math.cos(angle) * velocity;
        const yOffset = Math.sin(angle) * velocity;
        
        firework.style.setProperty('--x', `${xOffset}px`);
        firework.style.setProperty('--y', `${yOffset}px`);
        firework.style.left = `${x}px`;
        firework.style.top = `${y}px`;
        
        fireworks.appendChild(firework);
        
        // 动画结束后移除元素
        setTimeout(() => {
            firework.remove();
        }, 1000);
    }
}

// 音乐控制功能
function initMusicControl() {
    const musicToggle = document.getElementById('musicToggle');
    let isPlaying = false;
    
    // 创建音频元素（这里使用占位符，实际项目中需要替换为真实音频文件）
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmFgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
    audio.loop = true;
    audio.volume = 0.3;
    
    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            audio.pause();
            musicToggle.textContent = '🔇';
        } else {
            audio.play().catch(e => console.log('音频播放失败:', e));
            musicToggle.textContent = '🔊';
        }
        isPlaying = !isPlaying;
    });
}

// 页面加载动画
function animateOnLoad() {
    // 为标题添加打字机效果
    const mainTitle = document.querySelector('.main-title');
    const originalText = mainTitle.textContent;
    mainTitle.textContent = '';
    
    let charIndex = 0;
    function typeWriter() {
        if (charIndex < originalText.length) {
            mainTitle.textContent += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 200);
        }
    }
    
    // 延迟开始打字机效果
    setTimeout(typeWriter, 500);
    
    // 为祝福卡片添加渐入动画
    const blessingCards = document.querySelectorAll('.blessing-card');
    blessingCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 1000 + index * 200);
    });
    
    // 为传统习俗卡片添加渐入动画
    const traditionCards = document.querySelectorAll('.tradition-card');
    traditionCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        }, 2000 + index * 200);
    });
    
    // 自动触发一些烟花效果
    setTimeout(() => {
        createFirework(window.innerWidth * 0.2, window.innerHeight * 0.3);
    }, 3000);
    
    setTimeout(() => {
        createFirework(window.innerWidth * 0.8, window.innerHeight * 0.2);
    }, 4000);
    
    setTimeout(() => {
        createFirework(window.innerWidth * 0.5, window.innerHeight * 0.4);
    }, 5000);
}

// 添加滚动视差效果
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('body::before');
    
    if (parallax) {
        const speed = 0.5;
        parallax.style.transform = `translateY(${scrolled * speed}px)`;
    }
});

// 添加灯笼摇摆动画增强
document.querySelectorAll('.lantern').forEach(lantern => {
    lantern.addEventListener('mouseenter', function() {
        this.style.animationDuration = '1s';
    });
    
    lantern.addEventListener('mouseleave', function() {
        this.style.animationDuration = '3s';
    });
});

// 添加祝福卡片悬停效果增强
document.querySelectorAll('.blessing-card, .tradition-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.05)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// 倒计时数字变化动画
const countdownNumbers = document.querySelectorAll('.time-unit span');
countdownNumbers.forEach(number => {
    let lastValue = number.textContent;
    
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList' || mutation.type === 'characterData') {
                const newValue = number.textContent;
                if (newValue !== lastValue) {
                    number.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        number.style.transform = 'scale(1)';
                    }, 200);
                    lastValue = newValue;
                }
            }
        });
    });
    
    observer.observe(number, { childList: true, characterData: true, subtree: true });
});