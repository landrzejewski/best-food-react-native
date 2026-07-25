import type Category from './Category';

// Mapa tras: klucz to nazwa ekranu, wartość to jego parametry (undefined = brak).
// Dzięki temu navigation.navigate i route.params są sprawdzane przez kompilator.
export type RootStackParamList = {
  Categories: undefined;
  DishesInCategory: {category: Category};
};

export type RootTabParamList = {
  Home: undefined;
  Cart: undefined;
};
