import React from "react";
import { View, Text, ScrollView } from "react-native";
import adminStyle from "../../styles/adminstyle"; 
export default function AdminScreen() {
  return (
    <ScrollView style={adminStyle.container}>
        <View style={{ alignItems: "center", marginBottom: 20}}>
            <Text style={adminStyle.hometext}>Home Screen</Text>
            <Text style={adminStyle.title}> Dashboard</Text> 
        </View> 

        <View style={{ marginBottom: 20 }}>
        <Text style={adminStyle.title}>📋 Account Info</Text>
        <Text style={adminStyle.text}>Email: john.doe@example.com</Text>
        <Text style={adminStyle.text}>Phone: +91 9876543210</Text>
      </View>

      <View style={{ marginBottom: 20 }}>
        <Text style={adminStyle.title}>🕒 Recent Activity</Text>
        <Text style={adminStyle.text}>• Logged in from Chrome - 2h ago</Text>
        <Text style={adminStyle.text}>• Updated profile picture - 1d ago</Text>
      </View>
    </ScrollView>
    
  );
}
