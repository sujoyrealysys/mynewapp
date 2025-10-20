import React from "react";
import { StyleSheet, View  } from "react-native"; 
import Header  from "./components/Header.js";
import BalanceCard from "./components/BalanceCard.js";
import Portfolio from "./components/Portfolio.js";
import Popular from "./components/Popular.js";
export default function HomeScreen() {
   const welcomeunm = {
    welcome: "Welcome",
    userName: "Sujoy", 
    profilePic: "https://randomuser.me/api/portraits/men/32.jpg",
  }; 
  const balancecard = {
    balanceText: "Total Balance",
    balanceAmount: "$4,50,933",
    profitText: "Monthly Profit",
    profitAmount: "$12,484",
    profitPercent: "+10%",
  }
  const portfolio = {
    sectionTitle: "My Portfolio",
    portfolioName1: "BTC",
    portfolioValue1: "$1,45,250",
    portfolioPercent1: "+20%", 
    portfolioName2: "ETH", 
    portfolioValue2: "$2,50,245", 
    portfolioPercent2: "+15%", 
  }
  return (
      <View  style={homeStyle.container}>
        <Header welcomeunm={welcomeunm} />
        <BalanceCard balancecard={balancecard} /> 
        <Portfolio portfolio={ portfolio }/>
        <Popular />
      </View >
);

}
const homeStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F0F0", 
    padding:"16",
  }

});