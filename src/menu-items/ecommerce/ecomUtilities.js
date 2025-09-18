// assets
import { IconTypography, IconPalette, IconShadow, IconWindmill, IconSettings, IconUser, IconPaperBag } from '@tabler/icons-react';

// constant
const icons = {
  IconTypography,
  IconPalette,
  IconShadow,
  IconWindmill,
  IconSettings,
  IconUser,
  IconPaperBag
};

// ==============================|| UTILITIES MENU ITEMS ||============================== //

const ecomUtilities = {
  id: 'pages',
  title: 'Pages',
  type: 'group',
 children: [
     {
       id: 'Masters',
       title: 'Masters',
       type: 'collapse',
       icon: icons.IconAd2,
       url: null,
       children: [
         {
           id: 'Category',
           title: 'Category',
           type: 'item',
           url: '/ecommerce/Category',
           breadcrumbs: false
         }
       ]
     },
      {
       id: 'Ecommerce',
       title: 'Ecommerce',
       type: 'collapse',
       icon: icons.IconAd2,
       url: null,
       children: [
         {
           id: 'Product',
           title: 'Product',
           type: 'item',
           url: '/ecommerce/Product',
           breadcrumbs: false
         },
         {
           id: 'Inventory',
           title: 'Inventory',
           type: 'item',
           url: '/ecommerce/Description',
           breadcrumbs: false
         }
       ]
     },
    {
       id: 'Users',
       title: 'Users',
       type: 'collapse',
       icon: icons.IconAd2,
       url: null,
       children: [
         {
           id: 'Users',
           title: 'Users',
           type: 'item',
           url: '/ecommerce/Users',
           breadcrumbs: false
         },
           {
           id: 'Customer',
           title: 'customers',
           type: 'item',
           url: '/ecommerce/customers',
           breadcrumbs: false
         }

       ]
     },
    {
      id: 'settings',
      title: 'Settings',
      type: 'item',
      url: '/ecommerce/settings',
      icon: icons.IconSettings,
      breadcrumbs: false
    }
  ]
};



export default ecomUtilities;
