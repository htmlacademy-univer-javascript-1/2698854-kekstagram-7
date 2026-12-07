// Модуль отвечает за взаимодействие с удалённым сервером через fetch

// Базовый адрес сервера
const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram/';

const getData = async () => {
  const response = await fetch(`${BASE_URL}data`);
  if (!response.ok) {
    throw new Error(`Ошибка загрузки данных: ${response.status}`);
  }
  return await response.json();
};

const sendData = async (body) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    body: body,
  });
  if (!response.ok) {
    throw new Error(`Ошибка отправки данных: ${response.status}`);
  }
};

export { getData, sendData };
