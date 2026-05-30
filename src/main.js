import { getImagesByQuery } from './js/pixabay-api';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

let page = 1;
let currentQuery = '';

const loadMoreBtn = document.querySelector('.load-more-btn');
const formEl = document.querySelector('.form');

formEl.addEventListener('submit', async e => {
  e.preventDefault();

  const query = e.target.elements['search-text'].value.trim();
  if (!query) {
    return;
  }
  clearGallery();
  loadMoreBtn.classList.add('hidden');
  showLoader();

  try {
    if (currentQuery !== query) {
      page = 1;
      currentQuery = query;
    }
    const data = await getImagesByQuery(query, page);

    if (data.hits.length === 0) {
      iziToast.error({
        message:
          'Sorry, there are no images matching your search query. Please try again!',
        position: 'topRight',
      });
    } else {
      createGallery(data.hits);
      const cardEl = document.querySelector('.gallery-item');
      if (page * 15 >= data.totalHits) {
        loadMoreBtn.classList.add('hidden');
        iziToast.info({
          message: `We're sorry, but you've reached the end of search results.`,
          position: 'topRight',
        });
      } else {
        loadMoreBtn.classList.remove('hidden');
      }
      page += 1;
    }
  } catch (error) {
    iziToast.error({
      message: 'An error occured!',
      position: 'topRight',
    });
  } finally {
    hideLoader();
  }
});

loadMoreBtn.addEventListener('click', async () => {
  showLoader();
  try {
    const data = await getImagesByQuery(currentQuery, page);
    createGallery(data.hits);
    const cardEl = document.querySelector('.gallery-item');
    const cardHeight = cardEl.getBoundingClientRect().height;
    window.scrollBy({
      top: cardHeight * 2,
      behavior: 'smooth',
    });
    if (page * 15 >= data.totalHits) {
      loadMoreBtn.classList.add('hidden');
      iziToast.info({
        message: `We're sorry, but you've reached the end of search results.`,
        position: 'topRight',
      });
    } else {
      loadMoreBtn.classList.remove('hidden');
    }
    page += 1;
  } catch (error) {
    iziToast.error({ message: 'An error occured!', position: 'topRight' });
  } finally {
    hideLoader();
  }
});
