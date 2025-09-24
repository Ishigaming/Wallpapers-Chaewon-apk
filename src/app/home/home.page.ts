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
    console.log('Hiciste clic en la imagen:', wall); 
    const actionSheet = await this.actionSheetController.create({
      header: 'Actions',
      cssClass: 'my-custom-action-sheet', 
      buttons: [
        {
          text: 'Pantalla de bloqueo',
          handler: async () => {
            console.log('Elegida: Pantalla de bloqueo', wall);
            await this.setWallpaper(wall, 'lock'); 
          }
        },
        {
          text: 'Pantalla de inicio',
          handler: async () => {
            console.log('Elegida: Pantalla de inicio', wall);
            await this.setWallpaper(wall, 'home'); 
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
  private async setWallpaper(imageUrl: string, screenType: 'home' | 'lock') {
    if (Capacitor.isNativePlatform()) {
      try {
        await this.setWallpaper(imageUrl, screenType);
        console.log(`Fondo de pantalla actualizado con éxito en la pantalla de ${screenType === 'home' ? 'inicio' : 'bloqueo'}.`);
      } catch (error) {
        console.error('Error al establecer el fondo de pantalla:', error);
      }
    } else {
      console.warn('Cambiar fondo de pantalla solo funciona en dispositivos móviles.');
    }
  }
  async logout() {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }
}