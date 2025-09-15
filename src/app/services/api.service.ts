import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError, firstValueFrom } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { CapitalRaidSeason, ClanInfo, Label, PlayerInfo, WarInfo, WarLogEntry } from '../interfaces/clan-interfaces';
import { ClanMember } from './storage.service';

// API Response Interfaces based on Clash of Clans API




@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = 'http://localhost:5700/api';
  private readonly apiKey = '';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json'
    });
  }

  private handleError(error: any): Observable<never> {
    console.error('API Error:', error);
    return throwError(() => error);
  }

  // Clan Information
  getClanInfo(clanTag: string): Observable<ClanInfo> {
    const encodedTag = encodeURIComponent(clanTag);
    console.log(`Sending request to ` + `${this.baseUrl}/clans/${encodedTag}`)
    return this.http.get<ClanInfo>(`${this.baseUrl}/clans/${encodedTag}`, {
      headers: this.getHeaders()
    }).pipe(
      catchError(this.handleError)
    );
  }

  getClanMembers(clanTag: string, limit?: number, after?: string, before?: string): Observable<ClanMember[]> {
    const encodedTag = encodeURIComponent(clanTag);
    let params = new HttpParams();
    
    if (limit) params = params.set('limit', limit.toString());
    if (after) params = params.set('after', after);
    if (before) params = params.set('before', before);

    return this.http.get<{ items: ClanMember[] }>(`${this.baseUrl}/clans/${encodedTag}/members`, {
      headers: this.getHeaders(),
      params
    }).pipe(
      map(response => response.items),
      catchError(this.handleError)
    );
  }

  // War Information
  getCurrentWar(clanTag: string): Observable<WarInfo> {
    const encodedTag = encodeURIComponent(clanTag);
    return this.http.get<WarInfo>(`${this.baseUrl}/clans/${encodedTag}/currentwar`, {
      headers: this.getHeaders()
    }).pipe(
      catchError(this.handleError)
    );
  }

  getWarLog(clanTag: string, limit?: number, after?: string, before?: string): Observable<WarLogEntry[]> {
    const encodedTag = encodeURIComponent(clanTag);
    let params = new HttpParams();
    
    if (limit) params = params.set('limit', limit.toString());
    if (after) params = params.set('after', after);
    if (before) params = params.set('before', before);

    return this.http.get<{ items: WarLogEntry[] }>(`${this.baseUrl}/clans/${encodedTag}/warlog`, {
      headers: this.getHeaders(),
      params
    }).pipe(
      map(response => response.items),
      catchError(this.handleError)
    );
  }

  // Capital Raids
  getCapitalRaidSeasons(clanTag: string, limit?: number, after?: string, before?: string): Observable<CapitalRaidSeason[]> {
    const encodedTag = encodeURIComponent(clanTag);
    let params = new HttpParams();
    
    if (limit) params = params.set('limit', limit.toString());
    if (after) params = params.set('after', after);
    if (before) params = params.set('before', before);

    return this.http.get<{ items: CapitalRaidSeason[] }>(`${this.baseUrl}/clans/${encodedTag}/capitalraidseasons`, {
      headers: this.getHeaders(),
      params
    }).pipe(
      map(response => response.items),
      catchError(this.handleError)
    );
  }

  // Player Information
  getPlayerInfo(playerTag: string): Observable<PlayerInfo> {
    const encodedTag = encodeURIComponent(playerTag);
    return this.http.get<PlayerInfo>(`${this.baseUrl}/players/${encodedTag}`, {
      headers: this.getHeaders()
    }).pipe(
      catchError(this.handleError)
    );
  }

  // Search Clans
  searchClans(params: {
    name?: string;
    warFrequency?: string;
    locationId?: number;
    minMembers?: number;
    maxMembers?: number;
    minClanPoints?: number;
    minClanLevel?: number;
    limit?: number;
    after?: string;
    before?: string;
    labelIds?: string;
  }): Observable<{ items: ClanInfo[] }> {
    let httpParams = new HttpParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        httpParams = httpParams.set(key, value.toString());
      }
    });

    return this.http.get<{ items: ClanInfo[] }>(`${this.baseUrl}/clans`, {
      headers: this.getHeaders(),
      params: httpParams
    }).pipe(
      catchError(this.handleError)
    );
  }

  // League Information
  getLeagues(limit?: number, after?: string, before?: string): Observable<any[]> {
    let params = new HttpParams();
    
    if (limit) params = params.set('limit', limit.toString());
    if (after) params = params.set('after', after);
    if (before) params = params.set('before', before);

    return this.http.get<{ items: any[] }>(`${this.baseUrl}/leagues`, {
      headers: this.getHeaders(),
      params
    }).pipe(
      map(response => response.items),
      catchError(this.handleError)
    );
  }

  getWarLeagues(limit?: number, after?: string, before?: string): Observable<any[]> {
    let params = new HttpParams();
    
    if (limit) params = params.set('limit', limit.toString());
    if (after) params = params.set('after', after);
    if (before) params = params.set('before', before);

    return this.http.get<{ items: any[] }>(`${this.baseUrl}/warleagues`, {
      headers: this.getHeaders(),
      params
    }).pipe(
      map(response => response.items),
      catchError(this.handleError)
    );
  }

  // Location Information
  getLocations(limit?: number, after?: string, before?: string): Observable<any[]> {
    let params = new HttpParams();
    
    if (limit) params = params.set('limit', limit.toString());
    if (after) params = params.set('after', after);
    if (before) params = params.set('before', before);

    return this.http.get<{ items: any[] }>(`${this.baseUrl}/locations`, {
      headers: this.getHeaders(),
      params
    }).pipe(
      map(response => response.items),
      catchError(this.handleError)
    );
  }

  getLocationInfo(locationId: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/locations/${locationId}`, {
      headers: this.getHeaders()
    }).pipe(
      catchError(this.handleError)
    );
  }

  // Labels
  getClanLabels(limit?: number, after?: string, before?: string): Observable<Label[]> {
    let params = new HttpParams();
    
    if (limit) params = params.set('limit', limit.toString());
    if (after) params = params.set('after', after);
    if (before) params = params.set('before', before);

    return this.http.get<{ items: Label[] }>(`${this.baseUrl}/labels/clans`, {
      headers: this.getHeaders(),
      params
    }).pipe(
      map(response => response.items),
      catchError(this.handleError)
    );
  }

  getPlayerLabels(limit?: number, after?: string, before?: string): Observable<Label[]> {
    let params = new HttpParams();
    
    if (limit) params = params.set('limit', limit.toString());
    if (after) params = params.set('after', after);
    if (before) params = params.set('before', before);

    return this.http.get<{ items: Label[] }>(`${this.baseUrl}/labels/players`, {
      headers: this.getHeaders(),
      params
    }).pipe(
      map(response => response.items),
      catchError(this.handleError)
    );
  }

  // Utility Methods
  encodeTag(tag: string): string {
    return encodeURIComponent(tag);
  }


  async getCompleteClanData(clanTag: string): Promise<{
    clanInfo: ClanInfo | null;
    members: ClanMember[];
    currentWar?: WarInfo | null;
    warLog: WarLogEntry[];
    capitalRaids: CapitalRaidSeason[];
  }> {
    try {
      const [clanInfo, members, currentWar, warLog, capitalRaids] = await Promise.allSettled([
        firstValueFrom(this.getClanInfo(clanTag)),
        firstValueFrom(this.getClanMembers(clanTag)),
        firstValueFrom(this.getCurrentWar(clanTag)),
        firstValueFrom(this.getWarLog(clanTag, 20)),
        firstValueFrom(this.getCapitalRaidSeasons(clanTag, 10))
      ]);

      return {
        clanInfo: clanInfo.status === 'fulfilled' ? clanInfo.value : null,
        members: members.status === 'fulfilled' ? members.value : [],
        currentWar: currentWar.status === 'fulfilled' ? currentWar.value : null,
        warLog: warLog.status === 'fulfilled' ? warLog.value : [],
        capitalRaids: capitalRaids.status === 'fulfilled' ? capitalRaids.value : []
      };
    } catch (error) {
      console.error('Error fetching complete clan data:', error);
      throw error;
    }
  }
}
