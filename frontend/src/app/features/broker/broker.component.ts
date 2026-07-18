import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MockDataService } from '../../core/services/mock-data.service';

@Component({
  selector: 'app-broker',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatProgressSpinnerModule, MatSnackBarModule],
  templateUrl: './broker.component.html',
  styleUrl: './broker.component.scss',
})
export class BrokerComponent {
  private mock = inject(MockDataService);
  private snack = inject(MatSnackBar);

  accounts = signal([...this.mock.brokerAccounts]);
  syncing = signal<string | null>(null);

  availableBrokers = [
    { name: 'DHAN', displayName: 'Dhan', logo: '💹', description: 'Connect your Dhan account to auto-import trades.' },
    { name: 'ZERODHA', displayName: 'Zerodha', logo: '🟢', description: 'Coming soon — Zerodha Kite integration.' },
    { name: 'UPSTOX', displayName: 'Upstox', logo: '🔵', description: 'Coming soon — Upstox API integration.' },
    { name: 'ANGELONE', displayName: 'Angel One', logo: '🌟', description: 'Coming soon — Angel One SmartAPI.' },
  ];

  sync(id: string): void {
    this.syncing.set(id);
    setTimeout(() => {
      this.accounts.update(a => a.map(acc => acc.id === id ? { ...acc, lastSyncedAt: new Date().toISOString(), status: 'CONNECTED' as const } : acc));
      this.syncing.set(null);
      this.snack.open('Sync completed! Trades imported.', '✓', { duration: 3000, panelClass: 'success-snack' });
    }, 2500);
  }

  disconnect(id: string): void {
    this.accounts.update(a => a.map(acc => acc.id === id ? { ...acc, status: 'DISCONNECTED' as const } : acc));
    this.snack.open('Broker disconnected.', 'OK', { duration: 3000 });
  }
}
