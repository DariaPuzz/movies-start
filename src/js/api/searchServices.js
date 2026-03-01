import { getData } from "./getData.js";
import { global } from "../global.js";
import { cardsTemplate } from "../utils/generateTemplate.js";
/**
 * Выполняет запрос к API для поиска данных.
 * Использует глобальные параметры для определения типа поиска, термина поиска и номера страницы.
 * Отображает спиннер во время выполнения запроса и скрывает его после получения данных.
 *
 * @returns {Promise<Object>} Возвращает промис с результатами поиска в формате JSON.
 * @throws {Error} Бросает ошибку в случае неудачного запроса или проблем с сетью.
 */
export const searchData = async () => {
  const url = window.location.search.split("&");
  const urlParams = {};
  url.forEach((param) => {
    param = param.split("=");
    urlParams[param[0]] = param[1];
  });
  const endpoint = `search/${urlParams["?type"]}?query=${urlParams["query"]}&page=${global.search.page}`;
  const response = await getData(endpoint);
  const radioBtn = document.getElementById(urlParams["?type"]);
  radioBtn.checked = true;
  global.search.totalPages = response.total_pages;
  return response.results;
};

/**
 * Вызывает функцию поиска фильмов / сериалов и функцию отображения результатов
 */
export const search = async () => {
  const results = await searchData();
  displaySearchResults(results);
};

/**
 * Отображает результаты поиска.
 * @param {Array} results - Массив объектов с результатами поиска.
 */
export const displaySearchResults = async (results) => {
  const resultContainer = document.getElementById("search-results");
  resultContainer.innerHTML = "";
  cardsTemplate(undefined, "#search-results", results);
  displayPagination();
};

/**
 * Отображает пагинацию для результатов поиска
 */
export const displayPagination = () => {
  const paginationContainerTop = document.querySelector("#pagination-top");
  const paginationContainerBottom =
    document.querySelector("#pagination-bottom");

  // Добавление пагинаций в начало и конец страницы, инициализация обработчиков клика
  // в случае, если пагинация еще не добавлена на страницу
  if (
    !paginationContainerTop.innerHTML &&
    !paginationContainerBottom.innerHTML
  ) {
    // Пагинация верхняя
    const pagTop = document.createElement("div");
    pagTop.classList.add("pagination");
    pagTop.innerHTML = `
      <div>
        <button class="btn btn-outline" data-action="prev">Prev</button>
        <button class="btn btn-outline" data-action="next">Next</button>
      </div>
      <div class="page-counter">Page ${global.search.page} of ${global.search.totalPages}</div>
    `;
    paginationContainerTop.appendChild(pagTop);

    // Пагинация нижняя
    const pagBottom = document.createElement("div");
    pagBottom.classList.add("pagination");
    pagBottom.innerHTML = `
      <div>
        <button class="btn btn-outline" data-action="prev">Prev</button>
        <button class="btn btn-outline" data-action="next">Next</button>
      </div>
      <div class="page-counter">Page ${global.search.page} of ${global.search.totalPages}</div>
    `;
    paginationContainerBottom.appendChild(pagBottom);

    const nextBtn = document.querySelectorAll("[data-action=next]");
    const prevBtn = document.querySelectorAll("[data-action=prev]");

    // Обработчик события для перехода на следующую страницу
    nextBtn.forEach((btn) => {
      btn.addEventListener("click", async () => {
        global.search.page += 1;
        // Получаем результаты поиска для новой страницы
        search();
        pageCounter.textContent = `Page ${global.search.page} of ${global.search.totalPages}`;
        // Плавная прокрутка к началу страницы
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });
    });

    // Обработчик события для перехода на предыдущую страницу
    prevBtn.forEach((btn) => {
      btn.addEventListener("click", async () => {
        global.search.page--;
        // Отображаем результаты поиска для новой страницы
        search();
        pageCounter.textContent = `Page ${global.search.page} of ${global.search.totalPages}`;
        // Плавная прокрутка к началу страницы
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });
    });
  }

  const pageCounter = document.querySelector(".page-counter");
  const nextBtn = document.querySelectorAll("[data-action=next]");
  const prevBtn = document.querySelectorAll("[data-action=prev]");

  // Отключаем кнопку "Назад", если находимся на первой странице
  if (global.search.page === 1) {
    prevBtn.forEach((btn) => (btn.disabled = true));
  } else prevBtn.forEach((btn) => (btn.disabled = false));

  // Отключаем кнопку "Вперед", если находимся на последней странице
  if (global.search.page === global.search.totalPages) {
    nextBtn.forEach((btn) => (btn.disabled = true));
  } else nextBtn.forEach((btn) => (btn.disabled = false));
};
