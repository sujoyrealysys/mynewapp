import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { RadioButton } from 'react-native-paper';
const SignupScreen = () => {
     const [gender, setGender] = React.useState('male');
  return (
    <View style={styles.container}>
        <Text style={styles.title}>Create Account</Text>
        <View>
            <TextInput style={styles.input} placeholder="Name" value="" /> 
        </View>
       
        <View style={styles.radio}>
            <RadioButton value="male" status={gender === 'male' ? 'checked' : 'unchecked'} onPress={() => setGender('male')} />
            <Text>Male</Text> 
            <RadioButton value="female" status={gender === 'female' ? 'checked' : 'unchecked'} onPress={() => setGender('female')} />
            <Text>Female</Text> 
            <RadioButton value="other" status={gender === 'other' ? 'checked' : 'unchecked'} onPress={() => setGender('other')} />
            <Text>Other</Text>
        </View> 
        <TextInput style={styles.input} placeholder="E-mail" secureTextEntry value="" />
        <TextInput style={styles.input} placeholder="Password" value="" /> 
        <TouchableOpacity style={styles.signUpButton}>
            <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
    </View>
  )
}

export default SignupScreen

const styles = StyleSheet.create({
    container: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'flex-start',
    paddingTop: 50, 
    backgroundColor: '#fff',  
  },
  input: {
    borderWidth: 1,
    borderColor: '#3d69ebff',
    borderRadius: 25,
    paddingHorizontal: 18,
    paddingVertical: 15,
    marginBottom: 30,
  },
  radio:{
    flexDirection: 'row', 
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#3d69ebff',
    marginBottom: 50,
    
  },
  signUpButton: {
    backgroundColor: '#FE5691',
    borderRadius: 25,
    paddingVertical: 15,
    marginVertical: 25,
    alignItems: 'center',
    marginTop: 60,
  },
   signUpText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
})