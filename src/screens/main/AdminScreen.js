import React from "react";
import { View, Text, TouchableOpacity, TextInput } from "react-native";
import adminStyle from "../../styles/adminstyle"; 

export default function AdminScreen() {
  return (
    <View style={adminStyle.container}>
      <Text style={adminStyle.title}>Admin Dashboard</Text>
      <TextInput placeholder="Enter your name" style={adminStyle.textinput}/>
      <TouchableOpacity style={adminStyle.button}>
        <Text style={adminStyle.buttonText}>Click Me</Text>
      </TouchableOpacity>
    </View>
  );
}
