# Application state

`AppStore` is a shared application store built with NgRx SignalStore. It is
provided in the root injector, so components and services share one instance
without additional provider configuration.

`@ngrx/signals` is installed through the root dependency manifest and lockfile,
alongside the other dependencies of the Nx workspace. Run `npm ci` from the
repository root to install dependencies.

Inject the store in a component or service:

```ts
readonly store = inject(AppStore);

rename(): void {
  this.store.setTitle('My Office Lunch');
}
```

Read signals by calling them, including in templates:

```html
<h1>{{ store.title() }}</h1>
```

`setTitle()` updates the title, and `reset()` restores the initial state. The
root component already reads its title from the store. To read a full state
snapshot, use `getState(store)` from `@ngrx/signals`.

To extend the store, add readonly fields to `AppState` and their defaults to
`initialState`, expose derived values with `withComputed`, and add methods with
`withMethods` that update state using `patchState`. State is protected by default;
keep writes inside the store. Readonly
signals do not deep-freeze objects, so do not mutate nested state directly.
State lives in memory and resets when the page reloads.
