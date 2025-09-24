import { Component, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { FilePicker } from '@capawesome/capacitor-file-picker';
import { Capacitor } from '@capacitor/core';
import { SupabaseService } from '../services/supabase.service';
import { ActionSheetController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage {
  wallpapers: string[] = [];
  uploading: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private supabaseService: SupabaseService,
    private ngZone: NgZone,
    private actionSheetController: ActionSheetController
  ) {}

  goToUpdate() {
    this.router.navigate(['/update']);
  }

  async addWallpaper() {
    console.log('Botón presionado');

    if (Capacitor.getPlatform() === 'web') {
      console.warn('El selector de imágenes solo funciona en Android/iOS');
      return;
    }

    try {
      const perm = await FilePicker.requestPermissions();
      console.log('Permisos:', perm);
      const result = await FilePicker.pickImages({ readData: true });
      console.log('Resultado picker:', result);

      if (result.files.length > 0) {
        this.ngZone.run(() => this.uploading = true);
        await new Promise(r => setTimeout(r, 50)); 
        for (const file of result.files) {
          if (file.data) {
            const fileName = `wallpaper_${Date.now()}.jpg`;
            const base64Data = file.data;

            try {
              await this.supabaseService.uploadImage(fileName, base64Data);
              const publicUrl = this.supabaseService.getPublicUrl(fileName);
              this.ngZone.run(() => this.wallpapers.push(publicUrl));
              console.log('Subida exitosa. URL pública:', publicUrl);
            } catch (err) {
              console.error('Error al subir a Supabase:', err);
            }
          } else {
            console.warn('Archivo sin data, no se puede mostrar');
          }
        }
      }
    } catch (error: any) {
      console.error('Error al elegir imagen: ', error.message ?? error);
    } finally {
      this.ngZone.run(() => this.uploading = false);
    }
  }
  async openWallpaperActions(wall: string) {
  const actionSheet = await this.actionSheetController.create({
    header: 'Actions',
    cssClass: 'my-custom-action-sheet', 
    buttons: [
      {
        text: 'Pantalla de bloqueo',
        handler: () => {
          console.log('Elegida: Pantalla de bloqueo', wall);
        }
      },
      {
        text: 'Pantalla de inicio',
        handler: () => {
          console.log('Elegida: Pantalla de inicio', wall);
        }
      },
      {
        text: 'Cancelar',
        role: 'cancel',
        handler: () => {
          console.log('Cancel clicked');
        }
      }
    ]
  });

  await actionSheet.present();
}


  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }
}
