import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';

export interface AppState {
  readonly title: string;
}

const initialState: AppState = {
  title: 'web',
};

export const AppStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => ({
    setTitle(title: string): void {
      patchState(store, { title });
    },
    reset(): void {
      patchState(store, initialState);
    },
  })),
);
