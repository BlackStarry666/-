
export enum MirrorType {
  IRON = 'IRON',
  BRONZE = 'BRONZE',
  COPPER = 'COPPER',
  SILVER = 'SILVER',
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
  OBSIDIAN = 'OBSIDIAN',
  SHINY = 'SHINY',
  CUSTOM = 'CUSTOM'
}

export interface MirrorConfig {
  name: string;
  description: string;
  cssFilter: string;
  displacementFilter: string;
  borderColor: string;
  overlayOpacity: number;
  noiseIntensity: number;
  gradient: string;
}

export interface OracleResponse {
  character: string;
  prophecy: string;
  era: string;
}
