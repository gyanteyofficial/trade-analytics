import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MockDataService } from '../../core/services/mock-data.service';
import { Journal } from '../../core/models/journal.model';

@Component({
  selector: 'app-journal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, MatDialogModule],
  templateUrl: './journal.component.html',
  styleUrl: './journal.component.scss',
})
export class JournalComponent {
  private mock = inject(MockDataService);
  journals = this.mock.journals;

  emotionColor(e: string): string {
    const map: Record<string, string> = { CONFIDENT: '#2E7D32', FEARFUL: '#C62828', GREEDY: '#E65100', NEUTRAL: '#607D8B', ANXIOUS: '#F57F17', EXCITED: '#1565C0' };
    return map[e] || '#607D8B';
  }

  emotionIcon(e: string): string {
    const map: Record<string, string> = { CONFIDENT: 'sentiment_very_satisfied', FEARFUL: 'sentiment_dissatisfied', GREEDY: 'monetization_on', NEUTRAL: 'sentiment_neutral', ANXIOUS: 'psychology', EXCITED: 'celebration' };
    return map[e] || 'sentiment_neutral';
  }
}
