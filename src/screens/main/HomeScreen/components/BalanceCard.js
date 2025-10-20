import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native';

import React from 'react'

const BalanceCard = ({balancecard}) => {
  const portfolioData = {
    name: "My Investment Portfolio",
    totalValue: "₹12,45,000",
    profitLoss: "+8.6%",
    assets: [
      {
        id: "1",
        name: "Apple",
        symbol: "AAPL",
        value: "₹4,50,000",
        change: "+2.3%",
        logo: "https://logo.clearbit.com/apple.com",
      },
      {
        id: "2",
        name: "Tesla",
        symbol: "TSLA",
        value: "₹3,20,000",
        change: "-1.4%",
        logo: "https://logo.clearbit.com/tesla.com",
      },
      {
        id: "3",
        name: "Bitcoin",
        symbol: "BTC",
        value: "₹2,75,000",
        change: "+12.5%",
        logo: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
      },
    ],
  };

  const navigation= useNavigation();
  return (
    <TouchableOpacity onPress={() => navigation.navigate("PortfolioDetails", { portfolio: portfolioData })} style={styles.balanceCard}>
        <Text style={styles.balanceText}>{ balancecard.balanceText }</Text>
        <Text style={styles.balanceAmount}>{ balancecard.balanceAmount }</Text>
        <Text style={styles.profitText}>{ balancecard.profitText }</Text>
        <View style={styles.profitRow}>
          <Text style={styles.profitAmount}>{ balancecard.profitAmount }</Text>
          <Text style={styles.profitPercent}>{ balancecard.profitPercent }</Text>
        </View>
    </TouchableOpacity>
  )
}

export default BalanceCard

const styles = StyleSheet.create({
    balanceCard: {
    backgroundColor: "#216BF3",
    borderRadius: 16,
    padding: 25,
    marginVertical: 20,
  },
  balanceText: { color: "#fff", fontSize: 16 },
  balanceAmount: { color: "#fff", fontSize: 28, fontWeight: "bold" },
  profitText: { color: "#fff", marginTop: 8 },
  profitRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  profitAmount: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  profitPercent: { color: "#fff", fontSize: 14, backgroundColor: "rgba(255,255,255,0.3)", padding: 8, borderRadius: 10 },

})