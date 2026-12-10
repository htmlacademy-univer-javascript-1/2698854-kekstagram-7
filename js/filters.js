// Модуль отвечает за фильтрацию фотографий:
// - По умолчанию (порядок с сервера)
// - Случайные (10 неповторяющихся)
// - Обсуждаемые (по убыванию количества комментариев)

import { renderPictures, clearPictures } from './render-pictures.js';

//Константы
const DEBOUNCE_DELAY = 500;

// Функция debounce из курса
const debounce = (callback, timeoutDelay = DEBOUNCE_DELAY) => {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
};


// Фильтр По умолчанию — порядок с сервера
const getDefaultPhotos = (photos) => photos;

// Фильтр Случайные — 10 неповторяющихся фотографий
const getRandomPhotos = (photos) => {
  const shuffled = [...photos];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return shuffled.slice(0, 10);
};

// фильтр Обсуждаемые — сортировка по убыванию количества комментариев
const getDiscussedPhotos = (photos) =>
  [...photos].sort((a, b) => b.comments.length - a.comments.length);

// Словарь фильтров
const FILTERS = {
  'filter-default': getDefaultPhotos,
  'filter-random': getRandomPhotos,
  'filter-discussed': getDiscussedPhotos,
};

const setActiveButton = (activeButton) => {
  const buttons = document.querySelectorAll('.img-filters__button');
  buttons.forEach((button) => button.classList.remove('img-filters__button--active'));
  activeButton.classList.add('img-filters__button--active');
};

//функция перерисовки
const applyFilter = (photos, filterId) => {
  const filterFn = FILTERS[filterId];

  if (!filterFn) {
    return;
  }

  clearPictures();

  const filteredPhotos = filterFn(photos);

  renderPictures(filteredPhotos);
};

//Инициализация фильтров
const initFilters = (photos) => {
  const filtersBlock = document.querySelector('.img-filters');

  filtersBlock.classList.remove('img-filters--inactive');

  filtersBlock.addEventListener('click', (event) => {
    const filterButton = event.target.closest('.img-filters__button');

    if (!filterButton) {
      return;
    }

    if (filterButton.classList.contains('img-filters__button--active')) {
      return;
    }

    setActiveButton(filterButton);

    const debouncedApply = debounce(() => {
      applyFilter(photos, filterButton.id);
    });
    debouncedApply();
  });
};

export { initFilters };
