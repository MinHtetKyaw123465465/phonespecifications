import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Share,
  Modal,
} from "react-native";

import { expo } from "../../app.json";

import { colors } from "../theme/color-theme";
import { FontAwesome } from "@expo/vector-icons";
import { AntDesign } from "@expo/vector-icons";
import { Entypo } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";

export const SettingsScreen = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const onShare = async () => {
    try {
      const result = await Share.share({
        message:
          "https://play.google.com/store/apps/details?id=com.moekaung.phonereviews&hl=en_US&gl=US",
        url: "https://play.google.com/store/apps/details?id=com.moekaung.phonereviews",
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
        } else {
        }
      } else if (result.action === Share.dismissedAction) {
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.settingContainer}
        onPress={() => navigation.navigate("Favourites")}
      >
        <MaterialIcons name="favorite" style={styles.icon} color="red" />
        <Text>Favourites</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.settingContainer} onPress={onShare}>
        <FontAwesome name="share-square-o" color="green" style={styles.icon} />
        <Text>Share our app</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.settingContainer}
        onPress={() => setModalVisible(!modalVisible)}
      >
        <AntDesign
          name="exclamationcircleo"
          style={styles.icon}
          color="orange"
        />
        <Text>About app</Text>
      </TouchableOpacity>
      <Modal
        visible={modalVisible}
        animationType="none"
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalTextContainer}>
            <Text style={styles.title}>Phone Reviews</Text>
            <Text>Version -{expo.version}</Text>
            <Text>Developer - Mad Max</Text>
          </View>
          <TouchableOpacity
            style={styles.modalExitIconContainer}
            onPress={() => setModalVisible(!modalVisible)}
          >
            <Entypo name="circle-with-cross" style={styles.modalExitIcon} />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  settingContainer: {
    backgroundColor: "white",
    padding: 5,
    marginVertical: 2,
    elevation: 2,
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 3,
  },
  icon: {
    fontSize: 30,
    margin: 5,
    marginRight: 10,
  },
  modalContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
  },
  modalTextContainer: {
    alignItems: "center",
  },
  title: {
    color: colors.primary,
    fontSize: 20,
  },
  modalExitIconContainer: {
    position: "absolute",
    top: 1,
    right: 1,
  },
  modalExitIcon: {
    color: "gray",
    fontSize: 40,
  },
});
