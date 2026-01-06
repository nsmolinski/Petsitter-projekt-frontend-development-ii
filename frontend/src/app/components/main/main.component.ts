import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ListingsService } from '../../services/listings.service';
import { Listing } from '../../interfaces/listing.interface';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ToastService } from '../../services/toast.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyPipe, MatIconModule],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
})
export class MainComponent implements OnInit {
  private listings = signal<Listing[]>([]);
  public isLoading = signal<boolean>(true);
  //sortowanie i filtrowanie
  public sortCriteria = signal<string>('date');
  public sortOrder = signal<'asc' | 'desc'>('desc');
  public searchTerm = signal<string>('');
  public typeFilter = signal<string>('all');
  public hideExpensive = signal<boolean>(false);
  //paginacja
  public currentPage = signal<number>(1);
  public pageSize = signal<number>(2);

  public filteredAndSortedListings = computed(() => {
    let list = [...this.listings()];

    if (this.searchTerm()) {
      list = list.filter((l) =>
        l.description.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
        (l.user?.username.toLowerCase().includes(this.searchTerm().toLowerCase()) ?? false)
      );
    }
    if (this.typeFilter() !== 'all') {
      list = list.filter((l) => l.type === this.typeFilter());
    }
    if (this.hideExpensive()) {
      list = list.filter((l) => l.price < 40);
    }

    const criteria = this.sortCriteria();
    const order = this.sortOrder();

    list.sort((a, b) => {
      let comparison = 0;
      switch (criteria) {
        case 'alphabetical':
          comparison = a.description.localeCompare(b.description);
          break;
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'price':
          comparison = a.price - b.price;
          break;
      }
      
return order === 'asc' ? comparison : -comparison;
    });

    return list;
  });

  public paginatedListings = computed(() => {
    const list = this.filteredAndSortedListings();
    const startIndex = (this.currentPage() - 1) * this.pageSize();
    
return list.slice(startIndex, startIndex + this.pageSize());
  });

  public totalPages = computed(() => Math.ceil(this.filteredAndSortedListings().length / this.pageSize()));
  public authService = inject(AuthService);
  private listingsService = inject(ListingsService);
  private toastService = inject(ToastService);

  public ngOnInit(): void {
    this.listingsService.getListings().subscribe({
      next: (data) => {
        this.listings.set(data);
        this.isLoading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        if (!err.status || err.status === 0) {
          this.toastService.error('Nie można połączyć się z serwerem.');
        } else if (err.status === 500) {
          this.toastService.error('Wystąpił błąd serwera. Spróbuj ponownie później.');
        } else {
          this.toastService.error('Nie udało się pobrać ogłoszeń. Spróbuj odświeżyć stronę.');
        }
        this.isLoading.set(false);
      }
    });
  }

  public onSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
    this.currentPage.set(1);
  }

  public onTypeFilterChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.typeFilter.set(select.value);
    this.currentPage.set(1);
  }

  public onHideExpensiveChange(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    this.hideExpensive.set(checkbox.checked);
    this.currentPage.set(1);
  }

  public onPageSizeChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.pageSize.set(Number(select.value));
    this.currentPage.set(1);
  }

  public nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update((p) => p + 1);
    }
  }

  public prevPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update((p) => p - 1);
    }
  }

  public onSortChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.sortCriteria.set(selectElement.value);
  }

  public toggleSortOrder(): void {
    this.sortOrder.update((order) => order === 'asc' ? 'desc' : 'asc');
  }
}
