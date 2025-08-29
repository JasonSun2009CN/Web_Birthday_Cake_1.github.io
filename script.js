document.addEventListener('DOMContentLoaded', function() {
    // 读取名字和祝福语文件
    fetch('birthday-name.txt')
        .then(response => response.text())
        .then(name => {
            // 直接显示名字，不使用打字机效果
            document.getElementById('birthday-name').textContent = name.trim();
        })
        .catch(error => {
            console.error('无法加载名字:', error);
            document.getElementById('birthday-name').textContent = '亲爱的朋友';
        });

    fetch('birthday-message.txt')
        .then(response => response.text())
        .then(message => {
            // 直接显示祝福语，不使用打字机效果
            document.getElementById('birthday-message').textContent = message.trim();
        })
        .catch(error => {
            console.error('无法加载祝福语:', error);
            document.getElementById('birthday-message').textContent = '祝你生日快乐！';
        });

    // 创建彩色纸屑效果
    createConfetti();
    
    // 添加3D效果
    add3DEffect();
});

// 打字机效果
function typeWriterEffect(element, text, i, speed) {
    if (i === 0) {
        element.textContent = '';
    }
    if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(() => typeWriterEffect(element, text, i, speed), speed);
    }
}

// 添加3D效果
function add3DEffect() {
    const cake = document.querySelector('.cake');
    document.addEventListener('mousemove', function(e) {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        cake.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });
}

function createConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    const colors = ['#f39c12', '#e74c3c', '#3498db', '#2ecc71', '#9b59b6'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // 随机位置、颜色和大小
        const size = Math.random() * 10 + 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.backgroundColor = color;
        confetti.style.left = `${Math.random() * 100}%`;
        
        // 随机动画持续时间和延迟
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 5;
        
        confetti.style.animation = `fall ${duration}s linear ${delay}s infinite`;
        
        confettiContainer.appendChild(confetti);
    }
}

// 添加蛋糕动画
document.addEventListener('DOMContentLoaded', function() {
    const cake = document.querySelector('.cake');
    
    cake.addEventListener('click', function() {
        cake.style.animation = 'bounce 0.5s';
        setTimeout(() => {
            cake.style.animation = '';
        }, 500);
    });
});

// 添加弹跳动画
const style = document.createElement('style');
style.textContent = `
@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
}
`;
document.head.appendChild(style);