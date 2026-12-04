// Модуль отвечает за работу с формой загрузки изображения:
// открытие/закрытие, сброс полей и валидацию через Pristine
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';
import { resetEditor } from './image-editor.js';

//Элементы формы
const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const uploadCancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsField = uploadForm.querySelector('.text__hashtags');
const descriptionField = uploadForm.querySelector('.text__description');
const previewImage = document.querySelector('.img-upload__preview img');
const effectPreviews = document.querySelectorAll('.effects__preview');

// Переменная для хранения URL выбранного файла
let currentObjectUrl = null;

//Константы для валидации
const MAX_HASHTAGS_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;

//Функции валидации
const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtagFormat = (value) =>
  getHashtags(value).every((tag) => HASHTAG_REGEXP.test(tag));

const validateHashtagCount = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS_COUNT;

const validateHashtagUnique = (value) => {
  const tags = getHashtags(value).map((tag) => tag.toLowerCase());
  return new Set(tags).size === tags.length;
};

const validateComment = (value) => value.length <= MAX_COMMENT_LENGTH;

//Инициализация Pristine
const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
});

pristine.addValidator(hashtagsField, validateHashtagFormat, 'Невалидный хэштег');
pristine.addValidator(hashtagsField, validateHashtagCount, `Нельзя указать больше ${MAX_HASHTAGS_COUNT} хэштегов`);
pristine.addValidator(hashtagsField, validateHashtagUnique, 'Хэштеги не должны повторяться');
pristine.addValidator(descriptionField, validateComment, `Длина комментария не может составлять больше ${MAX_COMMENT_LENGTH} символов`);

//Открытие формы
const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  // Сбрасываем масштаб и эффекты при открытии (исправляет тест 2.2)
  resetEditor();
};

//Закрытие формы
const closeUploadForm = () => {
  uploadForm.reset();
  uploadInput.value = '';
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  // Сбрасываем ошибки Pristine
  pristine.reset();

  // Освобождаем память от временной ссылки на файл
  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = null;
  }

  resetEditor();
};

//Обработчик Esc
const onEscKeyDown = (event) => {
  if (event.key === 'Escape' && !uploadOverlay.classList.contains('hidden')) {
    //Если на странице есть открытое сообщение — не трогаем форму
    if (document.querySelector('.success, .error, .data-error')) {
      return;
    }
    closeUploadForm();
  }
};

//блокировка Esc внутри полей ввода
const blockEsc = (event) => {
  if (event.key === 'Escape') {
    event.stopPropagation();
  }
};

//Подстановка выбранного фото в превью
const updatePreview = () => {
  const file = uploadInput.files[0];

  if (!file) {
    return;
  }

  if (currentObjectUrl) {
    URL.revokeObjectURL(currentObjectUrl);
  }

  currentObjectUrl = URL.createObjectURL(file);

  previewImage.src = currentObjectUrl;

  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url('${currentObjectUrl}')`;
  });
};

// === Обработчики событий ===

// Выбор файла
uploadInput.addEventListener('change', () => {
  updatePreview();
  openUploadForm();
});

// Кнопка закрытия
uploadCancelButton.addEventListener('click', closeUploadForm);

// Esc на document (постоянно, с проверкой состояния)
document.addEventListener('keydown', onEscKeyDown);

// Отправка формы через AJAX
uploadForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!pristine.validate()) {
    return;
  }
  const submitButton = uploadForm.querySelector('.img-upload__submit');
  submitButton.disabled = true;

  try {
    const formData = new FormData(uploadForm);
    await sendData(formData);
    closeUploadForm();
    showSuccessMessage();
  } catch (error) {
    showErrorMessage();
  } finally {
    submitButton.disabled = false;
  }
});

// Esc внутри полей ввода не закрывает форму
hashtagsField.addEventListener('keydown', blockEsc);
descriptionField.addEventListener('keydown', blockEsc);
