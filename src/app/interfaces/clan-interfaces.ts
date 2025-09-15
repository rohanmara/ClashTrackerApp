export interface ClanInfo {
    tag: string;
    name: string;
    type: string;
    description: string;
    location: {
      id: number;
      name: string;
      isCountry: boolean;
      countryCode: string;
    };
    badgeUrls: {
      small: string;
      large: string;
      medium: string;
    };
    clanLevel: number;
    clanPoints: number;
    clanVersusPoints: number;
    requiredTrophies: number;
    requiredTownhallLevel: number;
    warFrequency: string;
    warWinStreak: number;
    warWins: number;
    warTies: number;
    warLosses: number;
    isWarLogPublic: boolean;
    warLeague: {
      id: number;
      name: string;
    };
    members: number;
    memberList: ClanMember[];
    labels: Label[];
  }

  export interface ClanMember {
    tag: string;
    name: string;
    role: string;
    expLevel: number;
    league: {
      id: number;
      name: string;
      iconUrls: {
        small: string;
        tiny: string;
        medium: string;
      };
    };
    trophies: number;
    versusTrophies: number;
    clanRank: number;
    previousClanRank: number;
    donations: number;
    donationsReceived: number;
    townHallLevel: number;
    builderHallLevel: number;
    playerHouse: {
      elements: any[];
    };
    achievements: Achievement[];
    versusBattleWinCount: number;
    attackWins: number;
    defenseWins: number;
    bestTrophies: number;
    bestVersusTrophies: number;
    bestBuilderBaseTrophies: number;
    warStars: number;
    labels: Label[];
    troops: Troop[];
    heroes: Hero[];
    spells: Spell[];
  }
  
  export interface WarInfo {
    state: string;
    teamSize: number;
    attacksPerMember: number;
    preparationStartTime: string;
    startTime: string;
    endTime: string;
    clan: WarClan;
    opponent: WarClan;
  }
  
  export interface WarClan {
    tag: string;
    name: string;
    badgeUrls: {
      small: string;
      large: string;
      medium: string;
    };
    clanLevel: number;
    attacks: number;
    stars: number;
    destructionPercentage: number;
    members: WarMember[];
  }
  
  export interface WarMember {
    tag: string;
    name: string;
    townHallLevel: number;
    mapPosition: number;
    attacks?: WarAttack[];
    opponentAttacks?: WarAttack[];
    bestOpponentAttack?: WarAttack;
  }
  
  export interface WarAttack {
    attackerTag: string;
    defenderTag: string;
    stars: number;
    destructionPercentage: number;
    order: number;
    duration: number;
  }
  
  export interface WarLogEntry {
    result: string;
    endTime: string;
    teamSize: number;
    attacksPerMember: number;
    clan: WarClan;
    opponent: WarClan;
  }
  
  export interface CapitalRaidSeason {
    state: string;
    startTime: string;
    endTime: string;
    capitalTotalLoot: number;
    raidsCompleted: number;
    totalAttacks: number;
    enemyDistrictsDestroyed: number;
    offensiveReward: number;
    defensiveReward: number;
    members: CapitalRaidMember[];
    attackLog: CapitalRaidAttack[];
  }
  
  export interface CapitalRaidMember {
    tag: string;
    name: string;
    attacks: number;
    attackLimit: number;
    bonusAttackLimit: number;
    capitalResourcesLooted: number;
  }
  
  export interface CapitalRaidAttack {
    attacker: {
      tag: string;
      name: string;
    };
    destructionPercent: number;
    stars: number;
    districts: CapitalDistrict[];
  }
  
  export interface CapitalDistrict {
    id: number;
    name: string;
    districtHallLevel: number;
    destructionPercent: number;
    attackCount: number;
    totalLooted: number;
  }
  
  export interface Label {
    id: number;
    name: string;
    iconUrls: {
      small: string;
      medium: string;
    };
  }
  
  export interface Achievement {
    name: string;
    stars: number;
    value: number;
    target: number;
    info: string;
    completionInfo: string;
    village: string;
  }
  
  export interface Troop {
    name: string;
    level: number;
    maxLevel: number;
    village: string;
  }
  
  export interface Hero {
    name: string;
    level: number;
    maxLevel: number;
    village: string;
    equipment?: any[];
  }
  
  export interface Spell {
    name: string;
    level: number;
    maxLevel: number;
    village: string;
  }
  
  export interface PlayerInfo {
    tag: string;
    name: string;
    townHallLevel: number;
    townHallWeaponLevel: number;
    expLevel: number;
    trophies: number;
    bestTrophies: number;
    warStars: number;
    attackWins: number;
    defenseWins: number;
    builderHallLevel: number;
    versusTrophies: number;
    bestVersusTrophies: number;
    bestBuilderBaseTrophies: number;
    versusBattleWins: number;
    role: string;
    warPreference: string;
    donations: number;
    donationsReceived: number;
    clan: {
      tag: string;
      name: string;
      clanLevel: number;
      badgeUrls: {
        small: string;
        large: string;
        medium: string;
      };
    };
    league: {
      id: number;
      name: string;
      iconUrls: {
        small: string;
        tiny: string;
        medium: string;
      };
    };
    builderBaseLeague: {
      id: number;
      name: string;
    };
    achievements: Achievement[];
    troops: Troop[];
    heroes: Hero[];
    spells: Spell[];
    labels: Label[];
    playerHouse: {
      elements: any[];
    };
  }