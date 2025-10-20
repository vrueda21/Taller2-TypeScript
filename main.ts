import { Serie } from './Serie.js';
import { dataSeries } from './dataSeries.js';

let seriesTbody: HTMLElement = document.getElementById('series')!;
let averageSeasonsElm: HTMLElement = document.getElementById('average-seasons')!;

const card = document.getElementById('serie-card') as HTMLDivElement;
const cardImg = document.getElementById('serie-poster') as HTMLImageElement;
const cardTitle = document.getElementById('serie-title') as HTMLHeadingElement;
const cardDesc = document.getElementById('serie-description') as HTMLParagraphElement;
const cardLink = document.getElementById('serie-link') as HTMLAnchorElement;


renderSeriesInTable(dataSeries);
const average = getAverageSeasons(dataSeries);
averageSeasonsElm.textContent = `Seasons average: ${average}`;

function renderSeriesInTable(series: Serie[]): void {
  series.forEach((serie) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${serie.id}</td>
      <td><a href="#" class="text-primary serie-link">${serie.name}</a></td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>
    `;
    tr.querySelector('.serie-link')?.addEventListener('click', (e) => {
      e.preventDefault();
      showSerie(serie);
    });
    seriesTbody.appendChild(tr);
  });
}

function getAverageSeasons(series: Serie[]): number {
  let totalSeasons = 0;
  series.forEach(s => totalSeasons += s.seasons);
  return Math.round(totalSeasons / series.length);
}

function showSerie(serie: Serie): void {
  cardImg.src = serie.poster;
  cardTitle.textContent = serie.name;
  cardDesc.textContent = serie.description;
  cardLink.textContent = serie.webpage;
  cardLink.href = serie.webpage;
  card.style.display = 'block';
}
