import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';

@Component({
  standalone: false,
  selector: 'app-serie-list',
  templateUrl: './serie-list.component.html',
  styleUrls: ['./serie-list.component.css']
})
export class SerieListComponent implements OnInit {

  series: Array<Serie> = [];
  selectedSerie: Serie | null = null;
  averageSeasons: number = 0;

  constructor(private serieService: SerieService) { }

  ngOnInit() {
   this.getSeries();
 }

  getSeries(): void {
   this.serieService.getSeries().subscribe((series) => {
     this.series = series;
     this.getAverageSeasons();
   });
 }

 onSelect(serie: Serie): void {
    this.selectedSerie = serie;
  }

  getAverageSeasons(): void {
    let totalSeasons = 0;
    this.series.forEach(serie => {
      totalSeasons += serie.seasons || 0;
    });
    this.averageSeasons = this.series.length ? totalSeasons / this.series.length : 0;
  }

}
