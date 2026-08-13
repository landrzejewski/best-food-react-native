# BestFood

Aplikacja szkoleniowa napisana w [React Native](https://reactnative.dev) z użyciem [Expo](https://expo.dev) (managed workflow).

## Wymagania

- Node.js (>= 22.11.0)
- Aplikacja [Expo Go](https://expo.dev/go) na telefonie (App Store / Google Play) — wersja zgodna z Expo SDK 57
- Opcjonalnie: Xcode (symulator iOS) lub Android Studio (emulator Android)

## Uruchomienie

Instalacja zależności:

```sh
npm install
```

Start serwera deweloperskiego:

```sh
npx expo start
```

Następnie:

- zeskanuj kod QR aplikacją **Expo Go** (Android: skaner w aplikacji, iOS: systemowy aparat), lub
- naciśnij **i**, aby otworzyć symulator iOS, **a** dla emulatora Android,
- **r** przeładowuje aplikację.

## Struktura

- `App.tsx` — komponent główny (warianty: hooki, nawigacja, Redux, axios)
- `screens/` — ekrany aplikacji
- `components/` — komponenty wielokrotnego użytku
- `store/` — Context API i Redux Toolkit
- `models/`, `data/`, `assets/` — typy, dane, obrazki

Komendy instalacyjne użytych bibliotek znajdują się w pliku `notes.md`.

## Dodatkowe materiały

- [Dokumentacja Expo](https://docs.expo.dev/)
- [Dokumentacja React Native](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
