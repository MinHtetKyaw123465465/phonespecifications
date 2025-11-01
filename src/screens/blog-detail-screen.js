import React, { useEffect } from "react";
import { Text, ScrollView, StyleSheet, Image } from "react-native";
import { Banner } from "../components/banner-component";
import { AdMobInterstitial } from "expo-ads-admob";

export const BlogDetailScreen = ({ route }) => {
  const { post } = route.params;
  console.log(post);
  const image_url = post.url
    ? {
        uri:
          "https://www.calamuseducation.com/trendyphone/storage/app/" +
          post.url,
      }
    : require("../../assets/icon.png");
  const showInterstitial = async () => {
    try {
      await AdMobInterstitial.setAdUnitID(
        "ca-app-pub-2472405866346270/7939762328"
      );
      await AdMobInterstitial.requestAdAsync();
      await AdMobInterstitial.showAdAsync();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    showInterstitial();
  }, []);

  return (
    <>
      <ScrollView style={styles.container}>
        <Image source={image_url} style={styles.image} />
        <Text style={styles.title}>{post.post_title}</Text>
        <Text style={styles.textBody}>{post.post_body}</Text>
      </ScrollView>
      <Banner />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    paddingTop: 10,
    paddingHorizontal: 10,
  },
  textBody: {
    fontSize: 16,
    padding: 10,
    lineHeight: 30,
    letterSpacing: 0.1,
  },
  image: {
    width: 300,
    height: 200,
    alignSelf: "center",
    marginBottom: 20,
    resizeMode: "contain",
  },
});
