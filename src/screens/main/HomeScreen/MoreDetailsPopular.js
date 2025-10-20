import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";

const MoreDetailsPopular = ({route}) => {
    const { Details } = route.params;
  return ( 
    <ScrollView   style={styles.container}>
      <Text style={styles.title}>All Popular Currencies</Text>
        {Details.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price}</Text>
        </View>
      ))} 
    </ScrollView >
  );
};

export default MoreDetailsPopular;

const styles = StyleSheet.create({
 container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    backgroundColor: "#d8e4f0ff",
    borderRadius: 12,
    marginBottom: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "500",
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#006834ff",
  },
});
