import { Component, OnInit, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { NavigationEnd, Router, Scroll } from '@angular/router';
import { TranslocoService } from '@ngneat/transloco';
import { fadeAnimation } from './animations';
import { SidenavService } from 'src/app/services/sidenav.service';
import { MatDialog } from '@angular/material/dialog';
import { CookieDialodComponent } from './shared/components/cookie-dialod/cookie-dialod.component';

declare let gtag: Function;
declare let fbq: Function;
declare global {
  interface Window { dataLayer: any[]; }
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.sass'],
  animations: [fadeAnimation]
})

export class AppComponent implements OnInit {
  title = 'ptsd-test-3';
  url = '';

  @ViewChild('sidenav')
  public sidenav!: MatSidenav;

  constructor(
    private router: Router,
    private translocoService: TranslocoService,
    private sidenavService: SidenavService,
    private dialog: MatDialog,
  ) {
    router.events.subscribe((evt) => {
      if (evt instanceof NavigationEnd) {
        this.url = evt.url;
        this.sidenav.close();
        this.trackPageView(evt.urlAfterRedirects);
      }
    });
  }

  lang = "en";
  lang_default = "en";

  ngOnInit(): void {
    this.translocoService.langChanges$.subscribe(lang => {
      this.lang = lang;
    });
  }

  ngAfterViewInit(): void {
    this.sidenavService.setSidenav(this.sidenav);
    const expiredCookieStr = localStorage.getItem('acept_cookie');
    const expiredCookie = parseInt(expiredCookieStr || '0');
    if (expiredCookie < Date.now()) {
      this.openDialog();
    }
  }

  closeSidenav() {
    this.sidenav.close();
  }

  openDialog() {
    const dialogRef = this.dialog.open(CookieDialodComponent, {
      panelClass: 'tm-dialog-container',
      maxWidth: '640px',
    });

    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (confirmed) {
        localStorage.setItem('acept_cookie', Math.floor(Date.now() + 1000 * 60 * 60 * 24 * 365).toString());
      }
    });
  }

  private hasConsent(): boolean {
    const expiredCookieStr = localStorage.getItem('acept_cookie');
    const expiredCookie = parseInt(expiredCookieStr || '0');
    return expiredCookie >= Date.now();
  }

  private trackPageView(path: string) {
    if (!this.hasConsent()) {
      return;
    }
  
    const pageUrl = window.location.origin + path;
  
    if (typeof gtag !== 'undefined') {
      gtag('event', 'page_view', {
        page_title: document.title,
        page_location: pageUrl,
        page_path: path,
      });
    }
  
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'page_view',
      page_title: document.title,
      page_path: path,
      page_location: pageUrl,
    });
  
    if (typeof fbq !== 'undefined') {
      fbq('track', 'PageView');
    }
  }
}