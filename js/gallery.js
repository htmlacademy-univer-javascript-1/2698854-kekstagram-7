import { openBigPicture } from './big-picture.js';

// Функция инициализирует галерею и настраивает делегирование событий
const initGallery = (photos) => {
  const picturesContainer = document.querySelector('.pictures');

  picturesContainer.addEventListener('click', (event) => {
    const pictureElement = event.target.closest('.picture');
    if (!pictureElement) {
      return;
    }
    event.preventDefault();

    //теперь ищет по id а не по индексу
    const photoId = Number(pictureElement.dataset.id);
    const photo = photos.find((p) => p.id === photoId);

    if (photo) {
      openBigPicture(photo);
    }
  });
};

export { initGallery };
