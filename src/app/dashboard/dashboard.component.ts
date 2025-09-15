import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { StorageService } from '../services/storage.service';
import { ClanInfo, WarInfo } from '../interfaces/clan-interfaces';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  constructor(private storageService: StorageService , private apiService: ApiService){}
  public selectedClan !:ClanInfo;

  ngOnInit(){
    this.getSelectedClan();
  }

  getCurrentWarStatus(){
    this.apiService.getCurrentWar(this.selectedClan?.tag).subscribe(
      (res : WarInfo) => {
        console.log(res);
      }
    )
  }

  getSelectedClan(){
    this.storageService.getClans().then(
      (clans: ClanInfo[]) => {
        if(clans?.length){
          this.selectedClan = clans[0];
          this.getCurrentWarStatus();
        }
      }
    )
  }
}
