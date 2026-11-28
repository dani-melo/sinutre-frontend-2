
import type { Icon } from '@phosphor-icons/react';

import {
  AppleLogo,
  ChartLineUp,
  Gear,
  House,
  User,
  ForkKnife,
} from '@phosphor-icons/react';

export interface NavItem {
  id: string;
  label: string;
  Icon: Icon;
  to: string;
}

export const NAV_ITEMS: readonly NavItem[] = [

  {
    id: 'home',
    label: 'Início',
    Icon: House,
    to: '/',
  },

  {
    id: 'profile',
    label: 'Perfil',
    Icon: User,
    to: '/profile',
  },

  {
    id: 'diet',
    label: 'Dieta',
    Icon: AppleLogo,
    to: '/foods',
  },

  {
    id: 'meals',
    label: 'Refeições',
    Icon: ForkKnife,
    to: '/meals',
  },

  {
    id: 'progress',
    label: 'Progresso',
    Icon: ChartLineUp,
    to: '/stats',
  },

  {
    id: 'settings',
    label: 'Configurações',
    Icon: Gear,
    to: '/settings',
  },

] as const;
