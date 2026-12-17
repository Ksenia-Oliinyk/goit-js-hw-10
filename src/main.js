// Тут пиши JavaScript свого домашнього завдання.
// Додаткові модулі створюй поруч у src/ і імпортуй їх сюди:
//   import { something } from './something.js';

import { PREP_TIME } from './menu';

const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

const addOrderRow = drinkName => {
  const item = document.createElement('li');
  item.classList.add('row-pending');
  item.textContent = `⏳ ${drinkName} · у роботі…`;

  orderLog.append(item);
  return item;
};
