import { View, Text, StyleSheet, Image } from 'react-native'
import React from 'react'

const Header  = ({ welcomeunm }) => {
  return (
    <View style={styles.header}>
        <View>
            <Text style={styles.welcome}>{ welcomeunm.welcome }</Text>
            <Text style={styles.userName}>{ welcomeunm.userName }</Text>
        </View>
        <Image source={{ uri: welcomeunm.profilePic  }} style={styles.avatar} />
    </View>
  )
}
const styles = StyleSheet.create({
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    welcome: { fontSize: 15, color: "#696363ff" },
    userName: { fontSize: 18, fontWeight: "bold" },
    avatar: { width: 40, height: 40, borderRadius: 10 },
});
export default Header ;