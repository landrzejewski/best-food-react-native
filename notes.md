# Nawigacja natywna (push)
npm install @react-navigation/native
npx expo install react-native-screens react-native-safe-area-context
npm install @react-navigation/native-stack

# Nawigacja oparta o zakładki
npm install @react-navigation/bottom-tabs

# Ikony / obsługa svg
npx expo install react-native-svg
npm install react-native-heroicons

# Klient HTTP
npm install axios

# Redux
npm install react-redux
npm install @reduxjs/toolkit

#

Aplikacja pokazująca pogodę
Główna nawigacja oparta jest o taby
a) Ekran 1 - pogoda (ładowana z sieci, loading view) na aktualny dzień + lista z ogólnymi informacjami na kolejne dni
b) Ekran 2 - po wybraniu elementu listy (ekran 1) pokazujemy szczegóły związane z pogodę (nawigacja)
c) Ekran 3 - ustawienia - ilość dni, jednostki, miasto (Context)
