
// Add the published Google Form URL below when it is ready.
const TDG_GOOGLE_FORM_URL = "";
document.querySelectorAll('[data-form-link]').forEach(link=>{
  link.addEventListener('click',event=>{
    event.preventDefault();
    if(TDG_GOOGLE_FORM_URL){window.location.href=TDG_GOOGLE_FORM_URL;}
    else{alert('The TDG connection form will be available soon.');}
  });
});
const menuButton=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
