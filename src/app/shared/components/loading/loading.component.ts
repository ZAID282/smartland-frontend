import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.scss']
})
export class LoadingComponent {
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  @Input() message: string = '';

  getDiameter(): number {
    switch (this.size) {
      case 'small': return 30;
      case 'large': return 80;
      default: return 50;
    }
  }
}