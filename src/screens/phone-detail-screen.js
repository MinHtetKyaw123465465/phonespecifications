import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  ToastAndroid,
} from "react-native";

import { FavouriteContext } from "../context/favourites-context";

import { calamusPhone } from "../api/calamusPhone";
import { LoadingComponent } from "../components/loading-component";
import { PhoneDetailList } from "../components/phoneDetailList-component";
import { MaterialIcons } from "@expo/vector-icons";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { CountContext } from "../context/count-context";
import { Banner } from "../components/banner-component";
import { AdMobInterstitial } from "expo-ads-admob";

export const PhoneDetailScreen = ({ route, navigation }) => {
  const { phone_id } = route.params;
  const [phoneDetail, setPhoneDetail] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [errMessage, setErrMessage] = useState("");
  const phone_img_url = phoneDetail.image_url
    ? {
        uri:
          "https://www.calamuseducation.com/trendyphone/storage/app/" +
          phoneDetail.image_url,
      }
    : require("../../assets/icon.png");
  const { favourites, addToFav, removeFromFav } = useContext(FavouriteContext);
  const { count } = useContext(CountContext);
  const isFavourite = favourites.find((item) => item.id === phone_id);

  const removeToast = () => {
    ToastAndroid.show("Removed from favourites", ToastAndroid.SHORT);
  };
  const addToast = () => {
    ToastAndroid.show("Added to favourites", ToastAndroid.SHORT);
  };

  const showInterstitial = async () => {
    try {
      await AdMobInterstitial.setAdUnitID(
        "ca-app-pub-2472405866346270/7939762328"
      );
      await AdMobInterstitial.requestAdAsync();
      await AdMobInterstitial.showAdAsync();
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getPhoneDetail();
    setIsLoading(true);
    if (count.current == 5) {
      showInterstitial();
    }

    console.log(count.current);
  }, []);

  const getPhoneDetail = async () => {
    try {
      const phDetail = await calamusPhone.get(`/specifications/${phone_id}`);
      setPhoneDetail(phDetail.data);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log(error.message);
      setErrMessage(error.message);
    }
  };

  if (isLoading) {
    return <LoadingComponent />;
  }

  if (errMessage) {
    return (
      <View>
        <Text style={{ color: "red", textAlign: "center" }}>{errMessage}</Text>
      </View>
    );
  }

  if (!phoneDetail) {
    return null;
  }

  return (
    <>
      <ScrollView>
        <View style={{ flex: 1, backgroundColor: "white" }}>
          <Image
            source={phone_img_url}
            style={{ width: "100%", height: 200, resizeMode: "contain" }}
          />
        </View>
        <View style={styles.iconContainer}>
          {isFavourite ? (
            <TouchableOpacity
              style={styles.iconHolder}
              activeOpacity={0.7}
              onPress={() => {
                removeFromFav(phone_id);
                removeToast();
              }}
            >
              <MaterialIcons name="favorite" size={25} color="red" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.iconHolder}
              activeOpacity={0.7}
              onPress={() => {
                addToFav({
                  id: phoneDetail.id,
                  img_url: phoneDetail.image_url,
                  phName: phoneDetail.name,
                });
                addToast();
              }}
            >
              <MaterialIcons name="favorite" size={25} color="#f7e8e8" />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.iconHolder}
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate("SearchCompare", { phoneDetail })
            }
          >
            <MaterialCommunityIcons
              name="compare-horizontal"
              size={25}
              color="green"
            />
          </TouchableOpacity>
        </View>
        <PhoneDetailList detail={phoneDetail} />
      </ScrollView>
      <Banner />
    </>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    padding: 5,
    backgroundColor: "white",
  },
  iconHolder: {
    padding: 10,
    borderRadius: 22.5,
    elevation: 4,
    backgroundColor: "white",
    marginHorizontal: 3,
    alignItems: "center",
    justifyContent: "center",
  },
});
