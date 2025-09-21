import { Injectable } from '@angular/core';
import { Supabase } from './supabase';


@Injectable({
  providedIn: 'root'
})
export class Storage {
  private bucketName = 'wallpapers';

  constructor(private supabase: Supabase) {}
  async uploadWallpaper(userId: string, file: File) {
    try {
      const filePath = `${userId}/${Date.now()}-${file.name}`
      const { error } = await this.supabase.client.storage.from(this.bucketName).upload(filePath, file, {cacheControl: '3600', upsert: false})

        if (error) throw error;
      return filePath;
    } catch (error: any) {
      console.error('Error al subir wallpaper:', error.message);
      throw error;
    }
  }

  async getWallpaperUrl(path: string, expiresIn: number = 60) {
    try {
      const { data, error } = await this.supabase.client.storage
        .from(this.bucketName)
        .createSignedUrl(path, expiresIn);

      if (error) throw error;
      return data?.signedUrl || null;
    } catch (error: any) {
      console.error('Error al obtener signed URL:', error.message);
      throw error;
    }
  }

  async deleteWallpaper(path: string) {
    try {
      const { error } = await this.supabase.client.storage
        .from(this.bucketName)
        .remove([path]);

      if (error) throw error;
      return true;
    } catch (error: any) {
      console.error('Error al eliminar wallpaper:', error.message);
      throw error;
    }
  }
};

