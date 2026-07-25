module.exports = {
  root: true,
  extends: '@react-native',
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
      },
    },
  ],
};
