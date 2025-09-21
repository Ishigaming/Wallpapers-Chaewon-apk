import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonComponent } from '../components/button/button.component';
import { InputComponent } from '../components/input/input.component';

@NgModule({
    declarations: [
    InputComponent,
    ButtonComponent,    
  ],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TranslateModule
  ],
  exports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TranslateModule,
    InputComponent,
    ButtonComponent,
  ]
})
export class SharedModule {}
