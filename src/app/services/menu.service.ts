import { Injectable } from '@angular/core';
import { MENU, MenuSection } from '../data/menu.data';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  sections: MenuSection[] = MENU;

  selectedSectionId: number = this.sections[0].id;

  selectedItemsMap: Record<number, number[]> = {};

  constructor() {
    for (const section of this.sections) {
      this.selectedItemsMap[section.id] = [];
    }
  }

  setSelectedSection(sectionId: number): void {
    this.selectedSectionId = sectionId;
  }

  getSelectedSection(): MenuSection {
    return this.sections.find(section => section.id === this.selectedSectionId)!;
  }

  getCurrentItems() {
    return this.getSelectedSection().items;
  }

  toggleItem(itemId: number): void {
    const currentSectionId = this.selectedSectionId;
    const selectedItems = this.selectedItemsMap[currentSectionId];

    if (selectedItems.includes(itemId)) {
      this.selectedItemsMap[currentSectionId] = selectedItems.filter(id => id !== itemId);
    } else {
      this.selectedItemsMap[currentSectionId] = [...selectedItems, itemId];
    }
  }

  isItemSelected(itemId: number): boolean {
    return this.selectedItemsMap[this.selectedSectionId].includes(itemId);
  }

  getSelectedCount(): number {
    return this.selectedItemsMap[this.selectedSectionId].length;
  }

  getTotalValue(): number {
    const currentSection = this.getSelectedSection();
    const selectedItems = this.selectedItemsMap[this.selectedSectionId];

    return currentSection.items
      .filter(item => selectedItems.includes(item.id))
      .reduce((sum, item) => sum + item.value, 0);
  }
}
