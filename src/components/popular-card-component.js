import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useNavigation } from "@react-navigation/core";
import { CountContext } from "../context/count-context";

export const PplPhoneCard = ({ phone }) => {
  const navigation = useNavigation();
  const { increaseCount } = useContext(CountContext);
  const image_url = phone.image_url
    ? {
        uri:
          "https://www.calamuseducation.com/trendyphone/storage/app/" +
          phone.image_url,
      }
    : require("../../assets/icon.png");

  return (
    <TouchableOpacity
      style={styles.cardContainer}
      activeOpacity={0.7}
      onPress={() => {
        navigation.navigate("PhoneDetail", {
          phone_id: phone.id,
        });
        increaseCount();
      }}
    >
      <Image
        style={{ width: 90, height: 90, resizeMode: "contain", marginRight: 5 }}
        source={image_url}
      />
      <Text style={{ flex: 1, fontSize: 9 }}>{phone.name}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    padding: 5,
    backgroundColor: "white",
    margin: 1,
    flexDirection: "row",
    width: 150,
    borderRadius: 3,
    alignItems: "center",
  },
});
