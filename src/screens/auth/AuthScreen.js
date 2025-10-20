import React from "react";
//import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import adminStyle from "../../styles/authstyle";
export default function AuthScreen() {
  /* const [isLogin, setIsLogin] = useState(true); // toggle login/signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    if (isLogin) {
      // Login logic
      Alert.alert("Login Success", `Welcome back ${email}`);
    } else {
      // Signup logic
      Alert.alert("Signup Success", `Account created for ${email}`);
    }
  };
 */
  return (
    <View style={adminStyle.container}>
      <Text style={adminStyle.title}>Sign Up</Text>

      <TextInput
        style={adminStyle.input}
        placeholder="Email"
        value=""
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={adminStyle.input}
        placeholder="Password"
        value=""
        secureTextEntry
      />

      <TouchableOpacity style={adminStyle.button}>
        <Text style={adminStyle.buttonText}>
          Create Account
        </Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={adminStyle.switchText}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}


