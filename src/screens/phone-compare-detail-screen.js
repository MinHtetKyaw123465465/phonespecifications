import React, { useState, useEffect, useContext } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { calamusPhone } from "../api/calamusPhone";
import { LoadingComponent } from "../components/loading-component";
import { Feather } from "@expo/vector-icons";
import { Foundation } from "@expo/vector-icons";
import { FontAwesome5 } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../theme/color-theme";
import { Banner } from "../components/banner-component";

export const CompareDetail = ({ route }) => {
  const { phoneOneDetail, phone_id } = route.params;
  const [phoneTwoDetail, setPhoneTwoDetail] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [errMessage, setErrMessage] = useState("");

  useEffect(() => {
    setIsLoading(true);
    getPhoneTwoDetail();
  }, []);

  const getPhoneTwoDetail = async () => {
    try {
      const phoneTwoDetail = await calamusPhone.get(
        `/specifications/${phone_id}`
      );
      setPhoneTwoDetail(phoneTwoDetail.data);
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

  if (!phoneTwoDetail) {
    return null;
  }
  return (
    <>
      <ScrollView>
        <View style={styles.phoneNameContainer}>
          <View style={styles.phoneSubContainer}>
            <Text style={styles.phoneNameText}>{phoneOneDetail.name}</Text>
          </View>
          <View style={styles.phoneSubContainer}>
            <Text style={styles.phoneNameText}>{phoneTwoDetail.name}</Text>
          </View>
        </View>
        <View style={styles.subTitleContainer}>
          <Feather name="smartphone" size={24} color={colors.primary} />
          <Text style={styles.subTitle}>Size/ Dimensions</Text>
        </View>
        <View style={styles.dataContainer}>
          <View style={styles.dataSubContainer}>
            {phoneOneDetail.Display
              ? phoneOneDetail.Display.filter((item) => {
                  return item.key === "Size";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
          <View style={styles.dataSubContainer}>
            {phoneTwoDetail.Display
              ? phoneTwoDetail.Display.filter((item) => {
                  return item.key === "Size";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
        </View>

        <View style={styles.subTitleContainer}>
          <Foundation name="projection-screen" size={24} color="blue" />
          <Text style={styles.subTitle}>Display Screen</Text>
        </View>
        <View style={styles.dataContainer}>
          <View style={styles.dataSubContainer}>
            {phoneOneDetail.Display
              ? phoneOneDetail.Display.filter((item) => {
                  return item.key === "Resolution";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
          <View style={styles.dataSubContainer}>
            {phoneTwoDetail.Display
              ? phoneTwoDetail.Display.filter((item) => {
                  return item.key === "Resolution";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
        </View>

        <View style={styles.subTitleContainer}>
          <Ionicons name="ios-logo-android" size={24} color="lightgreen" />
          <Text style={styles.subTitle}>Operation system</Text>
        </View>
        <View style={styles.dataContainer}>
          <View style={styles.dataSubContainer}>
            {phoneOneDetail.Platform
              ? phoneOneDetail.Platform.filter((item) => {
                  return item.key === "OS";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
          <View style={styles.dataSubContainer}>
            {phoneTwoDetail.Platform
              ? phoneTwoDetail.Platform.filter((item) => {
                  return item.key === "OS";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
        </View>

        <View style={styles.subTitleContainer}>
          <Feather name="cpu" size={24} color="red" />
          <Text style={styles.subTitle}>CPU</Text>
        </View>
        <View style={styles.dataContainer}>
          <View style={styles.dataSubContainer}>
            {phoneOneDetail.Platform
              ? phoneOneDetail.Platform.filter((item) => {
                  return item.key === "CPU";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
          <View style={styles.dataSubContainer}>
            {phoneTwoDetail.Platform
              ? phoneTwoDetail.Platform.filter((item) => {
                  return item.key === "CPU";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
        </View>

        <View style={styles.subTitleContainer}>
          <FontAwesome5 name="memory" size={24} color="orange" />
          <Text style={styles.subTitle}>Memory</Text>
        </View>
        <View style={styles.dataContainer}>
          <View style={styles.dataSubContainer}>
            {phoneOneDetail.Memory
              ? phoneOneDetail.Memory.filter((item) => {
                  return item.key === "Internal";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
          <View style={styles.dataSubContainer}>
            {phoneTwoDetail.Memory
              ? phoneTwoDetail.Memory.filter((item) => {
                  return item.key === "Internal";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
        </View>

        <View style={styles.subTitleContainer}>
          <MaterialIcons name="camera" size={24} color="brown" />
          <Text style={styles.subTitle}>Main camera</Text>
        </View>
        <View style={styles.dataContainer}>
          <View style={styles.dataSubContainer}>
            {phoneOneDetail.Main_Camera
              ? phoneOneDetail.Main_Camera.map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
          <View style={styles.dataSubContainer}>
            {phoneTwoDetail.Main_Camera
              ? phoneTwoDetail.Main_Camera.map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
        </View>

        <View style={styles.subTitleContainer}>
          <MaterialCommunityIcons
            name="camera-front-variant"
            size={24}
            color="darkgreen"
          />
          <Text style={styles.subTitle}>Selfie camera</Text>
        </View>
        <View style={styles.dataContainer}>
          <View style={styles.dataSubContainer}>
            {phoneOneDetail.Selfie_camera
              ? phoneOneDetail.Selfie_camera.map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
          <View style={styles.dataSubContainer}>
            {phoneTwoDetail.Selfie_camera
              ? phoneTwoDetail.Selfie_camera.map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
        </View>

        <View style={styles.subTitleContainer}>
          <MaterialCommunityIcons
            name="battery-heart-variant"
            size={24}
            color="lightblue"
          />
          <Text style={styles.subTitle}>Battery Performance</Text>
        </View>
        <View style={styles.dataContainer}>
          <View style={styles.dataSubContainer}>
            {phoneOneDetail.Battery
              ? phoneOneDetail.Battery.filter((item) => {
                  return item.key === "Type";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
          <View style={styles.dataSubContainer}>
            {phoneTwoDetail.Battery
              ? phoneTwoDetail.Battery.filter((item) => {
                  return item.key === "Type";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
        </View>

        <View style={styles.subTitleContainer}>
          <Ionicons name="md-pricetags-outline" size={24} color="gold" />
          <Text style={styles.subTitle}>Price</Text>
        </View>
        <View style={styles.dataContainer}>
          <View style={styles.dataSubContainer}>
            {phoneOneDetail.Misc
              ? phoneOneDetail.Misc.filter((item) => {
                  return item.key === "Price";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
          <View style={styles.dataSubContainer}>
            {phoneTwoDetail.Misc
              ? phoneTwoDetail.Misc.filter((item) => {
                  return item.key === "Price";
                }).map((u) => {
                  return (
                    <Text style={styles.dataText} key={u.value.toString()}>
                      {u.value}
                    </Text>
                  );
                })
              : null}
          </View>
        </View>
      </ScrollView>
      <Banner />
    </>
  );
};

const styles = StyleSheet.create({
  phoneNameContainer: {
    flexDirection: "row",
    backgroundColor: "white",
  },
  phoneSubContainer: {
    flex: 1,
    padding: 10,
    borderColor: "black",
    borderWidth: 0.3,
  },
  phoneNameText: {
    fontSize: 14,
    textAlign: "center",
    fontWeight: "bold",
  },
  dataContainer: {
    flexDirection: "row",
    backgroundColor: "white",
  },
  dataSubContainer: {
    flex: 1,
    padding: 5,
    borderColor: "gray",
    borderWidth: 0.3,
  },
  dataText: {
    fontSize: 12,
    textAlign: "center",
  },
  subTitleContainer: {
    padding: 7,
    flexDirection: "row",
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  subTitle: {
    marginLeft: 5,
  },
});
