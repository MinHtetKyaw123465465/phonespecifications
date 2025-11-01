import React from "react";
import { View, Text, StyleSheet } from "react-native";

import { colors } from "../theme/color-theme";

import { Zocial } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import { FontAwesome5 } from "@expo/vector-icons";
import { Entypo } from "@expo/vector-icons";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export const PhoneDetailList = ({ detail }) => {
  return (
    <View style={{ backgroundColor: "white" }}>
      <Text style={styles.title}>{detail.name}</Text>

      {detail.Platform ? (
        <View>
          <View style={styles.subtitleContainer}>
            <Zocial name="android" size={24} color="lightgreen" />
            <Text style={styles.subTitle}>Platform</Text>
          </View>

          {detail.Platform.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Main_Camera ? (
        <View>
          <View style={styles.subtitleContainer}>
            <Ionicons name="ios-aperture" size={24} color="#b24968" />
            <Text style={styles.subTitle}>Camera</Text>
          </View>

          {detail.Main_Camera.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Selfie_camera ? (
        <View>
          <View style={styles.subtitleContainer}>
            <MaterialIcons name="camera-front" size={24} color="#0f117a" />
            <Text style={styles.subTitle}>Selfie camera</Text>
          </View>

          {detail.Selfie_camera.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Memory ? (
        <View>
          <View style={styles.subtitleContainer}>
            <FontAwesome5 name="memory" size={24} color="#facf5a" />
            <Text style={styles.subTitle}>Memory</Text>
          </View>

          {detail.Memory.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Battery ? (
        <View>
          <View style={styles.subtitleContainer}>
            <Entypo name="battery" size={24} color="#83e85a" />
            <Text style={styles.subTitle}>Battery performance</Text>
          </View>

          {detail.Battery.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Display ? (
        <View>
          <View style={styles.subtitleContainer}>
            <MaterialIcons name="settings-display" size={24} color="#582233" />
            <Text style={styles.subTitle}>Display</Text>
          </View>

          {detail.Display.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Network ? (
        <View>
          <View style={styles.subtitleContainer}>
            <MaterialCommunityIcons
              name="access-point-network"
              size={24}
              color="orange"
            />
            <Text style={styles.subTitle}>Network</Text>
          </View>

          {detail.Network.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Launch ? (
        <View>
          <View style={styles.subtitleContainer}>
            <MaterialCommunityIcons
              name="rocket-launch"
              size={24}
              color="green"
            />
            <Text style={styles.subTitle}>Launch</Text>
          </View>

          {detail.Launch.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Body ? (
        <View>
          <View style={styles.subtitleContainer}>
            <MaterialCommunityIcons
              name="page-layout-body"
              size={24}
              color="lightblue"
            />
            <Text style={styles.subTitle}>Body</Text>
          </View>

          {detail.Body.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Sound ? (
        <View>
          <View style={styles.subtitleContainer}>
            <MaterialIcons name="speaker" size={24} color="brown" />
            <Text style={styles.subTitle}>Audio system</Text>
          </View>

          {detail.Sound.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Comms ? (
        <View>
          <View style={styles.subtitleContainer}>
            <Entypo name="network" size={24} color="red" />
            <Text style={styles.subTitle}>Communication</Text>
          </View>

          {detail.Comms.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Features ? (
        <View>
          <View style={styles.subtitleContainer}>
            <MaterialIcons
              name="featured-play-list"
              size={24}
              color="darkgreen"
            />
            <Text style={styles.subTitle}>Features</Text>
          </View>

          {detail.Features.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}

      {detail.Misc ? (
        <View>
          <View style={styles.subtitleContainer}>
            <Entypo name="price-ribbon" size={24} color="gold" />
            <Text style={styles.subTitle}>General</Text>
          </View>

          {detail.Misc.map((n, index) => {
            return (
              <View style={styles.container} key={index.toString()}>
                <Text style={styles.keyText}>{n.key}</Text>
                <Text style={styles.valueText}>{n.value}</Text>
              </View>
            );
          })}
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 5,
    marginBottom: 1,
    backgroundColor: colors.textColor,
    paddingVertical: 5,
  },
  title: {
    textAlign: "center",
    padding: 10,
    fontSize: 17,
    fontWeight: "700",
  },
  keyText: {
    flex: 1,
    color: colors.textSecondary,
  },
  valueText: {
    color: colors.textSecondary,
    flex: 2,
  },
  subTitle: {
    fontSize: 16,
    padding: 5,
    color: "black",
    marginLeft: 5,
  },
  subtitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
    borderBottomColor: "gray",
    borderBottomWidth: 0.5,
    borderTopWidth: 0.5,
    borderTopColor: "gray",
  },
});
