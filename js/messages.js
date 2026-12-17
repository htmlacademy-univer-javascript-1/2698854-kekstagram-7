// Модуль отвечает за показ и скрытие сообщений об успехе/ошибке

// === Константы ===
const MAX_Z_INDEX = '2147483647';

const successTemplate = document.querySelector('#success').content;
const errorTemplate = document.querySelector('#error').content;
const dataErrorTemplate = document.querySelector('#data-error').content;

// Универсальная функция показа сообщения
const showMessage = (template, buttonSelector) => {
  // Удаляем все существующие сообщения, чтобы не было наложений
  //если переименую в messageElement - линтер ругается, shadow-name, messageElement обьявлен ниже
  document.querySelectorAll('.success, .error, .data-error').forEach((elementOfMessage) => elementOfMessage.remove());

  const messageElement = template.cloneNode(true);
  const messageBlock = messageElement.firstElementChild;
  const closeButton = messageBlock.querySelector(buttonSelector);

  document.body.appendChild(messageElement);
  messageBlock.style.zIndex = MAX_Z_INDEX;

  // Используем function declarations — они поднимаются (hoisting),
  // поэтому циклические ссылки работают без ошибок линтера
  function closeMessage() {
    messageBlock.remove();
    document.removeEventListener('keydown', onEscKey);
    document.removeEventListener('click', onOutsideClick);
  }

  function onEscKey(event) {
    if (event.key === 'Escape') {
      closeMessage();
    }
  }

  function onOutsideClick(event) {
    const isButtonClick = event.target.closest('.success__button, .error__button');
    const isInnerContent = event.target.closest('.success__inner, .error__inner');
    if (!isButtonClick && !isInnerContent && messageBlock.contains(event.target)) {
      closeMessage();
    }
  }

  closeButton.addEventListener('click', closeMessage);
  document.addEventListener('keydown', onEscKey);
  document.addEventListener('click', onOutsideClick);
};

const showSuccessMessage = () => {
  showMessage(successTemplate, '.success__button');
};

const showErrorMessage = () => {
  showMessage(errorTemplate, '.error__button');
};

const showDataErrorMessage = () => {
  showMessage(dataErrorTemplate, '.error__button');
};

export { showSuccessMessage, showErrorMessage, showDataErrorMessage };
