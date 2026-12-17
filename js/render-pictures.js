const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content;

//Cоздание одного DOM элемента фотографии
const createPictureElement = ({ url, description, likes, comments, id }) => {
  const pictureElement = pictureTemplate.cloneNode(true).firstElementChild;

  //находим элементы внутри клона
  const img = pictureElement.querySelector('.picture__img');
  const likesBlock = pictureElement.querySelector('.picture__likes');
  const commentsBlock = pictureElement.querySelector('.picture__comments');

  img.src = url;
  img.alt = description;
  likesBlock.textContent = likes;
  commentsBlock.textContent = comments.length;

  pictureElement.dataset.id = id;

  return pictureElement;
};

// Функция для отрисовки всех фотографий
const renderPictures = (photos) => {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    const pictureElement = createPictureElement(photo);
    fragment.appendChild(pictureElement);
  });

  picturesContainer.appendChild(fragment);
};

// Функция удаляет все миниатюры из контейнера
// Используется при переключении фильтра, чтобы нарисовать новые
const clearPictures = () => {
  const pictures = picturesContainer.querySelectorAll('.picture');
  pictures.forEach((picture) => picture.remove());
};

export { renderPictures, clearPictures};
