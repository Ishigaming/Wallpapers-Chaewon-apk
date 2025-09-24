import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {
  name = '';
  lastname = '';
  email = '';
  password = '';
  

  constructor(
    private auth: AuthService,
    private translate: TranslateService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  async onLogin() {
    try {
      await this.auth.login(this.email, this.password);

      this.router.navigate(['/home']);

      const toast = await this.toastCtrl.create({
        message: 'Sesión iniciada correctamente',
        duration: 2000,
        color: 'success',
      });
      toast.present();
    } catch (e: any) {
      const toast = await this.toastCtrl.create({
        message: e.message || 'Error al iniciar sesión',
        duration: 2000,
        color: 'danger',
      });
      toast.present();
    }
  }

  async onRegister() {
    try {
      await this.auth.register(this.name, this.lastname, this.email, this.password);

      const toast = await this.toastCtrl.create({
        message: 'Usuario registrado correctamente',
        duration: 2000,
        color: 'success',
      });
      toast.present();
    } catch (e: any) {
      const toast = await this.toastCtrl.create({
        message: e.message || 'Error al registrar usuario',
        duration: 2000,
        color: 'danger',
      });
      toast.present();
    }
  }

  changeLanguage(lang: string) {
    this.translate.use(lang);
  }
}
