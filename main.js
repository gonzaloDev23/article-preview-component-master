const shareBtn = document.querySelector('.card-content-button');
const socialIcons = document.querySelector('.card-content-social-icons');
const path = document.querySelector('path');

shareBtn.addEventListener('click', ()=>{
    socialIcons.classList.toggle('show');
    shareBtn.classList.toggle('card-content-button-show');
    shareBtn.classList.toggle('rotate');
    path.classList.toggle('card-content-button-path-show');
});