import React from "react";
import { View, StyleSheet, Image } from "react-native";

export const LoadingComponent = () => {
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require("../../assets/loading.gif")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    backgroundColor: "white",
  },
  image: {
    height: 50,
    width: 50,
  },
});
