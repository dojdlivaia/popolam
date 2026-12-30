import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc, onSnapshot, type DocumentReference } from 'firebase/firestore';
import type { TripSnapshot } from '../domain/Trip';
import type { TripStorage } from './TripStorage';

/** Хранилище вечеринки в общем Firestore: одна вечеринка = один документ. */
export class RemoteTripStorage implements TripStorage {
  private readonly docRef: DocumentReference;

  constructor(partyId: string) {
    const config = {
      apiKey: import.meta.env.VITE_FB_API_KEY,
      authDomain: import.meta.env.VITE_FB_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FB_PROJECT_ID,
      appId: import.meta.env.VITE_FB_APP_ID,
    };
    if (!config.projectId) {
      throw new Error('Нет конфигурации Firebase. Проверь файл .env.local в корне проекта.');
    }
    const app = getApps().length ? getApp() : initializeApp(config);
    this.docRef = doc(getFirestore(app), 'parties', partyId);
  }

  async load(): Promise<TripSnapshot | null> {
    const snap = await getDoc(this.docRef);
    if (!snap.exists()) {
      throw new Error('Вечеринка не найдена. Проверь ссылку — возможно, она устарела.');
    }
    return snap.data() as TripSnapshot;
  }

  async save(snapshot: TripSnapshot): Promise<void> {
    // Firestore не принимает undefined, поэтому чистим снимок через JSON
    await setDoc(this.docRef, JSON.parse(JSON.stringify(snapshot)));
  }

  subscribe(listener: (snapshot: TripSnapshot) => void): () => void {
    return onSnapshot(this.docRef, (snap) => {
      if (snap.exists()) listener(snap.data() as TripSnapshot);
    });
  }
}