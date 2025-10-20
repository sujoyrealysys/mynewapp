import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';


const Indexscreen = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={{backgroundColor:'yellow', margin:50, padding:20}}><Text style={styles.header}>ONLINE DOCTOR IS{'\n'}ALWAYS WITH YOU</Text></View>
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/logo.png')} 
          style={styles.image}
          resizeMode="contain"
        />
      </View>
      <View style={styles.buttonWrapper}>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>GET STARTED</Text>
          </TouchableOpacity>

          <Text style={styles.footerText}>
            Don’t have an account?{'\n '}
             <TouchableOpacity onPress={() => navigation.navigate('Signin')}><Text style={styles.linkText}>Sign in here</Text></TouchableOpacity>
            </Text>
      </View>
      
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    justifyContent: 'flex-start',
     paddingTop: 80, 
  },
  header: {
    color: 'white',
    fontSize: 25,
    textAlign: 'center',
    fontWeight: '600',
  //  marginTop: 50,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  image: {
    width: 180,
    height: 150,
  },
  buttonWrapper: {
  flex: 1,
  justifyContent: 'flex-end', 
  alignItems: 'center',
  marginBottom: 200,
},
  button: {
    
    backgroundColor: 'white',
    borderRadius: 30,
    paddingVertical: 20,
    paddingHorizontal: 50,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#6C63FF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footerText: {
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
  },
  linkText: {
     color: '#1c0eb7ff',
    textDecorationLine: 'underline',
    fontWeight: 'bold',
    fontSize: 20,
  },
});
export default Indexscreen