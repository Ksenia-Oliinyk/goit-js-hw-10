'use strict';

export const PREP_TIME = {
  Еспресо: 1000,
  Капучино: 2000,
  Лате: 3000,
  'Флет-вайт': 4000,
  Раф: 5000,
};

export const makeOrder = (delay, shouldResolve) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
};
