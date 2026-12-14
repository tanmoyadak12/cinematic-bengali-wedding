import type { SectionId } from '@/types/wedding';

export interface NavItem {
  id: SectionId;
  title: string;
  color: string;
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'cover', title: 'শুভ বিবাহ', color: '#b13c3c', icon: 'M12 2l2.4 6.2L21 9.3l-4.9 4.4 1.4 6.3L12 16.8 6.5 20l1.4-6.3L3 9.3l6.6-1.1z' },
  { id: 'titli', title: 'তিতলির বিয়ে', color: '#c9622f', icon: 'M12 21C7 17 3 13.5 3 9.5 3 6.5 5.5 4 8.5 4c1.5 0 2.7.7 3.5 1.7C12.8 4.7 14 4 15.5 4 18.5 4 21 6.5 21 9.5c0 4-4 7.5-9 11.5z' },
  { id: 'soumyo', title: 'সৌম্যর বিয়ে', color: '#3f6b2f', icon: 'M8 3h8l-2 5h4L7 21l3-9H5z' },
  { id: 'gatachhora', title: 'গাঁটছড়া', color: '#a8438f', icon: 'M12 21C7 17 3 13.5 3 9.5 3 6.5 5.5 4 8.5 4c1.5 0 2.7.7 3.5 1.7C12.8 4.7 14 4 15.5 4 18.5 4 21 6.5 21 9.5c0 4-4 7.5-9 11.5z' },
  { id: 'duibari', title: 'দুই বাড়ি', color: '#2f6f8f', icon: 'M3 21V11l9-7 9 7v10h-6v-7H9v7z' },
  { id: 'onushthan', title: 'অনুষ্ঠান', color: '#c98a2e', icon: 'M7 4h10v3H7zM5 9h14l-1.5 4h-11zM6.5 15h11L12 22z' },
  { id: 'nibedon', title: 'সবিনয় নিবেদন', color: '#7c2424', icon: 'M6 2h12a2 2 0 012 2v16l-8-4-8 4V4a2 2 0 012-2z' },
  { id: 'dinkhon', title: 'দিনক্ষণ', color: '#962c2c', icon: 'M7 2v3M17 2v3M3 9h18M4 5h16a1 1 0 011 1v15H3V6a1 1 0 011-1zM12 13v3l2 2' },
  { id: 'ashben', title: 'আসবেন কিন্তু', color: '#dfb64a', icon: 'M12 2l2.4 6.2L21 9.3l-4.9 4.4 1.4 6.3L12 16.8 6.5 20l1.4-6.3L3 9.3l6.6-1.1z' },
];
