// Модуль отвечает за отображение полноразмерного окна фотографии

//Константы
const COMMENTS_PER_PAGE = 5;

//Элементы DOM
const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImg = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const socialCommentsElement = bigPictureElement.querySelector('.social__comments');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const socialCommentCountElement = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderButton = bigPictureElement.querySelector('.comments-loader');
const closeButtonElement = bigPictureElement.querySelector('.big-picture__cancel');
const socialCommentShownCount = bigPictureElement.querySelector('.social__comment-shown-count');
const socialCommentTotalCount = bigPictureElement.querySelector('.social__comment-total-count');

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
  socialCommentsElement.innerHTML = '';
};

// Обновление счётчика комментариев
const updateCommentCounter = () => {
  socialCommentShownCount.textContent = shownCommentsCount;
  socialCommentTotalCount.textContent = currentComments.length;
};

// Отрисовка следующей порции комментариев
const onCommentsLoaderClick = () => {
  const endIndex = Math.min(shownCommentsCount + COMMENTS_PER_PAGE, currentComments.length);
  const fragment = document.createDocumentFragment();

  currentComments
    .slice(shownCommentsCount, endIndex)
    .forEach((comment) => {
      const commentElement = createCommentElement(comment);
      fragment.appendChild(commentElement);
    });

  socialCommentsElement.appendChild(fragment);
  shownCommentsCount = endIndex;
  updateCommentCounter();

  if (shownCommentsCount >= currentComments.length) {
    commentsLoaderButton.classList.add('hidden');
  }
};

function onEscKeyDown(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeBigPicture();
  }
}

// Открытие полноразмерного окна
const openBigPicture = (photo) => {
  bigPictureImg.src = photo.url;
  bigPictureImg.alt = photo.description;
  likesCountElement.textContent = photo.likes;
  socialCaptionElement.textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = 0;
  clearComments();

  socialCommentCountElement.classList.remove('hidden');
  commentsLoaderButton.classList.remove('hidden');
  onCommentsLoaderClick();

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeyDown);
};

//Закрытие полноразмерного окна
function closeBigPicture() {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onEscKeyDown);
}

//Обработчики событий
closeButtonElement.addEventListener('click', closeBigPicture);
commentsLoaderButton.addEventListener('click', onCommentsLoaderClick);

export { openBigPicture };
