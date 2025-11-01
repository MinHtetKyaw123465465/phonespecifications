import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";

import { useNavigation } from "@react-navigation/core";

const deviceWidth = Dimensions.get("window").width;

export const PostCard = ({ post }) => {
  // const dateArray = post.updated_at.split(" ");
  const navigation = useNavigation();
  const image_url = post.url
    ? {
        uri:
          "https://www.calamuseducation.com/trendyphone/storage/app/" +
          post.url,
      }
    : require("../../assets/icon.png");

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.container}
      onPress={() => navigation.navigate("BlogDetail", { post })}
    >
      <View>
        <Image source={image_url} style={styles.image} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{post.post_title}</Text>
        {/* <Text style={styles.date}> Uploaded at {dateArray[0]} </Text> */}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    margin: 1,
    backgroundColor: "white",
  },
  image: {
    width: deviceWidth / 2.9,
    height: deviceWidth / 4,
    resizeMode: "stretch",
  },
  date: {
    color: "gray",
    fontSize: 11,
    marginTop: 2,
  },
  textContainer: {
    flex: 1,
    padding: 5,
  },
  title: {
    fontSize: 13,
  },
});
