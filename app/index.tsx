import React, { useState } from 'react';
import {Image, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Checkbox } from 'react-native-paper';
 // Ensure you have expo-image installed

export default function App() {
  const [checked, setChecked] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Image
          source={require('../assets/images/Frame2.png')}
          style={{resizeMode: 'contain',}}
        />
      </View>
      <Text style={styles.title}>Register</Text>
      <Text style={styles.subtitle}>
        Please fill up phone number and password to log in to your account
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Enter Email</Text>
        <TextInput
          style={styles.input}
          placeholder="demo1234@gmail.com"
          placeholderTextColor="#ccc"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>New Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.input}
            placeholder="New Password"
            placeholderTextColor="#ccc"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.showHide}
          >
            <Text style={{ color: '#fff' }}>{showPassword ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.label}>Confirm Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor="#ccc"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.showHide}
          >
            <Text style={{ color: '#fff' }}>{showPassword ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.buttoncontainer}>
      <TouchableOpacity style={styles.registerButton}>
        <Text style={styles.registerText}>Register</Text>
      </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    // backgroundColor: 'red',
    justifyContent: 'center',
  },
  icon:{
    width: 53,
    height: 52,
    backgroundColor: '#00152E',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    marginLeft: 15,
    // backgroundColor:'red'
  },
  title: {
    fontSize: 38,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  subtitle: {
    marginTop: 10,
    marginLeft: 15,
    fontSize: 14,
    color: '#555',
    width: '70%',
    // backgroundColor:'red'
  },
  form: {
    backgroundColor: '#001f3f',
    borderRadius: 10,
    padding: 30,
    margin: 20,
    marginTop: 40,
    marginBottom: 30,
  },
  label: {
    color: '#fff',
    marginBottom: 5,
    fontSize: 12,
  },
  input: {
    backgroundColor: '#002c5f',
    borderRadius: 5,
    padding: 10,
    color: '#fff',
    marginBottom: 15,
  },
  passwordContainer: {
    position: 'relative',
  },
  showHide: {
    position: 'absolute',
    right: 10,
    top: 12,
  },
  registerButton: {
     marginTop: 50,
    height: 60,
     width: "100%",
    backgroundColor: 'green',
    borderRadius: 5,
    padding: 15,
    alignItems: 'center',
  },
  registerText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  buttoncontainer: {
    // justifyContent: 'center',
    alignItems: 'center',
  },
});
