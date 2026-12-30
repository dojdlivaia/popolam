import './styles.css';
import { App } from './ui/App';
import { FailingTripStorage } from './storage/FailingTripStorage';
import { IndexedDbTripStorage } from './storage/IndexedDbTripStorage';
import { RemoteTripStorage } from './storage/RemoteTripStorage';
import type { TripStorage } from './storage/TripStorage';

const root = document.querySelector<HTMLElement>('#app');

if (!root) {
  throw new Error('В index.html не найден корневой элемент #app.');
}

// Режимы ошибки нужны только для демонстрации отказа асинхронного хранилища.
const demoMode = new URLSearchParams(window.location.search).get('demoStorageError');

// Общий режим: ссылка вида .../#p=<uuid> открывает общую вечеринку.
const partyId = /^#p=([0-9a-f-]{10,64})$/i.exec(window.location.hash)?.[1] ?? null;

const storage: TripStorage = demoMode === 'load'
  ? new FailingTripStorage('load')
  : demoMode === 'save'
    ? new FailingTripStorage('save')
    : partyId
      ? new RemoteTripStorage(partyId)
      : new IndexedDbTripStorage();

const app = new App(root, storage);
void app.start();

// Живые обновления: чужие изменения перерисовывают экран у всех гостей.
storage.subscribe?.((snapshot) => app.applyRemoteSnapshot(snapshot));