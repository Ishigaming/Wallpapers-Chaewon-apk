import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from 'src/app/services/auth.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false,
})
export class RegisterPage implements OnInit {
name: string = '';
lastname: string = '';
email: string = '';
password: string = '';

  constructor(
    private router: Router,
    private translate: TranslateService,
    private toastController: ToastController,
    private authService: AuthService,
  ) { }

  ngOnInit() {
  }

  async onRegister() {
    try {
      await this.authService.register(this.name, this.lastname, this.email, this.password);
      const toast = await this.toastController.create({
        message: this.translate.instant('Register Success'),
        duration: 2000,
        color: 'success' 
      });
      toast.present();

      this.router.navigate(['/login']);
    }catch (error: any) {
      const toast = await this.toastController.create({
        message: error.message || this.translate.instant('Register error'),
        duration: 3000,
        color: 'danger'
      });
      toast.present();
    }
  }
  changeLanguaje(lang: string) { 
    this.translate.use(lang);
  }
}
