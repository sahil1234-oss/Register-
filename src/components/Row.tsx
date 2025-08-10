import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Row = ({txt,txtcolor,heading}) => {
  return (
   <View style={styles.row}>
           <View style={styles.leftbox}></View>
           <View style={styles.rightbox}>
             <Text style={{color:'white',fontWeight:'bold'}}>{heading}</Text>
             <View  style={styles.smallitem}>
             <Text style={{color:txtcolor,fontWeight:600}} >{txt}</Text>
             {/* <Text style={{color: txt == "Finish" ? 'blue' : 'red' }} >{txt}</Text> */}

             <View style={styles.circle}></View>
             <Text style={{color:'white'}} >20 minute</Text>
             <View style={styles.circle}></View>
             <Text style={{color:'white'}}>Mar 2,2025</Text>
             </View>
           </View>
         </View>
  )
}

export default Row

const styles = StyleSheet.create({
     row:{
    width:'100%',
    height:150,
    alignItems:'center',
    flexDirection:'row',
    borderBottomWidth:2,
    // justifyContent:'space-around',
    paddingLeft:20,
    borderColor:'white'
  },
  leftbox:{
    width:'35%',
    height:'60%',
    backgroundColor:'white',
    borderRadius:10,
  },
  rightbox:{
    width:'50%',
    height:'55%',
    // backgroundColor:'red',
    justifyContent:'space-evenly',
    paddingLeft:10,

  },
  smallitem:{
    width:'100%',
    height:30,
    // backgroundColor:'white',
    flexDirection:'row',
    // justifyContent:'center',
    alignItems:'center',
    gap:8

  },
  circle:{
    width:10,
    height:10,
    borderRadius:10,
    backgroundColor:'white'
  }
})