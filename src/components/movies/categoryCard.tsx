import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CategoryCardProps } from '../../models/ui/categoryCardProps';
import { AppDispatch, RootState } from '../../store/store';
import { useDispatch, useSelector } from 'react-redux';
import { Colors } from '../../theme/Colors';
import { setCategory } from '../../store/slices/movieSlice';

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const { selectedCategory } = useSelector((state: RootState) => state.movies);
  const dispatch: AppDispatch = useDispatch();
  return (
    <TouchableOpacity
      onPress={() => dispatch(setCategory(category.category))}
      style={[
        styles.container,
        {
          backgroundColor:
            selectedCategory.category == category.category
              ? Colors.WHITE1
              : Colors.BLACK1,
        },
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color:
              selectedCategory.category == category.category
                ? Colors.BLACK1
                : Colors.WHITE1,
          },
        ]}
      >
        {category.category}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default CategoryCard;
