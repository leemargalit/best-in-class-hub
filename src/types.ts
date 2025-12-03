import { LucideIcon } from 'lucide-react';

export interface CollateralLink {
  label: string;
  url: string;
}

export interface WinnerDetails {
  name: string;
  role?: string;
  avatarUrl?: string; // Optional URL for winner's photo
  links: CollateralLink[];
  descriptionPoints: string[];
}

export interface AwardCategory {
  id: string;
  title: string;
  iconName: 'Trophy' | 'Mic' | 'Presentation' | 'Zap' | 'Users' | 'Target' | 'Crown' | 'BarChart' | 'Search';
  colorTheme: 'blue' | 'purple' | 'orange' | 'gold';
  winner?: WinnerDetails; // Optional because future quarters might not have winners yet
  runnerUp?: WinnerDetails; // Added for categories with runners up
}

export interface QuarterData {
  id: string;
  label: string;
  isActive: boolean;
  categories: AwardCategory[];
}