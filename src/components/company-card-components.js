import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/core";

import { colors } from "../theme/color-theme";

const phoneheight = Dimensions.get("window").width;

const imageHeight = () => {
  if (phoneheight <= 768) {
    return phoneheight / 2;
  }
  return phoneheight / 3;
};

export const CompanyCard = ({ company }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.cardContainer}
      activeOpacity={0.6}
      onPress={() =>
        navigation.navigate("PhoneList", { companyId: company.company_id })
      }
    >
      <Image
        style={styles.image}
        source={{
          uri:
            "http://trendyphone.calamuseducation.com/storage/app/" +
            company.logo,
        }}
      />
      <View style={styles.textContainer}>
        <Text style={styles.text}>{company.company_name}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: phoneheight / 2 - 6,
    margin: 3,
    backgroundColor: colors.primary,
    borderRadius: 5,
  },
  image: {
    width: "100%",
    height: imageHeight(),
    resizeMode: "cover",
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
  textContainer: {
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    margin: 5,
    color: colors.textColor,
  },
});
