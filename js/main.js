// main.js
import { getData } from './api.js';
import { showDataErrorMessage } from './messages.js';
import { renderPictures } from './render-pictures.js';
import { initGallery } from './gallery.js';
import { initFilters } from './filters.js';
import './upload-form.js';
import './image-editor.js';

const initApp = async () => {
  try {
    const photos = await getData();
    renderPictures(photos);
    initGallery(photos);
    initFilters(photos);
  } catch (error) {
    showDataErrorMessage();
  }
};

initApp();
