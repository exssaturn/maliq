import {languageOrDefault} from './locale.mjs';import {criticalCopy} from './critical-copy.mjs';
let language='en',sound=true;try{language=languageOrDefault(localStorage.getItem('maliq-language'));sound=localStorage.getItem('maliq-sound')!=='off';}catch{}
const ui=criticalCopy[language],root=document.querySelector('#main');
document.documentElement.lang=language==='bm'?'ms':'en';root.firstElementChild.textContent=ui.loadingQuiz;
document.querySelector('.skip').textContent=ui.skip;document.querySelector('.preview').textContent=ui.preview;
document.querySelector('#sound').textContent=sound?ui.soundOn:ui.soundOff;document.querySelector('#sound').setAttribute('aria-pressed',String(sound));
document.querySelectorAll('[data-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===language)));
document.querySelector('.site-footer').children[0].textContent=ui.bandLine;document.querySelector('.site-footer').children[1].textContent=ui.disclaimer;document.title=ui.eyebrow+' — '+ui.artist;
function showError(){root.replaceChildren();const section=document.createElement('section');section.className='question';const h=document.createElement('h1');h.textContent=ui.loadErrorHeading;const p=document.createElement('p');p.textContent=ui.loadError;const link=document.createElement('a');link.className='button';link.href='./';link.textContent=ui.reload;section.append(h,p,link);root.append(section);}
window.addEventListener('quiz-load-error',showError);try{await import('./app.mjs');}catch{showError();}
