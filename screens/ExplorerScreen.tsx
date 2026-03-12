import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ExplorerScreen(){

  return(
    <View style={styles.container}>
      <Text style={styles.title}>Explorer</Text>
      <Text>Food discovery screen</Text>
    </View>
  )

}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  },
  title:{
    fontSize:22,
    fontWeight:"bold"
  }
});