import React from 'react';
import { Text, StyleSheet } from 'react-native';

const MyText = ({ children, style }) => {
  return (
    <Text style={[styles.txt, style]}>{children}</Text>
  );
};

export default MyText;



const styles = StyleSheet.create({
  txt: {
    fontFamily: 'Montserrat-VariableFont_wght',
    fontSize: 50,
    color: 'black',
    // fontWeight: '900',
  },
});
