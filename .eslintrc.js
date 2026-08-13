module.exports = {
  root: true,
  extends: 'expo',
  overrides: [
    {
      files: ['*.ts', '*.tsx'],
      rules: {
        // Ten projekt jest piaskownicą szkoleniową: App.tsx trzyma cztery warianty
        // (hooki, nawigacja, Redux, axios), z których trzy są zakomentowane, a ich
        // importy muszą zostać. Konfiguracja RN traktuje nieużywane identyfikatory
        // w .jsx jako ostrzeżenie, a w .tsx jako błąd — zrównujemy to, żeby lint
        // nie wymuszał kasowania tych importów.
        '@typescript-eslint/no-unused-vars': 'warn',
        // Hooks.tsx celowo odczytuje ref w renderze, żeby pokazać, że zmiana
        // refa nie odświeża widoku — nie blokujemy lintu tym przykładem.
        'react-hooks/refs': 'warn',
      },
    },
  ],
};
