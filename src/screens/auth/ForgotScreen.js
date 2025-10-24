import { StyleSheet, Text, TextInput, View , TouchableOpacity} from 'react-native'
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
const ForgotScreen = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
        <Text style={styles.title}>Create New Password</Text> 
        <TextInput style={styles.input} placeholder="Enter Password" value={password} onChangeText={setPassword} secureTextEntry={!showPassword}/>
        <TextInput style={styles.input} placeholder="Confirm Password" value="" /> 
        <TouchableOpacity style={styles.signUpButton}>
            <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
    </View>
  )
}

export default ForgotScreen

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
   submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
})