import { Serie } from './Serie.js';
import { dataSeries } from './dataSeries.js';
let seriesTbody = document.getElementById('series');
let averageSeasonsElm = document.getElementById('average-seasons');
const card = document.getElementById('serie-card');
const cardImg = document.getElementById('serie-poster');
const cardTitle = document.getElementById('serie-title');
const cardDesc = document.getElementById('serie-description');
const cardLink = document.getElementById('serie-link');
renderSeriesInTable(dataSeries);
const average = getAverageSeasons(dataSeries);
averageSeasonsElm.textContent = `Seasons average: ${average}`;
function renderSeriesInTable(series) {
    series.forEach((serie) => {
        var _a;
        const tr = document.createElement('tr');
        tr.innerHTML = `
      <td>${serie.id}</td>
      <td><a href="#" class="text-primary serie-link">${serie.name}</a></td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>
    `;
        (_a = tr.querySelector('.serie-link')) === null || _a === void 0 ? void 0 : _a.addEventListener('click', (e) => {
            e.preventDefault();
            showSerie(serie);
        });
        seriesTbody.appendChild(tr);
    });
}
function getAverageSeasons(series) {
    let totalSeasons = 0;
    series.forEach(s => totalSeasons += s.seasons);
    return Math.round(totalSeasons / series.length);
}
function showSerie(serie) {
    cardImg.src = serie.poster;
    cardTitle.textContent = serie.name;
    cardDesc.textContent = serie.description;
    cardLink.textContent = serie.webpage;
    cardLink.href = serie.webpage;
    card.style.display = 'block';
}
