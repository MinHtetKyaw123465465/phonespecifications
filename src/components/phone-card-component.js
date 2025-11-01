import React, { useContext } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/core";

import { colors } from "../theme/color-theme";
import { CountContext } from "../context/count-context";

export const PhoneCard = ({ phone }) => {
  const { increaseCount } = useContext(CountContext);
  const navigation = useNavigation();
  const image_url = phone.image_url
    ? {
        uri:
          "https://www.calamuseducation.com/trendyphone/storage/app/" +
          phone.image_url,
      }
    : require("../../assets/icon.png");

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.container}
      onPress={() => {
        navigation.navigate("PhoneDetail", {
          phone_id: phone.id,
        });
        increaseCount();
      }}
    >
      <View>
        <Image source={image_url} style={styles.image} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.modalText}>Brand / Model</Text>
        <Text style={styles.title}>{phone.name}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 3,
    flexDirection: "row",
    backgroundColor: colors.textColor,
    elevation: 2,
    borderRadius: 5,
  },
  image: {
    width: 80,
    height: 80,
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
    resizeMode: "contain",
  },
  textContainer: {
    padding: 5,
    flex: 1,
    justifyContent: "center",
  },
  title: {
    color: "black",
    fontSize: 15,
  },
  modalText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
});
