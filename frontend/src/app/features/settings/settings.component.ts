import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatSlideToggleModule, MatSnackBarModule, MatTabsModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {
  private snack = inject(MatSnackBar);
  private theme = inject(ThemeService);

  isDark = this.theme.isDark;

  currency = signal('INR');
  timezone = signal('Asia/Kolkata');
  maxDailyTrades = signal(8);
  maxDailyLoss = signal(5000);
  maxDrawdown = signal(15000);
  minRiskReward = signal(1.5);
  notifyDailyLoss = signal(true);
  notifyMistakes = signal(true);
  notifyGoals = signal(true);
  notifySync = signal(true);

  currencies = ['INR', 'USD', 'EUR'];
  timezones = ['Asia/Kolkata', 'UTC', 'America/New_York'];

  toggleTheme(): void { this.theme.toggleTheme(); }

  save(): void {
    this.snack.open('Settings saved successfully', '✓', { duration: 2500, panelClass: 'success-snack' });
  }
}
