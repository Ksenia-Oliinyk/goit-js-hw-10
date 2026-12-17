// Тут пиши JavaScript свого домашнього завдання.
// Додаткові модулі створюй поруч у src/ і імпортуй їх сюди:
//   import { something } from './something.js';

import { PREP_TIME, makeOrder } from './menu';

const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

const addOrderRow = drinkName => {
  const item = document.createElement('li');
  item.classList.add('row-pending');
  item.textContent = `⏳ ${drinkName} · у роботі…`;

  orderLog.append(item);
  return item;
};

form.addEventListener('submit', event => {
  event.preventDefault();

  const formData = new FormData(form);
  const drink = formData.get('drink');
  const state = formData.get('state');

  const row = addOrderRow(drink);

  makeOrder(PREP_TIME[drink], state === 'fulfilled')
    .then(() => {})
    .catch(() => {})
    .finally(() => {});
});
