import React from "react";
import { SafeAreaView,StyleSheet  } from "react-native";
import UserDetails from "./components/UserDetails.js";
export default function ProfileScreen() {
  const user = {
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "+91 98765 43210",
    location: "Bangalore, India",
    avatar: "https://static.vecteezy.com/system/resources/thumbnails/000/439/863/small/Basic_Ui__28186_29.jpg",
  };

  return (
    <SafeAreaView style={styles.safe}>
      <UserDetails user={user} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f9f9f9" },
});
