import { Injectable } from '@angular/core';
import { ClanInfo } from '../interfaces/clan-interfaces';

export interface ClanMember {
  id: string;
  clanId: string;
  name: string;
  tag: string;
  role: 'leader' | 'coLeader' | 'elder' | 'member';
  townHallLevel: number;
  league: string;
  trophies: number;
  warStars: number;
  donations: number;
  donationsReceived: number;
  lastSeen?: Date;
}

export interface WarData {
  id: string;
  clanId: string;
  warId: string;
  state: 'preparation' | 'inWar' | 'warEnded';
  teamSize: number;
  attacksPerMember: number;
  startTime: Date;
  endTime: Date;
  opponent: {
    tag: string;
    name: string;
    level: number;
    members: number;
  };
  result?: 'win' | 'lose' | 'tie';
  destructionPercentage?: number;
  stars?: number;
  attacks: WarAttack[];
  createdAt: Date;
}

export interface WarAttack {
  id: string;
  warId: string;
  attacker: {
    tag: string;
    name: string;
    townHallLevel: number;
  };
  defender: {
    tag: string;
    name: string;
    townHallLevel: number;
  };
  stars: number;
  destructionPercentage: number;
  order: number;
  duration: number;
}

export interface ClanCapitalData {
  id: string;
  clanId: string;
  capitalHallLevel: number;
  districts: CapitalDistrict[];
  raidWeekend: {
    state: 'notInRaid' | 'raidWeekend';
    startTime?: Date;
    endTime?: Date;
    attacksUsed: number;
    attacksTotal: number;
    districtsDestroyed: number;
    districtsTotal: number;
  };
  lastUpdated: Date;
}

export interface CapitalDistrict {
  id: string;
  name: string;
  level: number;
  maxLevel: number;
  buildings: CapitalBuilding[];
}

export interface CapitalBuilding {
  id: string;
  name: string;
  level: number;
  maxLevel: number;
  x: number;
  y: number;
}

export interface Reminder {
  id: string;
  clanId: string;
  title: string;
  description: string;
  type: 'upgrade' | 'war' | 'donation' | 'custom';
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomGoal {
  id: string;
  clanId: string;
  title: string;
  description: string;
  target: number;
  current: number;
  unit: string;
  deadline?: Date;
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private dbName = 'ClashTrackerDB';
  private version = 1;
  private db: IDBDatabase | null = null;

  constructor() {
    this.initDB();
  }

  private async initDB(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => {
        console.error('Failed to open IndexedDB:', request.error);
        reject(request.error);
      };

      request.onsuccess = () => {
        this.db = request.result;
        console.log('IndexedDB initialized successfully');
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        this.createObjectStores(db);
      };
    });
  }

  private createObjectStores(db: IDBDatabase): void {
    // Clans store
    if (!db.objectStoreNames.contains('clans')) {
      const clanStore = db.createObjectStore('clans', { keyPath: 'id' });
      clanStore.createIndex('tag', 'tag', { unique: true });
      clanStore.createIndex('name', 'name');
    }

    // Clan Members store
    if (!db.objectStoreNames.contains('clanMembers')) {
      const memberStore = db.createObjectStore('clanMembers', { keyPath: 'id' });
      memberStore.createIndex('clanId', 'clanId');
      memberStore.createIndex('tag', 'tag', { unique: true });
    }

    // War Data store
    if (!db.objectStoreNames.contains('warData')) {
      const warStore = db.createObjectStore('warData', { keyPath: 'id' });
      warStore.createIndex('clanId', 'clanId');
      warStore.createIndex('warId', 'warId', { unique: true });
      warStore.createIndex('startTime', 'startTime');
    }

    // Clan Capital store
    if (!db.objectStoreNames.contains('clanCapital')) {
      const capitalStore = db.createObjectStore('clanCapital', { keyPath: 'id' });
      capitalStore.createIndex('clanId', 'clanId', { unique: true });
    }

    // Reminders store
    if (!db.objectStoreNames.contains('reminders')) {
      const reminderStore = db.createObjectStore('reminders', { keyPath: 'id' });
      reminderStore.createIndex('clanId', 'clanId');
      reminderStore.createIndex('dueDate', 'dueDate');
      reminderStore.createIndex('isCompleted', 'isCompleted');
    }

    // Custom Goals store
    if (!db.objectStoreNames.contains('customGoals')) {
      const goalsStore = db.createObjectStore('customGoals', { keyPath: 'id' });
      goalsStore.createIndex('clanId', 'clanId');
      goalsStore.createIndex('deadline', 'deadline');
      goalsStore.createIndex('isCompleted', 'isCompleted');
    }
  }

  private async ensureDB(): Promise<IDBDatabase> {
    if (!this.db) {
      await this.initDB();
    }
    return this.db!;
  }

  // Clan Management
  async saveClan(clan: ClanInfo): Promise<void> {
    let localClans = localStorage.getItem('clans');
    let allClans :ClanInfo[] = localClans ? JSON.parse(localClans) : [];

    if(!allClans) allClans = [];

    allClans.push(clan);

    localStorage.setItem('clans',JSON.stringify(allClans))
  }

  async getClans(): Promise<ClanInfo[]> {
    let localClans = localStorage.getItem('clans');
    let allClans :ClanInfo[] = localClans ? JSON.parse(localClans) : [];

    return allClans;
  }

  async getClan(id: string): Promise<ClanInfo | null> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['clans'], 'readonly');
    const store = transaction.objectStore('clans');
    
    return new Promise((resolve, reject) => {
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  async deleteClan(id: string): Promise<void> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['clans'], 'readwrite');
    const store = transaction.objectStore('clans');
    
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // Clan Members
  async saveClanMembers(clanId: string, members: ClanMember[]): Promise<void> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['clanMembers'], 'readwrite');
    const store = transaction.objectStore('clanMembers');
    
    // Clear existing members for this clan
    const index = store.index('clanId');
    const clearRequest = index.getAll(clanId);
    
    return new Promise((resolve, reject) => {
      clearRequest.onsuccess = () => {
        const existingMembers = clearRequest.result;
        const deletePromises = existingMembers.map(member => {
          return new Promise<void>((deleteResolve, deleteReject) => {
            const deleteRequest = store.delete(member.id);
            deleteRequest.onsuccess = () => deleteResolve();
            deleteRequest.onerror = () => deleteReject(deleteRequest.error);
          });
        });
        
        Promise.all(deletePromises).then(() => {
          // Add new members
          const addPromises = members.map(member => {
            return new Promise<void>((addResolve, addReject) => {
              const addRequest = store.add(member);
              addRequest.onsuccess = () => addResolve();
              addRequest.onerror = () => addReject(addRequest.error);
            });
          });
          
          Promise.all(addPromises).then(() => resolve()).catch(reject);
        }).catch(reject);
      };
      clearRequest.onerror = () => reject(clearRequest.error);
    });
  }

  async getClanMembers(clanId: string): Promise<ClanMember[]> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['clanMembers'], 'readonly');
    const store = transaction.objectStore('clanMembers');
    const index = store.index('clanId');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(clanId);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // War Data
  async saveWarData(warData: WarData): Promise<void> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['warData'], 'readwrite');
    const store = transaction.objectStore('warData');
    
    return new Promise((resolve, reject) => {
      const request = store.put(warData);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getWarHistory(clanId: string, limit: number = 50): Promise<WarData[]> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['warData'], 'readonly');
    const store = transaction.objectStore('warData');
    const index = store.index('clanId');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(clanId);
      request.onsuccess = () => {
        const wars = request.result
          .sort((a, b) => b.startTime.getTime() - a.startTime.getTime())
          .slice(0, limit);
        resolve(wars);
      };
      request.onerror = () => reject(request.error);
    });
  }

  // Clan Capital
  async saveClanCapitalData(capitalData: ClanCapitalData): Promise<void> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['clanCapital'], 'readwrite');
    const store = transaction.objectStore('clanCapital');
    
    capitalData.lastUpdated = new Date();
    
    return new Promise((resolve, reject) => {
      const request = store.put(capitalData);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getClanCapitalData(clanId: string): Promise<ClanCapitalData | null> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['clanCapital'], 'readonly');
    const store = transaction.objectStore('clanCapital');
    const index = store.index('clanId');
    
    return new Promise((resolve, reject) => {
      const request = index.get(clanId);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  // Reminders
  async saveReminder(reminder: Reminder): Promise<void> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['reminders'], 'readwrite');
    const store = transaction.objectStore('reminders');
    
    reminder.updatedAt = new Date();
    if (!reminder.createdAt) {
      reminder.createdAt = new Date();
    }
    
    return new Promise((resolve, reject) => {
      const request = store.put(reminder);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getReminders(clanId: string): Promise<Reminder[]> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['reminders'], 'readonly');
    const store = transaction.objectStore('reminders');
    const index = store.index('clanId');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(clanId);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async deleteReminder(id: string): Promise<void> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['reminders'], 'readwrite');
    const store = transaction.objectStore('reminders');
    
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // Custom Goals
  async saveCustomGoal(goal: CustomGoal): Promise<void> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['customGoals'], 'readwrite');
    const store = transaction.objectStore('customGoals');
    
    goal.updatedAt = new Date();
    if (!goal.createdAt) {
      goal.createdAt = new Date();
    }
    
    return new Promise((resolve, reject) => {
      const request = store.put(goal);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getCustomGoals(clanId: string): Promise<CustomGoal[]> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['customGoals'], 'readonly');
    const store = transaction.objectStore('customGoals');
    const index = store.index('clanId');
    
    return new Promise((resolve, reject) => {
      const request = index.getAll(clanId);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async deleteCustomGoal(id: string): Promise<void> {
    const db = await this.ensureDB();
    const transaction = db.transaction(['customGoals'], 'readwrite');
    const store = transaction.objectStore('customGoals');
    
    return new Promise((resolve, reject) => {
      const request = store.delete(id);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // Utility Methods
  async clearAllData(): Promise<void> {
    const db = await this.ensureDB();
    const storeNames = ['clans', 'clanMembers', 'warData', 'clanCapital', 'reminders', 'customGoals'];
    
    const promises = storeNames.map(storeName => {
      return new Promise<void>((resolve, reject) => {
        const transaction = db.transaction([storeName], 'readwrite');
        const store = transaction.objectStore(storeName);
        const request = store.clear();
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    });
    
    await Promise.all(promises);
  }

  async exportData(): Promise<any> {
    const clans : ClanInfo[] = await this.getClans();
    const exportData: any = { clans: [] };
    
    for (const clan of clans) {
      // const [members, wars, capital, reminders, goals] = await Promise.all([
      //   this.getClanMembers(clan.),
      //   this.getWarHistory(clan.id),
      //   this.getClanCapitalData(clan.id),
      //   this.getReminders(clan.id),
      //   this.getCustomGoals(clan.id)
      // ]);
      
      // exportData.clans.push({
      //   clan,
      //   members,
      //   wars,
      //   capital,
      //   reminders,
      //   goals
      // });
    }
    
    return exportData;
  }

  async importData(data: any): Promise<void> {
    await this.clearAllData();
    
    for (const clanData of data.clans) {
      await this.saveClan(clanData.clan);
      
      if (clanData.members?.length) {
        await this.saveClanMembers(clanData.clan.id, clanData.members);
      }
      
      if (clanData.wars?.length) {
        for (const war of clanData.wars) {
          await this.saveWarData(war);
        }
      }
      
      if (clanData.capital) {
        await this.saveClanCapitalData(clanData.capital);
      }
      
      if (clanData.reminders?.length) {
        for (const reminder of clanData.reminders) {
          await this.saveReminder(reminder);
        }
      }
      
      if (clanData.goals?.length) {
        for (const goal of clanData.goals) {
          await this.saveCustomGoal(goal);
        }
      }
    }
  }
}
