import type { TripSnapshot } from '../domain/Trip';

/** Контракт хранилища. Интерфейс позволяет заменить IndexedDB на другой источник. */
export interface TripStorage {
  load(): Promise<TripSnapshot | null>;
  save(snapshot: TripSnapshot): Promise<void>;
  /** Живые обновления от других гостей. Не у всех реализаций есть. */
  subscribe?(listener: (snapshot: TripSnapshot) => void): () => void;
}