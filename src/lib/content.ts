export interface Block {
  type: string;
  level?: number;
  text?: string;
  items?: string[];
  links?: { label: string; href: string; note: string }[];
}
export interface Page { title: string; sourceModified: string; blocks: Block[] }
