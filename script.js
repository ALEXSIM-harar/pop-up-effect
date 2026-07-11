'use strict';
const showModal = document.querySelectorAll('.show-modal');
const overlay = document.querySelector('.overlay');
const closebut = document.querySelector('.close-modal');
const modal = document.querySelector('.modal');
//////////////////////////////////////////////////////
const opening = () => {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};
/////////////////////////////////////////////////////
const closing = () => {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};
//////////////////////////////////////////////////////////
showModal.forEach(el => {
  el.addEventListener('click', opening);
});
overlay.addEventListener('click', closing);
closebut.addEventListener('click', closing);

document.addEventListener('keydown', e => {
  if (e.key == 'Escape') {
    closing();
  }
});
console.log('hi theri');
console.log('it is logged from the second branch');
