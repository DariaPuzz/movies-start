import { initSwiper } from "../components/swiper.js";

/**
 * Отображает список контента (фильмы или сериалы) в зависимости от указанного endpoint.
 * Получает данные о популярных фильмах или сериалах с помощью функции getData.
 * @param {string} endpoint - Конечная точка API, к которой нужно выполнить запрос. Может принимать значение undefined, если запрос к серверу выполнять не нужно и результаты заранее известны
 * @param {string} containerSelector - Селектор контейнера, в который будут добавлены элементы.
 * @param {Object} res - Массив результатов запроса к серверу; передается, если результаты заранее известны и их нужно вывести в контейнере
 */
<<<<<<< Updated upstream
export const cardsTemplate = async (endpoint, containerSelector, idParam) => {
  results.forEach((content) => {
    const div = document.createElement("div");

    div.classList.add("card");

    div.innerHTML = `
      <a class="list-item-link" href="${idParam}-details.html?id=${
      content?.id
    }">
        ${
          content.poster_path
            ? `<img src="https://www.themoviedb.org/t/p/w300${
                content.poster_path
              }" alt="${content?.title || content?.name}" />`
            : `<div class="no-img"></div>`
        }
          <h3 class="list-item-rating">
            <svg class="rating" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9.15336 2.33977L10.3267 4.68643C10.4867 5.0131 10.9134 5.32643 11.2734 5.38643L13.4 5.73977C14.76 5.96643 15.08 6.9531 14.1 7.92643L12.4467 9.57977C12.1667 9.85977 12.0134 10.3998 12.1 10.7864L12.5734 12.8331C12.9467 14.4531 12.0867 15.0798 10.6534 14.2331L8.66003 13.0531C8.30003 12.8398 7.7067 12.8398 7.34003 13.0531L5.3467 14.2331C3.92003 15.0798 3.05336 14.4464 3.4267 12.8331L3.90003 10.7864C3.9867 10.3998 3.83336 9.85977 3.55336 9.57977L1.90003 7.92643C0.926698 6.9531 1.24003 5.96643 2.60003 5.73977L4.7267 5.38643C5.08003 5.32643 5.5067 5.0131 5.6667 4.68643L6.84003 2.33977C7.48003 1.06643 8.52003 1.06643 9.15336 2.33977Z" stroke="#FFAD49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
              ${content.vote_average.toFixed(1)} / 10
            </h3>
          <div class="list-item-descr">
            <h3 class="list-item-title">${content?.title || content?.name}</h3>
            ${
              content?.release_date
                ? `<p class="list-item-subtitle">Release: <small class="list-item-muted">${content?.release_date}</small></p>`
                : ""
            }
          </div>
        </a>
      `;

    document.querySelector(containerSelector).appendChild(div);
=======
export const cardsTemplate = async (endpoint, containerSelector, res = []) => {
  let results;
  endpoint ? (results = (await getData(endpoint)).results) : (results = res);
  Object.values(results).forEach((content) => {
    if (content.vote_average > 0) {
      const div = document.createElement("div");

      div.classList.add("card");
      div.innerHTML = `
        <a class="list-item-link" href="movie-details.html?type=${content.media_type || window.location.href.split(/[&?=]/)[2]}&id=${content?.id}">
          ${
            content.poster_path
              ? `<img src="https://www.themoviedb.org/t/p/w300${
                  content.poster_path
                }" alt="${content?.title || content?.name}" />`
              : `<div class="no-img"></div>`
          }
            <h3 class="list-item-rating">
              <svg class="rating" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.15336 2.33977L10.3267 4.68643C10.4867 5.0131 10.9134 5.32643 11.2734 5.38643L13.4 5.73977C14.76 5.96643 15.08 6.9531 14.1 7.92643L12.4467 9.57977C12.1667 9.85977 12.0134 10.3998 12.1 10.7864L12.5734 12.8331C12.9467 14.4531 12.0867 15.0798 10.6534 14.2331L8.66003 13.0531C8.30003 12.8398 7.7067 12.8398 7.34003 13.0531L5.3467 14.2331C3.92003 15.0798 3.05336 14.4464 3.4267 12.8331L3.90003 10.7864C3.9867 10.3998 3.83336 9.85977 3.55336 9.57977L1.90003 7.92643C0.926698 6.9531 1.24003 5.96643 2.60003 5.73977L4.7267 5.38643C5.08003 5.32643 5.5067 5.0131 5.6667 4.68643L6.84003 2.33977C7.48003 1.06643 8.52003 1.06643 9.15336 2.33977Z" stroke="#FFAD49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
                ${content.vote_average.toFixed(1)} / 10
              </h3>
            <div class="list-item-descr">
              <h3 class="list-item-title">${content?.title || content?.name}</h3>
              ${
                content?.release_date
                  ? `<p class="list-item-subtitle">Release: <small class="list-item-muted">${content?.release_date}</small></p>`
                  : ""
              }
            </div>
          </a>
        `;
      document.querySelector(containerSelector).appendChild(div);
    }
>>>>>>> Stashed changes
  });
};

/**
 * Асинхронная функция для получения и отображения контента в слайдере.
 * @param {string} contentType - Тип контента
 * @param {string} containerId - ID контейнера, в который помещаются элементы
 * @param {string} endpoint - Конечная точка API, к которой нужно выполнить запрос.
 */
<<<<<<< Updated upstream
export const cardsTemplateWithSlider = async (contentType, endpoint) => {
  results.forEach((content) => {
=======
export const cardsTemplateWithSlider = async (
  contentType,
  containerId,
  endpoint,
) => {
  let results = (await getData(endpoint)).results;

  Object.values(results).forEach((content) => {
>>>>>>> Stashed changes
    const div = document.createElement("div");
    div.classList.add("swiper-slide");
    div.innerHTML = `
<<<<<<< Updated upstream
      <a class="slider-link" href="${contentType}-details.html?id=${
      content.id
    }">
        <img src="https://image.tmdb.org/t/p/w500${content.poster_path}" alt="${
      content.title
    }" />
=======
      <a class="slider-link" href="${contentType}-details.html?type=movie&id=${
        content.id
      }">
        ${
          content.poster_path
            ? `<img src="https://image.tmdb.org/t/p/w500${content.poster_path}" alt="${content.title}" />`
            : `<div class="no-img"></div>`
        }
>>>>>>> Stashed changes
        <h3 class="slider-rating">
          <svg class="rating" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.15336 2.33977L10.3267 4.68643C10.4867 5.0131 10.9134 5.32643 11.2734 5.38643L13.4 5.73977C14.76 5.96643 15.08 6.9531 14.1 7.92643L12.4467 9.57977C12.1667 9.85977 12.0134 10.3998 12.1 10.7864L12.5734 12.8331C12.9467 14.4531 12.0867 15.0798 10.6534 14.2331L8.66003 13.0531C8.30003 12.8398 7.7067 12.8398 7.34003 13.0531L5.3467 14.2331C3.92003 15.0798 3.05336 14.4464 3.4267 12.8331L3.90003 10.7864C3.9867 10.3998 3.83336 9.85977 3.55336 9.57977L1.90003 7.92643C0.926698 6.9531 1.24003 5.96643 2.60003 5.73977L4.7267 5.38643C5.08003 5.32643 5.5067 5.0131 5.6667 4.68643L6.84003 2.33977C7.48003 1.06643 8.52003 1.06643 9.15336 2.33977Z" stroke="#FFAD49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          ${content.vote_average.toFixed(1)} / 10
        </h3>
        <div class="slider-wrapper">
          <h3 class="slider-title">${content.title}</h3>
          <p class="slider-subtitle">
            Release: <small class="subtitle-muted">${
              content.release_date
            }</small>
          </p>
        </div>
      </a>
    `;

    document.querySelector(containerId).appendChild(div);
  });

  initSwiper();
};

/**
 * Асинхронная функция для генерации содержимого страницы с деталями фильма / сериала
 */
export const generateDetailesTemplate = async () => {
  const detailesContainer = document.querySelector(".movie-details");
  const movieType = window.location.href.split(/[&?=]/)[2];
  const movieId = window.location.href.split(/[&?=]/)[4];
  let result = await getData(`${movieType}/${movieId}`);

  let html = ``;
  switch (movieType) {
    case "movie":
      html = `
        <div class="movie-poster">
          ${result.poster_path ? `<img src="https://image.tmdb.org/t/p/w500${result.poster_path}" alt=${result.original_title} />` : `<div class="no-img"></div>`}
        </div>
        <div class="movie-description">
          <h3>${result.original_title}</h3>
          <i class="purple-light">${result.tagline}</i>
          <div class="vote-average ${result.vote_average >= 7.0 ? "bg-green" : (7.0 > result.vote_average) & (result.vote_average >= 5.5) ? "bg-yellow" : "bg-red"}">
          ${result.vote_average.toFixed(1)}</div>
          <p>${result.overview}</p>
          <p><span class="purple-light">Runtime:</span> ${result.runtime || "Unknown"} minutes</p>
          <p><span class="purple-light">Release date:</span> ${result.release_date || "Unknown"}</p>
          <p><span class="purple-light">Genres:</span> ${result.genres
            .map((genre) => {
              return genre.name;
            })
            .join(", ")}</p>
          <p><span class="purple-light">Budget:</span> ${result.budget ? result.budget + "$" : "Unknown"}</p>
          <p><span class="purple-light">Country:</span> ${result.origin_country || "Unknown"}</p>
          <a class="info-link" href="${result.homepage}">To Movie Homepage</a>
        </div>
      `;
      break;
    case "tv":
      html = `
        <div class="movie-poster">
          ${result.poster_path ? `<img src="https://image.tmdb.org/t/p/w500${result.poster_path}" alt="${result.original_name}" />` : `<div class="no-img"></div>`}
        </div>
        <div class="movie-description">
          <h3>${result.original_name}</h3>
          <i class="purple-light">${result.tagline}</i>
          <div class="vote-average ${result.vote_average >= 7.0 ? "bg-green" : (7.0 > result.vote_average) & (result.vote_average >= 5.5) ? "bg-yellow" : "bg-red"}">
          ${result.vote_average.toFixed(1)}</div>
          <p>${result.overview}</p>
          <p><span class="purple-light">Seasons:</span> ${result.number_of_seasons || "Unknown"}</p>
          <p><span class="purple-light">Episodes:</span> ${result.number_of_episodes || "Unknown"}</p>
          <p><span class="purple-light">Episodes:</span> ${result.first_air_date || "Unknown"}</p>
          <p><span class="purple-light">Status:</span> ${result.in_production ? "In production" : "Completed"}</p>
          <p><span class="purple-light">Created by:</span> ${result.created_by.map(
            (director) => {
              return " " + director.name;
            },
          )}</p>
          <p><span class="purple-light">Genres:</span> ${result.genres
            .map((genre) => {
              return genre.name;
            })
            .join(", ")}</p>
          <p><span class="purple-light">Budget:</span> ${result.budget ? result.budget + "$" : "Unknown"}</p>
          <p><span class="purple-light">Country:</span> ${result.origin_country || "Unknown"}</p>
          <a class="info-link" href="${result.homepage}">To Movie Homepage</a>
        </div>
      `;
      break;
  }

  detailesContainer.insertAdjacentHTML("beforeend", html);
};
