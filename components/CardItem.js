import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Linking } from 'react-native';

// export par défaut
export default function CardItem({ title, description, image, url }) {
  const handlePress = () => {
    if (url) {
      Linking.openURL(url);
    }
  };

  // Déterminer la source de l'image (URI ou require)
  const imageSource = typeof image === 'string' && image.startsWith('http') 
    ? { uri: image } 
    : image;

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.8}>
      <Image source={imageSource} style={styles.cover} />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.arrow}>→</Text>
        </View>
        <Text style={styles.desc}>{description}</Text>
        <Text style={styles.linkText}>Appuyer pour ouvrir</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 4, // ombre Android
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cover: { width: '100%', height: 150 },
  body: { padding: 12 },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  title: { 
    fontSize: 16, 
    fontWeight: 'bold',
    color: '#1976d2',
    flex: 1,
  },
  arrow: {
    fontSize: 20,
    color: '#1976d2',
    marginLeft: 8,
  },
  desc: { 
    color: '#555',
    marginBottom: 8,
  },
  linkText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 4,
  }
});
