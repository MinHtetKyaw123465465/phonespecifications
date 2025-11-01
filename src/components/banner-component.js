import React from "react";
import { View, Platform } from "react-native";
import { AdMobBanner } from "expo-ads-admob";

const adUnit =
  Platform.OS === "ios"
    ? "ca-app-pub-3940256099942544/2934735716"
    : "ca-app-pub-2472405866346270/2149730669";

export const Banner = () => {
  return (
    <View style={{ width: "100%" }}>
      <AdMobBanner
        style={{ alignSelf: "center" }}
        bannerSize="smartBannerPortrait"
        adUnitID={adUnit} // Test ID, Replace with your-admob-unit-id
      />
    </View>
  );
};
