
export enum RealmLevel {
  NHAT_GIAI = "Nhất Giai",
  NHI_GIAI = "Nhị Giai",
  TAM_GIAI = "Tam Giai",
  TU_GIAI = "Tứ Giai",
  NGU_GIAI = "Ngũ Giai",
}

export interface MapRegion {
  name: string;
  imageDescription: string;
  cityCenter: string;
  guardian: string;
  population: number;
  factions: string[];
  mortalCount: number;
  presentRealms: string[];
}

export interface Character {
  name: string;
  age: number;
  background: string;
  realm: string;
  personality: string;
}

export interface Faction {
  name: string;
  members: string[];
  servants: number;
  realmDistribution: { realm: string; count: number }[];
  location: string;
  allies: string[];
  enemies: string[];
  business: string;
  resources: string;
  currentActions: string;
}

export interface AnalysisSession {
  id: number;
  timestamp: string;
  inputText: string;
  mapData: MapRegion[];
  characterData: Character[];
  factionData: Faction[];
  realmData: string[];
}
