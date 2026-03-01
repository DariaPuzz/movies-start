import { global } from "./global.js";
<<<<<<< Updated upstream
=======
import { tabsComponent } from "./components/tabs.js";
import {
  cardsTemplate,
  cardsTemplateWithSlider,
  generateDetailesTemplate
} from "./utils/generateTemplate.js";
import { search } from "./api/searchServices.js";
>>>>>>> Stashed changes

/**
 * Инициализирует функции в зависимости от страницы.
 */
function init() {
  switch (global.currentPage) {
    case "/":
    case "/index.html":
      // Вызываем функции для отображения фильмов в прокате (слайдер), а также популярных фильмов и сериалов
<<<<<<< Updated upstream

=======
      cardsTemplateWithSlider("movie", "#swiper-wrapper-trending", "movie/now_playing");
      cardsTemplateWithSlider("movie", "#swiper-wrapper-top-rated", "movie/top_rated");
      cardsTemplate("trending/movie/week", ".popular-movies");
      cardsTemplate("trending/tv/week", ".popular-tv");
      tabsComponent();
>>>>>>> Stashed changes
      break;
    case "/movie-details.html":
      generateDetailesTemplate()
      break;
    case "/search.html":
      search();
      break;
  }
}

document.addEventListener("DOMContentLoaded", init);