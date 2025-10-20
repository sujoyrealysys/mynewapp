import React, { useState } from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {  View, Text, FlatList, Image, StyleSheet, TouchableOpacity, TextInput,Dimensions  } from 'react-native';

// Sample data structure
const allProducts = [
  { id: '1', name: 'Product A', price: '₹2,464', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D' },
  { id: '2', name: 'Product B', price: '₹2,499', image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: '3', name: 'Product C', price: '₹2,499', image: 'https://plus.unsplash.com/premium_photo-1670537994863-5ad53a3214e0?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: '4', name: 'Product D', price: '₹2,499', image: 'https://images.unsplash.com/photo-1615396899839-c99c121888b0?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: '5', name: 'Product E', price: '₹2,499', image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: '6', name: 'Product F', price: '₹2,499', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=384&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: '7', name: 'Product G', price: '₹2,499', image: 'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?q=80&w=428&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: '8', name: 'Product H', price: '₹2,499', image: 'https://images.unsplash.com/photo-1620987278429-ab178d6eb547?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
  { id: '9', name: 'Product I', price: '₹2,499', image: 'https://plus.unsplash.com/premium_photo-1719289799337-9cb436447965?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }, 
  { id: '10', name: 'Product J', price: '₹2,499', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }, 
  { id: '11', name: 'Product K', price: '₹2,499', image: 'https://plus.unsplash.com/premium_photo-1681711647095-f2fc49236022?q=80&w=414&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }, 
  { id: '12', name: 'Product L', price: '₹2,499', image: 'https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }, 
  { id: '13', name: 'Product M', price: '₹2,499', image: 'https://images.unsplash.com/photo-1564466809058-bf4114d55352?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }, 
  { id: '14', name: 'Product N', price: '₹2,499', image: 'https://plus.unsplash.com/premium_photo-1681711647066-ef84575c0d95?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }, 
  { id: '15', name: 'Product O', price: '₹2,499', image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?q=80&w=822&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }, 
  
];
const { width } = Dimensions.get('window');
const CARD_MARGIN = 6;
const NUM_COLUMNS = 3;
const CARD_WIDTH = (width - (NUM_COLUMNS + 1) * CARD_MARGIN * 2) / NUM_COLUMNS; // auto size

const ProductListScreen = ({ onItemPress }) => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(allProducts);
   const handleSearch = (text) => {
    setSearch(text);
    if (text === "") {
      setProducts(allProducts);
    } else {
      const filtered = allProducts.filter((item) =>
        item.name.toLowerCase().includes(text.toLowerCase())
      );
      setProducts(filtered);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => onItemPress(item)}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  const keyExtractor = item => item.id;

  return (
    <FlatList
      data={products}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      contentContainerStyle={styles.container} 
      ListHeaderComponent={
          <View style={styles.headerContainer}> 
            <TextInput
              style={styles.searchInput}
              placeholder="Search categories..."
              placeholderTextColor="#2e302eff"
              value={search}
              onChangeText={handleSearch}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => handleSearch('')} style={styles.clearButton}>
                <MaterialIcons name="close" size={24} color="red" />
              </TouchableOpacity>
            )}
          </View>
        } 
      ListEmptyComponent={() => <Text style={styles.empty}>No products found.</Text>}
      numColumns={NUM_COLUMNS}
      columnWrapperStyle={styles.row}
      showsVerticalScrollIndicator={false} 
    />
  );
};

const styles = StyleSheet.create({
  container: {
    //flex: 1,
    padding: 10, 
    backgroundColor: '#F5F0F0',
  },
  searchInput: {
    backgroundColor: "#e9dedeff",
    color: "#000000ff",
    padding: 10,
    borderRadius: 8,
    fontSize: 16,
  },
   headerContainer: {
    marginBottom: 15,
    position: 'relative',
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    margin: CARD_MARGIN,
    backgroundColor: '#c77b95',
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 100,
    borderRadius: 10, 
  },
  info: {
    padding: 8,
    alignItems: 'center',
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#232829ff',
  },
  price: {
    fontSize: 14,
    color: '#fff',
  }, 
  empty: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#197bebff',
  },clearButton: {
    position: 'absolute',
    right: 8,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',

  },
});

export default ProductListScreen;
