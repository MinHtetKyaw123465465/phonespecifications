import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ToastAndroid,
} from "react-native";
import { colors } from "../theme/color-theme";
import { Entypo } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/core";
import { CountContext } from "../context/count-context";

export const FavouriteCardComponent = ({ phone, removeFav }) => {
  const navigation = useNavigation();
  const { increaseCount } = useContext(CountContext);
  const phone_img_url = phone.img_url
    ? {
        uri:
          "https://www.calamuseducation.com/trendyphone/storage/app/" +
          phone.img_url,
      }
    : require("../../assets/icon.png");
  const showToast = () => {
    ToastAndroid.show("Removed from favourites", ToastAndroid.SHORT);
  };

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.7}
      onPress={() => {
        navigation.navigate("PhoneDetail", { phone_id: phone.id });
        increaseCount();
      }}
    >
      <View style={styles.subContainer}>
        <Image style={styles.image} source={phone_img_url} />
        <Text>{phone.phName}</Text>
      </View>

      <View style={styles.iconHolder}>
        <TouchableOpacity
          onPress={() => {
            removeFav(phone.id);
            showToast();
          }}
        >
          <Entypo name="trash" size={24} color="#3e3636" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 5,
    flexDirection: "row",
    flex: 1,
    backgroundColor: colors.textColor,
    alignItems: "center",
    margin: 2,
  },
  subContainer: {
    flexDirection: "row",
    flex: 1,
    alignItems: "center",
  },
  image: {
    width: 70,
    height: 70,
    resizeMode: "contain",
  },
  iconHolder: {
    flex: 1,
    justifyContent: "flex-end",
    flexDirection: "row",
    paddingRight: 10,
  },
});
