import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  constructor(public menuService: MenuService) {}

  selectSection(sectionId: number): void {
    this.menuService.setSelectedSection(sectionId);
  }

  toggleItem(itemId: number): void {
    this.menuService.toggleItem(itemId);
  }
}
