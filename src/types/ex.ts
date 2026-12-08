export interface ExCharacter {
  id: string;
  badge: string;
  name: string;
  description: string;
  image: string;
  accentColor: string;
  bgTint: string;
  isShadow: boolean;
  toxicity: number;
  selectable?: boolean;
}