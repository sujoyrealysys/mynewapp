import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, SafeAreaView } from "react-native";
import React from 'react'

const ViewInvestment = ({ route, navigation }) => {
  const item = route?.params?.item || {
    title: "Product Name",
    subtitle: "Category · Type",
    description:
      "This is a detailed description of the item. It can span multiple lines and provide important information.",
    price: 2499,
    image:
      "https://via.placeholder.com/400x250.png?text=Item+Image",
  };
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Title and Subtitle */}
        <View style={styles.header}>
          <Text style={styles.title}>{item.title || "Default Title"}</Text>
          <Text style={styles.subtitle}>{item.subtitle || "Default Subtitle"}</Text>
        </View>

        {/* Price */}
        <Text style={styles.price}>₹{item.price.toLocaleString()}</Text>

        {/* Description */}
        <Text style={styles.description}>{item.description}</Text>

        {/* Action Buttons */}
        <View style={styles.btnRow}>
          <TouchableOpacity style={[styles.btn, styles.backBtn]} onPress={() => navigation.goBack()}>
            <Text style={styles.btnText}>Back</Text>
          </TouchableOpacity>
          
        </View>
      </ScrollView>
    </SafeAreaView>
  )
  
}

export default ViewInvestment

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f9f9f9" },
  container: { padding: 16 },
  header: { marginBottom: 8 },
  title: { fontSize: 22, fontWeight: "700", color: "#111" },
  subtitle: { fontSize: 14, color: "#666", marginTop: 4 },
  price: { fontSize: 20, fontWeight: "600", color: "#2e7d32", marginVertical: 10 },
  description: { fontSize: 14, lineHeight: 20, color: "#444", marginBottom: 16 },
  btnRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
  btn: { flex: 1, padding: 14, borderRadius: 8, alignItems: "center" },
  backBtn: { backgroundColor: "#e0e0e0", marginRight: 8 },
  primaryBtn: { backgroundColor: "#1976d2", marginLeft: 8 },
  btnText: { fontSize: 16, fontWeight: "600" },
})