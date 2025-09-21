import { Component, OnInit } from '@angular/core';
import { Authservice } from 'src/services/authservice';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {
  email = "";
  password = ""; 

  constructor(private auth: Authservice, private translate: TranslateService) { }

  ngOnInit() {
  }
  async onLogin() {
    try {
      await this.auth.login(this.email, this.password);
      alert('Sesion iniciada');
    } catch (e) {
      alert('Error ' + e);
    }
  }

  async onRegister() {
    try {
      await this.auth.register(this.email, this.password);
      alert('Usuario registrado');
    } catch (e) {
      alert('Error: ' + e);
    }
  }
  changeLanguage(lang: string) {
    this.translate.use(lang);
  }

}
