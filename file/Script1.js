function eduShow(panel){
    const tabs=document.querySelectorAll('.edu-tab');
    document.getElementById('edu-panel').style.display=panel=='edu'?'block':'none';
    if(panel==='edu'){
        document.getElementById('edu-panel').style.display='block';
    }
    else{
        document.getElementById('edu-panel').style.display='none';
    }
    document.getElementById('certi-panel').style.display=panel==='certi'?'block':'none';
    tabs[0].classList.toggle('active',panel==='edu');
    tabs[1].classList.toggle('active',panel==='certi');;
   
}
gsap.registerPlugin(ScrollTrigger);

gsap.set(".about-left",{x:-100, opacity:0});

 function HomeToSpan(){

 document.querySelectorAll(".Home")
 .forEach(function(elem){
    let spanParent=document.createElement("span");
     let spanChild=document.createElement("span");

     spanParent.classList.add("parent");
     spanChild.classList.add("child");

     spanChild.innerHTML=elem.innerHTML;
     spanParent.appendChild (spanChild);

     elem.innerHTML="";
     elem.appendChild(spanParent);
 })
}
HomeToSpan();

var tl= gsap.timeline();

tl
.from(".Home .child",{
    y:"100%",
    opacity:1,
    scale:1.1,
    filter:"blur(10px)",
    duration: 1.2,
    stagger:0.06,
    ease:"power4.out"
})
.from("#profile",{
    scale:0.5,
    opacity:0,
    duration:1,
    ease:"back.out(0.7)"
})
.to("#profile img",{
    opacity:1,
    scale:1,
    filter:"blur(0px)",
    duration:3,
    ease:"power3.out"
},"<")
.to({},{ duration:0.4})
.to("#loader",{
    opacity:0.5,
    y:"-100%",
    scale:0.9,
    duration:1  
})
.from(".loader-title",{
    y:80, 
    opacity:0.5,
    duration:1.2,
    ease:"power4.out",
    delay:"0.3"
})
tl.to("#loader", {display:"none"})
.then(()=>{
    gsap.to(".about-left",{
    x:0,
    duration:1,
    opacity:1,
    ease:"power3.out",
    delay:0.2,
    scrollTrigger:{
        trigger:"#about",
        start:"top 85%",
        once:true,
    }
});
})

gsap.from(".about-card",{
    y:80,
    duration:1,
    stagger:0.2,
    opacity:0,
    //delay:1.4,
    scrollTrigger:{
        trigger:"#about",
        start:"top 85%",
    }
});
gsap.from(".about-tags",{
    y:80,
    duration:1,
    stagger:0.2,
    opacity:0,
   // delay:1.7,
    ease:"power3.out",
    scrollTrigger:{
        trigger:"#about",
        start:"top 85%",
    }
});
// gsap.from(".about-left",{
//     x:-100,
//     opacity:0,
//     duration:1,
//     ease:"power3.out",
//     scrollTrigger:{
//         trigger:"#about",
//         start:"top 90%",
//     }
// })
gsap.from(".about-card",{
    y:100,
    opacity:0,
    duration:1,
    stagger:0.2,
  //  delay:1.7,
    ease:"power3.out",
    scrollTrigger:{
        trigger:"#about",
        start:"top 85%",
    }
})
const coreSkills=[
  { name: 'JavaScript', pct: 90, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'HTML5',      pct: 95, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS3',       pct: 92, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'Java',       pct: 75, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { name: 'React',      pct: 88, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Node.js',    pct: 72, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'Python',     pct: 70, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'MySQL',      pct: 65, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'AWS',        pct: 60, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'Git',        pct: 85, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
   { name: 'MongoDB',   pct:70, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
   { name: 'Express.js', pct:80, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg', inv: true },
];
const allSkills=[
  { name: 'JavaScript', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'React',      img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'HTML5',      img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'CSS3',       img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { name: 'Node.js',    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'Python',     img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'MySQL',      img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'MongoDB',    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
  { name: 'Git',        img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { name: 'GitHub',     img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg', inv: true },
  { name: 'AWS', pct: 60, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'Figma',      img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
  { name: 'Firebase',   img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg' },
  { name: 'Linux',      img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
  { name: 'Express.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg', inv: true },
  { name: 'Next.js',    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg', inv: true },
  { name: 'VS Code',    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
  { name: 'Postman',    img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
  { name: 'Java', pct: 75, img: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' }

];

const circ= 2* Math.PI * 35;

const grid= document.getElementById('ringsGrid');
{
    coreSkills.forEach((s, i)=>{
        grid.innerHTML += `
        <div class="ring-item" style="Animation-delay:${i*0.07}s">
        <div class="ring-wrap">
        <svg viewBox="0 0 84 84" width="84"  height="84">
        <defs>
        <linearGradient id="cg" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#006cff"/>
        <stop offset="100%" stop-color="#0072ff"/>
        </linearGradient>
        </defs>
        <circle class="ring-bg" cy="42" cx="42" r="35"/>
        <circle class="ring-fill" cy="42" cx="42" r="35" data-pct="${s.pct}"/>
        </svg>
        <img src="${s.img}" alt="${s.name}">
        </div>  
    <span class="ring-name">${s.name}</span>
    <span class="ring-pct">${s.pct}%</span>
        </div> `;
    });
setTimeout(() => {
  document.querySelectorAll('.ring-fill').forEach(el => {
    const offset = circ - (parseInt(el.dataset.pct) / 100) * circ;
    el.style.strokeDashoffset = offset;
  });
}, 400);
function makeCard(s){
    const st=s.inv ? 'filter:invert(1) brightness(2)':'';
    return `<div class="mk-card"><img src="${s.img}" alt="${s.img}" style="${st}"><span>${s.name}</span></div>`;
}
function fillRow(id, items){
    const el=document.getElementById(id);
    el.innerHTML=[...items,...items].map(makeCard).join('');
}
const t=Math.ceil(allSkills.length/3) 
fillRow('row1',allSkills.slice(0, t + 2));
fillRow('row2',allSkills.slice(t - 1, t * 2 + 1));
fillRow('row3',allSkills.slice(t * 2 -1))};

