import { Component, Input } from '@angular/core';
import { IonItem, IonLabel } from "@ionic/angular/standalone";
import { IonicModule } from "@ionic/angular";
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  standalone: false,
})
export class InputComponent {
  @Input() label: string = '';
  @Input() type: string = 'text';
  @Input() placeholder: string = '';
  @Input() value: string = '';
}
