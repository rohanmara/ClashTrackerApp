import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { ApiService } from './services/api.service';
import { StorageService } from './services/storage.service';
import { ClanInfo } from './interfaces/clan-interfaces';

interface Clan {
  id: string;
  name: string;
  tag: string;
  level: number;
  members: number;
  badge : string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'tracker-app';
  activeNav = 'dashboard';
  isClanDropdownOpen = false;
  selectedClan: Clan | null = null;
  availableClans: Clan[] = [
    // {
    //   id: '1',
    //   name: 'Elite Warriors',
    //   tag: '#2Y8Q8Q8Q',
    //   level: 15,
    //   members: 45
    // },
    // {
    //   id: '2',
    //   name: 'Thunder Storm',
    //   tag: '#9Y8Q8Q8Q',
    //   level: 12,
    //   members: 38
    // }
  ];

  constructor(private router: Router, private apiService: ApiService,
    private storageService: StorageService
  ) {
    // Listen to route changes to update active navigation
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.updateActiveNav(event.url);
      });
  }

  ngOnInit(){
    this.getAllClans();
  }

  getAllClans(){
    this.availableClans = [];
    this.storageService.getClans().then(
      (clans: ClanInfo[]) => {
        if(clans?.length){
          clans.forEach(
            (clanInfo) => {
              if(clanInfo){
                const newClan: Clan = {
                  id: clanInfo.tag,
                  name: clanInfo.name,
                  tag: clanInfo.tag,
                  level: clanInfo.clanLevel,
                  members: clanInfo.members,
                  badge: clanInfo.badgeUrls.small
                };
                this.availableClans.push(newClan);
              }
            }
          );
          this.selectedClan = this.availableClans[0];
        }
      }
    )
  }

  updateActiveNav(url: string) {
    if (url.includes('/wars')) {
      this.activeNav = 'wars';
    } else if (url.includes('/clan-capital')) {
      this.activeNav = 'clan-capital';
    } else if (url.includes('/reminders')) {
      this.activeNav = 'reminders';
    } else if (url.includes('/goals')) {
      this.activeNav = 'goals';
    } else {
      this.activeNav = 'dashboard';
    }
  }

  setActiveNav(nav: string) {
    this.activeNav = nav;
  }

  toggleClanDropdown() {
    this.isClanDropdownOpen = !this.isClanDropdownOpen;
  }

  selectClan(clan: Clan) {
    this.selectedClan = clan;
    this.isClanDropdownOpen = false;
    // Here you would typically load clan data or update the app state
    console.log('Selected clan:', clan);
  }

  async addNewClan() {
    this.isClanDropdownOpen = false;
    const tag = window.prompt('Enter Clan Tag (e.g. #2RP2LJ0L2):');
    if (!tag) return;
    try {
      const clanInfo :ClanInfo | undefined = await this.apiService.getClanInfo(tag).toPromise();
      if(clanInfo){
        const newClan: Clan = {
          id: clanInfo.tag,
          name: clanInfo.name,
          tag: clanInfo.tag,
          level: clanInfo.clanLevel,
          members: clanInfo.members,
          badge: clanInfo.badgeUrls.small
        };
        this.availableClans.push(newClan);
        this.storageService.saveClan(clanInfo);
        this.selectedClan = newClan;
      }
    } catch (error) {
      window.alert('Clan not found or invalid tag. Please try again.');
    }
  }
}
