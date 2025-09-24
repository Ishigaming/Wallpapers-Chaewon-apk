import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth'; 
import { AngularFirestore } from '@angular/fire/compat/firestore';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private auth: AngularFireAuth, private firestore: AngularFirestore) {}

  async register(name: string, lastname: string, email: string, password: string) {
    try {
      const userCredential = await this.auth.createUserWithEmailAndPassword(email, password);
      const uid = userCredential.user?.uid;

      if (uid) {
        await this.firestore.collection('users').doc(uid).set({
          uid: uid,
          name: name,
          lastname: lastname,
          email: email,
          createdAt: new Date()
        });
      }

      return userCredential.user;
    } catch (error) {
      throw error;
    }
  }

  async login(email: string, password: string) {
    return this.auth.signInWithEmailAndPassword(email, password);
  }

  async logout() {
    return this.auth.signOut();
  }

  get currentUser(): any {
    return this.auth.currentUser;
  }
}
