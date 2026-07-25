import type {ImageSourcePropType} from 'react-native';

export class Dish {
  id: number;
  name: string;
  categoryId: number;
  image: ImageSourcePropType;

  constructor(
    id: number,
    name: string,
    categoryId: number,
    image: ImageSourcePropType,
  ) {
    this.id = id;
    this.name = name;
    this.categoryId = categoryId;
    this.image = image;
  }
}

export default Dish;
