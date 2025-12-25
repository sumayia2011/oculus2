// 'use strict';
//
// const tabItem = document.querySelectorAll('.tabs-btn__item');
// const tabContent = document.querySelectorAll('.tabs__content-item');
//
//
// tabItem.forEach(function(element){
//     element.addEventListener('click',open);
// });
//
//
// function open(evt){
//     const tabTarget = evt.currentTarget;
//     const button = tabTarget.dataset.button;
//
//     tabItem.forEach(function(item){
//         item.classList.remove('tabs-btn__item--active');
//     });
//
//     tabContent.forEach(function(item){
//         item.classList.remove('tabs__content-item-active');
//     });
//
//     tabTarget.classList.add('tabs-btn__item--active');
//     document.querySelector(`#${button}`).classList.add('tabs__content-item-active') ;
// }

const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');
menuBtn.addEventListener('click',()=>{
    menu.classList.toggle('menu--active');
});

