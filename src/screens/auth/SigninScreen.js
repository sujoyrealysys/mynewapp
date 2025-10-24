import React, { useState } from 'react';
import { View,Text,TextInput,TouchableOpacity,StyleSheet, } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CheckBox from '@react-native-community/checkbox';
const SigninScreen = () => {
  const navigation = useNavigation(); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  return (
    <View style={styles.container}>
     <View ><Text style={styles.title}>Sign In</Text></View>

      <TextInput style={styles.input} placeholder="E-mail" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />

      <View style={styles.row}> 
        <View style={styles.rememberRow}>
          <CheckBox value={remember} onValueChange={setRemember} style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}/>
          <Text style={styles.rememberText}>Remember</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Forget')}>
          <Text style={styles.forgot}>Forget Password?</Text>  
        </TouchableOpacity>
       
      </View>

      <TouchableOpacity style={styles.signInButton}>
        <Text style={styles.signInText}>SIGN IN</Text>
      </TouchableOpacity>

      {/* <Text style={styles.orText}>Or</Text>

      <View style={styles.row}>
        <TouchableOpacity style={styles.smallButton}>
          <Text style={styles.smallButtonText}>LOREM</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.smallButton}>
          <Text style={styles.smallButtonText}>LOREM</Text>
        </TouchableOpacity>
      </View> */}

      <View style={styles.footerRow}>
        <Text>Don't have Account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={styles.linkText}> Create Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SigninScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'flex-start',
    paddingTop: 80, 
    backgroundColor: '#fff',  
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#3d69ebff',
    marginBottom: 150,
    
  },
  input: {
    borderWidth: 1,
    borderColor: '#3d69ebff',
    borderRadius: 25,
    paddingHorizontal: 18,
    paddingVertical: 15,
    marginBottom: 30,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    
  },
  rememberText: {
    marginLeft: 5,
    color: '#070707ff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  forgot: {
    color: '#615e5eff',
    fontSize: 16,
  },
  signInButton: {
    backgroundColor: '#FE5691',
    borderRadius: 25,
    paddingVertical: 15,
    marginVertical: 25,
    alignItems: 'center',
    marginTop: 60,
  },
  signInText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  orText: {
    textAlign: 'center',
    color: '#777',
    marginBottom: 15,
  },
  smallButton: {
    borderWidth: 1,
    borderColor: '#007BFF',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 25,
    alignItems: 'center',
  },
  smallButtonText: {
    color: '#007BFF',
    fontWeight: '600',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25, 
  },
  linkText: {
    color: '#007BFF',
    fontWeight: 'bold',
    fontSize: 16, 
  },
});
