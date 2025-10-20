import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react'
import { useNavigation } from '@react-navigation/native';

const Popular = () => { 
  const navigation= useNavigation(); 
    const MoreDetails = [
      { id: "1", name: "Bitcoin", price: "$10,136.73" },
      { id: "2", name: "Ethereum", price: "$185.65" },
      { id: "3", name: "Dogecoin", price: "$0.06" },
      { id: "4", name: "Ripple", price: "$0.52" },
      { id: "5", name: "Solana", price: "$23.14" },
    ]; 
  return (
    <View>
        <View style={styles.popularRow}>
            <Text style={styles.sectionTitle}>Popular Currencies</Text>
            <TouchableOpacity onPress={() => navigation.navigate("MoreDetailsPopular", {Details:MoreDetails})}>
            <Text style={styles.seeMore}>See More</Text>
            </TouchableOpacity>
        </View> 
        <View style={styles.currencyCard}>
            <Text style={styles.currencyName}>Bitcoin</Text>
            <Text style={styles.currencyPrice}>$10,136.73</Text>
        </View>
        <View style={styles.currencyCard}>
            <Text style={styles.currencyName}>Ethereum</Text>
            <Text style={styles.currencyPrice}>$185.65</Text>
        </View>   
    </View> 
  )
}

export default Popular 
const styles = StyleSheet.create({
    popularRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 20 },
    seeMore: { color: "#0355ecff" },

  currencyCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 30,
    marginTop: 15,
    backgroundColor: "#f9f9f9",
    borderRadius: 15,
  },
  currencyName: { fontSize: 15, fontWeight: "bold" },
  currencyPrice: { fontSize: 15, fontWeight: "bold" },
  sectionTitle: { fontSize: 17, fontWeight: "bold" },
})