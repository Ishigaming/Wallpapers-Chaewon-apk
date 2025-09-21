import { Component, Input } from '@angular/core';
import { IonicModule } from "@ionic/angular";
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  standalone: false,
})
export class ButtonComponent {
  @Input() text: string = 'Button';
  @Input() expand: 'block' | 'full' | undefined = 'block';
  @Input() color: string = 'primary';
}
