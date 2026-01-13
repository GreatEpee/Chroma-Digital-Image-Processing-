import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const FilterSelector = ({ filters, selectedFilter, onFilterSelect }) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {filters.map((filter, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.filterItem,
              selectedFilter === filter && styles.filterItemSelected
            ]}
            onPress={() => onFilterSelect(filter)}
          >
            <Text
              style={[
                styles.filterText,
                selectedFilter === filter && styles.filterTextSelected
              ]}
            >
              {filter.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    height: 60
  },
  scrollContent: {
    paddingHorizontal: 10,
    alignItems: 'center'
  },
  filterItem: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginHorizontal: 5,
    borderRadius: 25,
    backgroundColor: '#333333',
    borderWidth: 0,
    borderColor: 'transparent'
  },
  filterItemSelected: {
    backgroundColor: '#555555',
    borderColor: '#FFFFFF',
    borderWidth: 2,
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    elevation: 4,
  },
  filterText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500'
  }
});

export default FilterSelector;

