import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { ToastController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-update',
  templateUrl: './update.page.html',
  styleUrls: ['./update.page.scss'],
  standalone: false
})
export class UpdatePage implements OnInit, OnDestroy {
  name: string = '';
  lastname: string = '';
  email: string = '';
  uid: string | undefined;

  private userSub?: Subscription;

  constructor(
    private authService: AuthService,
    private firestore: AngularFirestore,
    private toastCtrl: ToastController,
    private translate: TranslateService,
    private router: Router
  ) {}

  async ngOnInit() {
    const user = await this.authService.currentUser;
    if (!user) {
      this.router.navigate(['/login']);
      return;
    }

    this.uid = user.uid;
    this.email = user.email || '';
    this.userSub = this.firestore.collection('users').doc(this.uid).valueChanges().subscribe((doc: any) => {
        if (doc) {
          this.name = doc.name || '';
          this.lastname = doc.lastname || '';
        }
      });
  }

  async onUpdate() {
    console.log('Botón de actualizar presionado. UID:', this.uid); 
    if (!this.uid) return;

    try {
      await this.firestore.collection('users').doc(this.uid).update({
        name: this.name,
        lastname: this.lastname,
        email: this.email
      });

      const msg = this.translate.instant('PROFILE_UPDATED');
      const toast = await this.toastCtrl.create({
        message: msg,
        duration: 2000,
        color: 'success'
      });
      await toast.present();

      this.router.navigate(['/home']);
    } catch (err: any) {
      const errMsg = this.translate.instant('ERROR_UPDATING');
      const toast = await this.toastCtrl.create({
        message: err?.message ? `${errMsg}: ${err.message}` : errMsg,
        duration: 3500,
        color: 'danger'
      });
      await toast.present();
      console.error('Update error', err);
    }
  }

  changeLanguage(lang: string) {
    this.translate.use(lang);
  }

  ngOnDestroy() {
    if (this.userSub) {
      this.userSub.unsubscribe();
    }
  }
}
