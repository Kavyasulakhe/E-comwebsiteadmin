// assets
import {
  IconWindmill,
  IconSettings,
  IconUser,
  IconPaperBag,
  IconCurrencyRupee
} from '@tabler/icons-react';

// constants
const icons = {
  IconWindmill,
  IconSettings,
  IconUser,
  IconPaperBag,
  IconCurrencyRupee
};

// ==============================|| PAPER UTILITIES MENU ITEMS ||============================== //

const paperUtilities = {
  id: 'paper-utilities',
  title: 'Pages',
  type: 'group',
  children: [
    {
      id: 'mcq',
      title: 'MCQ',
      type: 'collapse',
      icon: icons.IconPaperBag,
      children: [
        {
          id: 'mcq-category',
          title: 'MCQ Category',
          type: 'item',
          url: '/papers/mcq-category',
          breadcrumbs: false
        },
        {
          id: 'mcq-stream',
          title: 'MCQ Stream',
          type: 'item',
          url: '/papers/mcq-stream',
          breadcrumbs: false
        },
        {
          id: 'mcq-topic',
          title: 'MCQ Topic',
          type: 'item',
          url: '/papers/mcq-topic',
          breadcrumbs: false
        },
        {
          id: 'Excel File',
          title: 'Excel File',
          type: 'item',
          url: '/papers/excelfile',
          breadcrumbs: false
        }
      ]
    },
    {
      id: 'question-papers',
      title: 'Question Papers',
      type: 'collapse',
      icon: icons.IconPaperBag,
      children: [
        {
          id: 'question-paper-category',
          title: 'Question Paper Category',
          type: 'item',
          url: '/papers/question-paper-category',
          breadcrumbs: false
        },
        {
          id: 'subject-stream',
          title: 'Subject Stream',
          type: 'item',
          url: '/papers/subject-stream',
          breadcrumbs: false
        },
        {
          id: 'question-paper-topic',
          title: 'Question Paper Topic',
          type: 'item',
          url: '/papers/question-paper-topic',
          breadcrumbs: false
        }
      ]
    },
    {
      id: 'payments',
      title: 'Payments',
      type: 'item',
      url: '/papers/payments',
      icon: icons.IconCurrencyRupee,
      breadcrumbs: false
    },
    {
      id: 'users',
      title: 'Users',
      type: 'item',
      url: '/papers/users',
      icon: icons.IconUser,
      breadcrumbs: false
    },
    {
      id: 'settings',
      title: 'Settings',
      type: 'item',
      url: '/papers/settings',
      icon: icons.IconSettings,
      breadcrumbs: false
    }
  ]
};

export default paperUtilities;
