import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const Portfolio = ({ portfolio }) => {
  return (
    <View>
        <Text style={styles.sectionTitle}>{ portfolio.sectionTitle }</Text>
        <View style={styles.portfolioRow}>
            <View style={styles.portfolioCard}>
            <MaterialIcons name="currency-bitcoin" size={28} color="#f7931a" />
            <Text style={styles.portfolioName}>{ portfolio.portfolioName1 }</Text>
            <Text style={styles.portfolioValue}>{ portfolio.portfolioValue1 }</Text>
            <Text style={styles.portfolioPercent}>{ portfolio.portfolioPercent1 }</Text>
            </View>
            <View style={styles.portfolioCard}>
            <MaterialIcons name="token" size={28} color="#627eea" />
            <Text style={styles.portfolioName}>{ portfolio.portfolioName2 }</Text>
            <Text style={styles.portfolioValue}>{ portfolio.portfolioValue2 }</Text>
            <Text style={styles.portfolioPercent}>{ portfolio.portfolioPercent2 }</Text>
            </View>
        </View>
      </View>
  )
}

export default Portfolio

const styles = StyleSheet.create({
    sectionTitle: { padding:"5", fontSize: 18, fontWeight: "bold", marginBottom: 10 },
    portfolioRow: { flexDirection: "row", justifyContent: "space-between" },
    portfolioCard: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    marginHorizontal: 5,
    padding: 25,
    borderRadius: 12,
    alignItems: "center",
  },
  portfolioName: { fontSize: 16, fontWeight: "bold", marginTop: 8 },
  portfolioValue: { fontSize: 14, marginTop: 4 },
  portfolioPercent: { color: "green", marginTop: 4 },

})