// Модуль отвечает за фильтрацию фотографий:
// - По умолчанию (порядок с сервера)
// - Случайные (10 неповторяющихся)
// - Обсуждаемые (по убыванию количества комментариев)

import { renderPictures, clearPictures } from './render-pictures.js';

//Константы
const filterButtons = document.querySelectorAll('.img-filters__button');
const DEBOUNCE_DELAY = 500;
const RANDOM_PHOTOS_COUNT = 10;

// Функция debounce из курса
const debounce = (callback, timeoutDelay = DEBOUNCE_DELAY) => {
  let timeoutId;
  return (...parameters) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, parameters), timeoutDelay);
  };
};


// Фильтр По умолчанию — порядок с сервера
const getDefaultPhotos = (photos) => photos;

// Фильтр Случайные — 10 неповторяющихся фотографий
const getRandomPhotos = (photos) => {
  const shuffledPhotos = [...photos];
  for (let i = shuffledPhotos.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffledPhotos[i], shuffledPhotos[randomIndex]] = [shuffledPhotos[randomIndex], shuffledPhotos[i]];
  }
  return shuffledPhotos.slice(0, RANDOM_PHOTOS_COUNT);
};

// фильтр Обсуждаемые — сортировка по убыванию количества комментариев
const getDiscussedPhotos = (photos) =>
  [...photos].sort((firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length);

// Словарь фильтров
const FILTERS = {
  'filter-default': getDefaultPhotos,
  'filter-random': getRandomPhotos,
  'filter-discussed': getDiscussedPhotos,
};

const setActiveButton = (activeButton) => {
  filterButtons.forEach((button) => button.classList.remove('img-filters__button--active'));
  activeButton.classList.add('img-filters__button--active');
};

const applyFilter = (photos, filterId) => {
  const filterFunction = FILTERS[filterId];
  if (!filterFunction) {
    return;
  }
  clearPictures();
  const filteredPhotos = filterFunction(photos);
  renderPictures(filteredPhotos);
};

const initFilters = (photos) => {
  const filtersBlock = document.querySelector('.img-filters');
  filtersBlock.classList.remove('img-filters--inactive');

  //debounce создается один раз вне обработчика
  const debouncedApply = debounce((filterId) => {
    applyFilter(photos, filterId);
  });

  filtersBlock.addEventListener('click', (event) => {
    const filterButton = event.target.closest('.img-filters__button');
    if (!filterButton) {
      return;
    }
    if (filterButton.classList.contains('img-filters__button--active')) {
      return;
    }
    setActiveButton(filterButton);

    debouncedApply(filterButton.id);
  });
};

export { initFilters };
