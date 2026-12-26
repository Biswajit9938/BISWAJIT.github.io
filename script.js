const loader=document.getElementById('loader');
window.addEventListener('load',()=>setTimeout(()=>loader.classList.add('done'),450));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const card=document.getElementById('tilt-card'),portrait=card.querySelector('.portrait-frame');
if(matchMedia('(pointer:fine)').matches){
 card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;portrait.style.transform=`rotateY(${-10+x*13}deg) rotateX(${2-y*10}deg) translateZ(10px)`});
 card.addEventListener('mouseleave',()=>portrait.style.transform='rotateY(-10deg) rotateX(2deg)');
}
const sections=[...document.querySelectorAll('main section[id]')],links=[...document.querySelectorAll('.nav a')];
const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id))}}),{rootMargin:'-45% 0px -45% 0px'});
sections.forEach(section=>activeObserver.observe(section));
