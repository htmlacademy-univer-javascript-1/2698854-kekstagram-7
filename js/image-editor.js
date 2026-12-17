// Модуль отвечает за редактирование изображения:
// масштабирование и применение эффектов через noUiSlider

//Константы
const SCALE_STEP = 25;        // Шаг изменения масштаба
const SCALE_MIN = 25;         // Минимальный масштаб
const SCALE_MAX = 100;        // Максимальный масштаб
const SCALE_DEFAULT = 100;    // Масштаб по умолчанию

//Элементы управления масштабом
const scaleSmaller = document.querySelector('.scale__control--smaller');
const scaleBigger = document.querySelector('.scale__control--bigger');
const scaleValue = document.querySelector('.scale__control--value');
const previewImage = document.querySelector('.img-upload__preview img');

//Элементы управления эффектами
const effectRadios = document.querySelectorAll('.effects__radio');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');

//конфигурация эффектов
const EFFECTS = {
  none: {
    min: 0,
    max: 100,
    step: 1,
    apply: () => {
      previewImage.style.filter = 'none';
    },
  },
  chrome: {
    min: 0,
    max: 1,
    step: 0.1,
    apply: (value) => {
      previewImage.style.filter = `grayscale(${value})`;
    },
  },
  sepia: {
    min: 0,
    max: 1,
    step: 0.1,
    apply: (value) => {
      previewImage.style.filter = `sepia(${value})`;
    },
  },
  marvin: {
    min: 0,
    max: 100,
    step: 1,
    apply: (value) => {
      previewImage.style.filter = `invert(${value}%)`;
    },
  },
  phobos: {
    min: 0,
    max: 3,
    step: 0.1,
    apply: (value) => {
      previewImage.style.filter = `blur(${value}px)`;
    },
  },
  heat: {
    min: 1,
    max: 3,
    step: 0.1,
    apply: (value) => {
      previewImage.style.filter = `brightness(${value})`;
    },
  },
};

//Масштабирование
const updateScale = (value) => {
  scaleValue.value = `${value}%`;
  previewImage.style.transform = `scale(${value / 100})`;
};

const onScaleSmallerClick = () => {
  const current = parseInt(scaleValue.value, 10);
  if (current > SCALE_MIN) {
    updateScale(current - SCALE_STEP);
  }
};

const onScaleBiggerClick = () => {
  const current = parseInt(scaleValue.value, 10);
  if (current < SCALE_MAX) {
    updateScale(current + SCALE_STEP);
  }
};

//Эффекты

// Применить текущий выбранный эффект с заданным значением
const applyCurrentEffect = (value) => {
  const activeEffect = document.querySelector('.effects__radio:checked').value;
  const effect = EFFECTS[activeEffect];
  effect.apply(value);
};

// Инициализация слайдера noUiSlider
const initSlider = () => {
  noUiSlider.create(effectLevelSlider, {
    range: {
      min: 0,
      max: 100,
    },
    start: 100,
    step: 1,
    connect: 'lower',
  });

  effectLevelSlider.noUiSlider.on('update', (values, handle) => {
    const value = parseFloat(values[handle]);
    effectLevelValue.value = value;
    applyCurrentEffect(value);
  });
};

// Обновить настройки слайдера под выбранный эффект
const updateSliderForEffect = (effectName) => {
  const effect = EFFECTS[effectName];

  if (effectName === 'none') {
    effectLevelContainer.classList.add('hidden');
    previewImage.style.filter = 'none';
    return;
  }

  effectLevelContainer.classList.remove('hidden');

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max,
    },
    step: effect.step,
    start: effect.max,
  });

  effectLevelValue.value = effect.max;
  effect.apply(effect.max);
};

// === Обработчики событий ===
scaleSmaller.addEventListener('click', onScaleSmallerClick);
scaleBigger.addEventListener('click', onScaleBiggerClick);

effectRadios.forEach((radio) => {
  radio.addEventListener('change', (event) => {
    updateSliderForEffect(event.target.value);
  });
});

// === Инициализация ===
initSlider();

// === Сброс редактора ===
const resetEditor = () => {
  updateScale(SCALE_DEFAULT);
  document.querySelector('#effect-none').checked = true;
  effectLevelContainer.classList.add('hidden');
  updateSliderForEffect('none');
};

export { resetEditor };
