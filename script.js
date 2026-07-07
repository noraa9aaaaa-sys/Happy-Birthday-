// script.js
const canvas = document.getElementById('starsCanvas');
const ctx = canvas.getContext('2d');

let width, height;
let stars = [];

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}

class Star {
    constructor() {
        this.reset();
    }
    
    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2.2 + 0.6;
        this.speed = Math.random() * 0.015 + 0.005;
        this.opacity = Math.random() * 0.8 + 0.2;
    }
    
    update() {
        this.opacity += Math.sin(Date.now() * this.speed) * 0.03;
        if (this.opacity < 0.1) this.opacity = 0.1;
        if (this.opacity > 1) this.opacity = 1;
    }
    
    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#a5b4fc';
        ctx.fill();
        ctx.restore();
    }
}

function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
        stars.push(new Star());
    }
}

function animateStars() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    ctx.fillRect(0, 0, width, height);
    
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    
    requestAnimationFrame(animateStars);
}

// Scene management
let currentScene = 1;
const scenes = document.querySelectorAll('.scene');

function showScene(n) {
    scenes.forEach(s => s.classList.remove('active'));
    const scene = document.getElementById(`scene${n}`);
    if (scene) {
        scene.classList.add('active');
    }
    currentScene = n;
}

// Scene 1
function startScene1() {
    const spark = document.getElementById('sparkText');
    const find = document.getElementById('findText');
    
    setTimeout(() => {
        spark.textContent = "Every story begins with a single spark.";
        spark.style.opacity = 1;
    }, 1800);
    
    setTimeout(() => {
        find.textContent = "Find yours.";
        find.style.opacity = 1;
    }, 6500);
    
    setTimeout(() => {
        showScene(2);
    }, 11000);
}

// Scene 2
function initScene2() {
    const star = document.getElementById('chosenStar');
    let clicked = false;
    
    star.addEventListener('click', () => {
        if (clicked) return;
        clicked = true;
        
        star.style.transition = 'all 4s cubic-bezier(0.23, 1, 0.32, 1)';
        star.style.fontSize = '280px';
        star.style.transform = 'scale(8)';
        star.style.opacity = '0';
        
        setTimeout(() => {
            showScene(3);
            startScene3();
        }, 2200);
    });
}
function startAgeTimer() {
    const birthDate = new Date(2007, 6, 8, 0, 0, 0); // 8 July 2007
    const counter = document.getElementById("ageCounter");

    // Создаем HTML один раз
    counter.innerHTML = `
        <span class="age-item"></span><br>
        <span class="age-item"></span><br>
        <span class="age-item"></span><br>
        <span class="age-item"></span><br>
        <span class="age-item"></span><br>
        <span class="age-item"></span>
    `;

    const spans = counter.querySelectorAll(".age-item");

    // Анимация появления
    spans.forEach((span, i) => {
        span.style.opacity = "0";
        span.style.transform = "translateY(20px)";
        span.style.transition = "opacity .8s ease, transform .8s ease";

        setTimeout(() => {
            span.style.opacity = "1";
            span.style.transform = "translateY(0)";
        }, i * 350);
    });

    function update() {
        const now = new Date();

        // Полные годы
        let years = now.getFullYear() - birthDate.getFullYear();
        if (
            now.getMonth() < birthDate.getMonth() ||
            (now.getMonth() === birthDate.getMonth() &&
                now.getDate() < birthDate.getDate())
        ) {
            years--;
        }

        // Полные месяцы
        let months =
            (now.getFullYear() - birthDate.getFullYear()) * 12 +
            (now.getMonth() - birthDate.getMonth());

        if (now.getDate() < birthDate.getDate()) {
            months--;
        }

        const diff = now - birthDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor(diff / (1000 * 60));
        const seconds = Math.floor(diff / 1000);

        spans[0].textContent = `${years} years`;
        spans[1].textContent = `${months.toLocaleString()} months`;
        spans[2].textContent = `${days.toLocaleString()} days`;
        spans[3].textContent = `${hours.toLocaleString()} hours`;
        spans[4].textContent = `${minutes.toLocaleString()} minutes`;
        spans[5].textContent = `${seconds.toLocaleString()} seconds`;
    }

    update();
    setInterval(update, 1000);
}
// Scene 3
function startScene3() {
    const date = document.getElementById('date2007');
    const boy = document.getElementById('boyText');
    const counter = document.getElementById('ageCounter');
    
    setTimeout(() => { date.style.opacity = 1; }, 600);
    
    setTimeout(() => {
        boy.textContent = "A boy opened his eyes for the very first time.";
        boy.style.opacity = 1;
    }, 2200);
    
    setTimeout(() => {
        boy.textContent = "He had no idea...";
    }, 4800);
    
    setTimeout(() => {
        boy.textContent = "how many lives he would touch.";
    }, 7200);

        
    setTimeout(() => {
    boy.style.opacity = 0;

    setTimeout(() => {
        startAgeTimer();
    }, 800);

}, 10500);

setTimeout(() => {
    showScene(4);
    startScene4();
}, 17000);

}
function startScene4() {
    const chapters = document.querySelectorAll('.chapter');
    chapters.forEach((ch, i) => {
        setTimeout(() => {
            ch.style.opacity = 1;
            ch.style.transform = 'translateY(0)';
        }, 1600 + i * 1100);
    });
    
    setTimeout(() => {
        showScene(5);
        startScene5();
    }, 7800);
}

// Scene 5
function startScene5() {
    const maybe = document.getElementById('maybeText');
    const date2026 = document.getElementById('date2026');
    const line = document.getElementById('connectionLine');
    const star1 = document.getElementById('star1');
    const star2 = document.getElementById('star2');
    
    setTimeout(() => {
        maybe.textContent = "Or maybe...";
        maybe.style.opacity = 1;
    }, 900);
    
    setTimeout(() => {
        maybe.textContent = "it wasn't a coincidence.";
    }, 3400);
    
    setTimeout(() => {
        star1.style.transition = 'all 4s ease';
        star1.style.transform = 'scale(1.6)';
        star2.style.transition = 'all 4s ease';
        star2.style.transform = 'scale(1.6)';
        
        line.style.width = '260px';
    }, 6200);
    
    setTimeout(() => {
        date2026.textContent = "May 16, 2026";
        date2026.style.opacity = 1;
    }, 10500);
    
    setTimeout(() => {
        showScene(6);
        startScene6();
    }, 14800);
}

// Scene 6
function startScene6() {
    const since = document.getElementById('sinceText');
    const messagesContainer = document.getElementById('messages');
    const thank = document.getElementById('thankYou');
    
    const phrases = [
        "My days became brighter.",
        "My laughs became louder.",
        "My heart became calmer.",
        "Even when we don't understand each other...",
        "you never stop choosing us."
    ];
    
    setTimeout(() => {
        since.textContent = "Since that day...";
        since.style.opacity = 1;
    }, 600);
    
    phrases.forEach((text, i) => {
        setTimeout(() => {
            const p = document.createElement('p');
            p.textContent = text;
            p.style.opacity = 0;
            p.style.transition = 'opacity 2s';
            messagesContainer.appendChild(p);
            
            setTimeout(() => p.style.opacity = 1, 100);
        }, 2200 + i * 1700);
    });
    
    setTimeout(() => {
        thank.textContent = "Thank you for choosing me every single day.";
        thank.style.opacity = 1;
    }, 13500);
    
    setTimeout(() => {
        showScene('final'); // final scene
    }, 19500);
}

// Easter eggs
let clickCount = 0;
let lastClickTime = 0;
let mouseTrail = [];

document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'b') {
        showEaster('easterBlub');
    }
});

document.addEventListener('click', () => {
    const now = Date.now();
    if (now - lastClickTime < 400) {
        clickCount++;
        if (clickCount >= 5) {
            showEaster('easterZaebalas');
            clickCount = 0;
        }
    } else {
        clickCount = 1;
    }
    lastClickTime = now;
});

function showEaster(id) {
    const el = document.getElementById(id);
    el.style.opacity = 1;
    setTimeout(() => {
        el.style.opacity = 0;
    }, 2200);
}

// Mouse circle easter
let circleTimeout;
document.addEventListener('mousemove', (e) => {
    mouseTrail.push({x: e.clientX, y: e.clientY});
    if (mouseTrail.length > 35) mouseTrail.shift();
    
    if (mouseTrail.length > 25) {
        const first = mouseTrail[0];
        const last = mouseTrail[mouseTrail.length-1];
        const dist = Math.hypot(last.x - first.x, last.y - first.y);
        
        if (dist > 220) {
            clearTimeout(circleTimeout);
            circleTimeout = setTimeout(() => {
                showEaster('easterDude');
                mouseTrail = [];
            }, 300);
        }
    }
});

// Init everything
function init() {
    resizeCanvas();
    createStars(380);
    animateStars();
    
    window.addEventListener('resize', () => {
        resizeCanvas();
        createStars(380);
    });
    
    // Start the journey
    showScene(1);
    startScene1();
    initScene2();
    
    // Keyboard navigation (for testing)
    document.addEventListener('keypress', (e) => {
        if (e.key === 'ArrowRight') {
            let next = currentScene + 1;
            if (next > 6) next = 'final';
            if (next === 7) next = 'final';
            showScene(next);
        }
    });
}

init();