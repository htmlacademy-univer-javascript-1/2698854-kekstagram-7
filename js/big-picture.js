// Модуль отвечает за отображение полноразмерного окна фотографии

//Константы
const COMMENTS_PER_PAGE = 5;

//Элементы DOM
const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const socialCommentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

// Шаблон одного комментария из HTML
const commentTemplate = document.querySelector('#social__comment').content;

//Состояние
let currentComments = [];
let shownCommentsCount = 0;

//Создание элемента комментария
const createCommentElement = ({ avatar, name, message }) => {
  const commentElement = commentTemplate.cloneNode(true);
  const img = commentElement.querySelector('.social__picture');
  const text = commentElement.querySelector('.social__text');
  img.src = avatar;
  img.alt = name;
  text.textContent = message;
  return commentElement;
};

// Очистка контейнера комментариев перед новой отрисовкой
const clearComments = () => {
  socialComments.innerHTML = '';
};

// Обновление счётчика комментариев
const updateCommentCounter = () => {
  const shownSpan = socialCommentCount.querySelector('.social__comment-shown-count');
  const totalSpan = socialCommentCount.querySelector('.social__comment-total-count');
  shownSpan.textContent = shownCommentsCount;
  totalSpan.textContent = currentComments.length;
};

// Отрисовка следующей порции комментариев
const renderNextComments = () => {
  const endIndex = Math.min(shownCommentsCount + COMMENTS_PER_PAGE, currentComments.length);
  const fragment = document.createDocumentFragment();

  currentComments
    .slice(shownCommentsCount, endIndex)
    .forEach((comment) => {
      const commentElement = createCommentElement(comment);
      fragment.appendChild(commentElement);
    });

  socialComments.appendChild(fragment);
  shownCommentsCount = endIndex;
  updateCommentCounter();

  if (shownCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  }
};

// Открытие полноразмерного окна
const openBigPicture = (photo) => {
  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;
  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = 0;
  clearComments();
  renderNextComments();

  socialCommentCount.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  if (shownCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  }

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

//Закрытие полноразмерного окна
const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

//Обработчики событий
closeButton.addEventListener('click', closeBigPicture);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeBigPicture();
  }
});

commentsLoader.addEventListener('click', renderNextComments);

export { openBigPicture };
