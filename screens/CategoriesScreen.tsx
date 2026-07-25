import React from 'react';
import {FlatList} from 'react-native';
import {CATEGORIES} from '../data/Data';
import CategoryTile from '../components/CategoryTile';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../models/Navigation';

type CategoriesScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Categories'
>;

const CategoriesScreen = ({navigation}: CategoriesScreenProps) => {
  return (
    <FlatList
      data={CATEGORIES}
      renderItem={({item}) => (
        <CategoryTile
          {...item}
          onPress={() =>
            navigation.navigate('DishesInCategory', {category: item})
          }
        />
      )}
      numColumns={2}
    />
  );
};

export default CategoriesScreen;
