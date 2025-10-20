import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView, ScrollView } from "react-native";
import React from 'react'

const UserDetails = ({ user }) => {
  return (
    <View>
      <ScrollView contentContainerStyle={styles.container}>
              {/* Profile Picture */}
              <Image source={{ uri: user.avatar }} style={styles.avatar} />
      
              {/* Name & Email */}
              <Text style={styles.name}>{user.name}</Text>
              <Text style={styles.email}>{user.email}</Text>
      
              {/* Info Section */}
              <View style={styles.infoBox}>
                <Text style={styles.infoTitle}>Phone</Text>
                <Text style={styles.infoText}>{user.phone}</Text>
              </View>
      
              <View style={styles.infoBox}>
                <Text style={styles.infoTitle}>Location</Text>
                <Text style={styles.infoText}>{user.location}</Text>
              </View>
      
              {/* Action Button */}
              <TouchableOpacity style={styles.logoutBtn} onPress={() => alert("Logout pressed!")}>
                <Text style={styles.logoutText}>Logout</Text>
              </TouchableOpacity>
            </ScrollView>
    </View>
  )
}

export default UserDetails

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: "#f9f9f9" },
  container: { alignItems: "center", padding: 20 },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#1976d2",
  },
  name: { fontSize: 22, fontWeight: "700", color: "#111" },
  email: { fontSize: 14, color: "#666", marginBottom: 20 },

  infoBox: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 10,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  infoTitle: { fontSize: 14, fontWeight: "600", color: "#444" },
  infoText: { fontSize: 16, marginTop: 4, color: "#111" },

  logoutBtn: {
    marginTop: 30,
    width: "100%",
    padding: 16,
    borderRadius: 10,
    backgroundColor: "#d32f2f",
    alignItems: "center",
  },
  logoutText: { color: "#fff", fontSize: 16, fontWeight: "600" },
})