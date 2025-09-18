// assets
import { IconDashboard, IconLayoutDashboard } from '@tabler/icons-react';

// constant
const icons = { IconLayoutDashboard, IconDashboard };

// ==============================|| DASHBOARD MENU ITEMS ||============================== //

const paper = {
  id: 'paper',
  title: 'Papers',
  type: 'group',
  children: [
    {
      id: 'default-paper',
      title: 'Papers',
      type: 'item',
      url: '/papers',
      icon: icons.IconLayoutDashboard,
      breadcrumbs: false
    }
  ]
};

export default paper;
