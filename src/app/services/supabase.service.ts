import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(
      'https://pknuoqwqlpcsxtfnijeo.supabase.co', 
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBrbnVvcXdxbHBjc3h0Zm5pamVvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzNDYxMjAsImV4cCI6MjA3MzkyMjEyMH0.hZOqfYZ1ISy1gdPoNvzA14Nhu_71woCulB-_AcXXtBE' 
    );
  }

  get client() {
    return this.supabase;
  }

  async uploadImage(fileName: string, base64Data: string) {
    const byteArray = this.base64ToArrayBuffer(base64Data);
    const { data, error } = await this.supabase
      .storage
      .from('Wallpapers')
      .upload(fileName, byteArray, { contentType: 'image/jpeg' });

    if (error) throw error;
    return data;
  }

  private base64ToArrayBuffer(base64: string) {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }

  // ✅ CORRECCIÓN: El nombre del bucket en la URL debe ser 'Wallpapers' (con 'W' mayúscula)
  getPublicUrl(fileName: string): string {
    return `https://pknuoqwqlpcsxtfnijeo.supabase.co/storage/v1/object/public/Wallpapers/${fileName}`;
  }
}