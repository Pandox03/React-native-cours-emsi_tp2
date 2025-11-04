import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import CardItem from './CardItem';

// import du JSON local
import cards from '../data/cards.json';

// Import de l'image locale
const flexboxImage = require('../assets/Flexbox.png');

// export nommé
export function CardList() {
  const renderItem = ({ item }) => {
    // Si l'image est locale, utiliser require, sinon utiliser l'URI
    let imageSource = item.image;
    if (item.image && item.image.includes('/assets/')) {
      imageSource = flexboxImage;
    }
    
    return (
      <CardItem
        title={item.title}
        description={item.description}
        image={imageSource}
        url={item.url}
      />
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }
});
