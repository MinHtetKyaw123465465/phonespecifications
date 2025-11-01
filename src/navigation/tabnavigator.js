import React from "react";
import { View, Text } from "react-native";
import { createMaterialBottomTabNavigator } from "@react-navigation/material-bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { MainScreen } from "../screens/main-screen";
import { MaterialIcons } from "@expo/vector-icons";

import { colors } from "../theme/color-theme";
import { SettingsScreen } from "../screens/settings-screen";
import { FontAwesome5 } from "@expo/vector-icons";
import { BlogScreen } from "../screens/blog-screen";

const Tab = createMaterialBottomTabNavigator();

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      activeColor={colors.primary}
      inactiveColor={colors.textSecondary}
      barStyle={{ backgroundColor: colors.textColor }}
    >
      <Tab.Screen
        name="BrandsList"
        component={MainScreen}
        options={{
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Ionicons name="list-circle" size={24} color={colors.primary} />
            ) : (
              <Ionicons
                name="list-circle"
                size={24}
                color={colors.textSecondary}
              />
            ),
        }}
      />
      <Tab.Screen
        name="Blog"
        component={BlogScreen}
        options={{
          tabBarIcon: ({ focused }) =>
            focused ? (
              <FontAwesome5 name="microblog" size={24} color={colors.primary} />
            ) : (
              <FontAwesome5
                name="microblog"
                size={24}
                color={colors.textSecondary}
              />
            ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ focused }) =>
            focused ? (
              <Ionicons name="ios-settings" size={24} color={colors.primary} />
            ) : (
              <Ionicons
                name="ios-settings"
                size={24}
                color={colors.textSecondary}
              />
            ),
        }}
      />
    </Tab.Navigator>
  );
};
