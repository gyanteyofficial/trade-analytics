import { Component, inject, signal, computed, ChangeDetectionStrategy, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { CommonModule } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../core/services/auth.service';
import { ThemeService } from '../../core/services/theme.service';
import { MockDataService } from '../../core/services/mock-data.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-shell',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule, RouterOutlet, RouterLink, RouterLinkActive,
    MatSidenavModule, MatToolbarModule, MatListModule, MatIconModule,
    MatButtonModule, MatMenuModule, MatBadgeModule, MatTooltipModule, MatDividerModule,
  ],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent implements OnInit {
  private auth = inject(AuthService);
  private themeService = inject(ThemeService);
  private bp = inject(BreakpointObserver);
  private mock = inject(MockDataService);
  private router = inject(Router);

  user = this.auth.user;
  isDark = this.themeService.isDark;
  sidenavOpened = signal(true);
  isMobile = signal(false);

  unreadCount = computed(() =>
    this.mock.notifications.filter(n => !n.read).length
  );

  navItems: NavItem[] = [
    { label: 'Dashboard',    icon: 'dashboard',       route: '/dashboard' },
    { label: 'Trade History',icon: 'receipt_long',    route: '/trades' },
    { label: 'Analytics',    icon: 'bar_chart',       route: '/analytics' },
    { label: 'Charts',       icon: 'show_chart',      route: '/charts' },
    { label: 'Mistakes',     icon: 'error_outline',   route: '/mistakes' },
    { label: 'Journal',      icon: 'menu_book',       route: '/journal' },
    { label: 'Reports',      icon: 'description',     route: '/reports' },
    { label: 'Goals',        icon: 'flag',            route: '/goals' },
    { label: 'Notifications',icon: 'notifications',   route: '/notifications' },
    { label: 'Broker',       icon: 'account_balance', route: '/broker' },
    { label: 'Settings',     icon: 'settings',        route: '/settings' },
  ];

  ngOnInit(): void {
    this.bp.observe([Breakpoints.Handset, Breakpoints.TabletPortrait]).subscribe(r => {
      this.isMobile.set(r.matches);
      this.sidenavOpened.set(!r.matches);
    });
  }

  toggleSidenav(): void {
    this.sidenavOpened.update(v => !v);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  logout(): void {
    this.auth.logout();
  }
}
