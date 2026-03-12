export interface MenuItem {
  id: number;
  name: string;
  value: number;
}

export interface MenuSection {
  id: number;
  name: string;
  items: MenuItem[];
}

export const MENU: MenuSection[] = [
  {
    id: 1,
    name: 'Тип 1',
    items: [
      { id: 101, name: 'Item 1', value: 20 },
      { id: 102, name: 'Item 2', value: 30 },
      { id: 103, name: 'Item 3', value: 40 },
      { id: 104, name: 'Item 4', value: 50 }
    ]
  },
  {
    id: 2,
    name: 'Тип 2',
    items: [
      { id: 201, name: 'Item 1', value: 10 },
      { id: 202, name: 'Item 2', value: 15 },
      { id: 203, name: 'Item 3', value: 25 }
    ]
  }
];
