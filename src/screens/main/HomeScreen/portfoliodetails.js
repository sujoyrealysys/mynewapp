import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity  } from "react-native";
import React from 'react'
import { useNavigation } from '@react-navigation/native';

const portfoliodetails = ({ route }) => {
   const { portfolio } = route.params;
     const navigation= useNavigation();
  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>{portfolio.name}</Text>
      <Text style={styles.totalValue}>{portfolio.totalValue}</Text>
      <Text style={styles.profitLoss}>{portfolio.profitLoss}</Text>

      {/* Assets List */}
      <FlatList
        data={portfolio.assets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <TouchableOpacity style={styles.assetRow} onPress={() => navigation.navigate("ViewInvestment") } >
            <Image source={{ uri: item.logo }} style={styles.logo} />
            <View style={styles.assetInfo}>
              <Text style={styles.assetName}>{item.name} ({item.symbol})</Text>
              <Text style={styles.assetValue}>{item.value}</Text>
            </View>
            <Text style={[ styles.assetChange, { color: item.change.includes("+") ? "green" : "red" }, ]} >
              {item.change}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  totalValue: {
    fontSize: 28,
    fontWeight: "600",
    color: "#222",
  },
  profitLoss: {
    fontSize: 18,
    marginBottom: 20,
    color: "green",
  },
  assetRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f8f9faff",
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  assetInfo: {
    flex: 1,
  },
  assetName: {
    fontSize: 16,
    fontWeight: "500",
  },
  assetValue: {
    fontSize: 14,
    color: "#555",
  },
  assetChange: {
    fontSize: 16,
    fontWeight: "600",
  },
});
export default portfoliodetails;
