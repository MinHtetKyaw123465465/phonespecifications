import React from "react";
import { StyleSheet, View } from "react-native";

export const Card = ({ children }) => {
  return <View style={styles.container}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    elevation: 3,
    padding: 3,
    backgroundColor: "white",
    margin: 3,
  },
});
