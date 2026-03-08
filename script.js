// ======= Background Stars =======
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

let stars = [];
for(let i=0;i<200;i++){
    stars.push({
        x:Math.random()*w,
        y:Math.random()*h,
        r:Math.random()*1.2,
        d:Math.random()
    });
}

function drawStars(){
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='white';
    ctx.shadowBlur=2;
    ctx.shadowColor='white';
    for(let i=0;i<stars.length;i++){
        let s=stars[i];
        ctx.beginPath();
        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fill();
    }
}
function animateStars(){
    for(let i=0;i<stars.length;i++){
        let s=stars[i];
        s.y += 0.5*s.d;
        if(s.y>h){s.y=0;s.x=Math.random()*w;}
    }
    drawStars();
    requestAnimationFrame(animateStars);
}
animateStars();
window.addEventListener('resize',()=>{
    w=canvas.width=window.innerWidth;
    h=canvas.height=window.innerHeight;
});

// ======= Slideshow =======
let slides = document.querySelectorAll('.slideshow img');
let current=0;
slides[current].classList.add('active');

document.getElementById('next').onclick = ()=>{
    slides[current].classList.remove('active');
    current = (current+1)%slides.length;
    slides[current].classList.add('active');
};
document.getElementById('prev').onclick = ()=>{
    slides[current].classList.remove('active');
    current = (current-1+slides.length)%slides.length;
    slides[current].classList.add('active');
};

// Auto Slide
setInterval(()=>{
    slides[current].classList.remove('active');
    current = (current+1)%slides.length;
    slides[current].classList.add('active');
},5000);

// ======= Music Control =======
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
window.onload = ()=>music.play();
musicBtn.onclick = ()=>{
    if(music.paused){music.play(); musicBtn.textContent='⏸️';}
    else{music.pause(); musicBtn.textContent='▶️';}
};