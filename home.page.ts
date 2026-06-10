import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule]
})
export class HomePage implements OnInit {

  cryptos: any[] = [];
  filteredCryptos: any[] = [];
  searchText: string = '';
  isLoading: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadData();
  }

  // 🔄 BUTTON REFRESH
  loadData() {
    this.isLoading = true;

    this.http.get('https://api.coinlore.net/api/tickers/')
      .subscribe({
        next: (res: any) => {
          this.cryptos = res.data || [];
          this.filteredCryptos = this.cryptos;
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
        }
      });
  }

  filterData() {
    const text = this.searchText.toLowerCase();

    this.filteredCryptos = this.cryptos.filter(c =>
      c.name.toLowerCase().includes(text) ||
      c.symbol.toLowerCase().includes(text)
    );
  }

  getColor(change: string) {
    return parseFloat(change) >= 0 ? 'success' : 'danger';
  }

  getArrow(change: string) {
    return parseFloat(change) >= 0 ? '▲' : '▼';
  }
}
