import React from "react";
import { View, Text, Button, TouchableOpacity } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TabNavigator } from "./tabnavigator";
import { PhoneListScreen } from "../screens/phone-list-view-screen";
import { PhoneDetailScreen } from "../screens/phone-detail-screen";
import { TransitionPresets } from "@react-navigation/native-stack";

import { colors } from "../theme/color-theme";
import { SearchScreen } from "../screens/search-screen";
import { CompareSearchScreen } from "../screens/compare-search-screen";
import { CompareDetail } from "../screens/phone-compare-detail-screen";
import { favouriteScreen } from "../screens/favourites-screen";
import { BlogDetailScreen } from "../screens/blog-detail-screen";

const Stack = createNativeStackNavigator();

export const StackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={TabNavigator}
        options={({ navigation }) => ({
          headerTitle: "Phone reviews",
          headerTintColor: colors.primary,
          headerRight: () => (
            <TouchableOpacity
              onPress={() => navigation.navigate("SearchPhone")}
            >
              <Text style={{ fontSize: 17, color: "gray" }}>Search</Text>
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="PhoneList"
        component={PhoneListScreen}
        options={{
          headerTitle: "Phones List",
          animation: "none",
          headerTintColor: colors.primary,
        }}
      />
      <Stack.Screen
        name="PhoneDetail"
        component={PhoneDetailScreen}
        options={({ navigation }) => ({
          headerTitle: "Phone details",
          animation: "none",
          headerTintColor: colors.primary,
        })}
      />
      <Stack.Screen
        name="SearchPhone"
        component={SearchScreen}
        options={{
          headerTitle: "Search phone",
          animation: "none",
          headerTintColor: colors.primary,
        }}
      />
      <Stack.Screen
        name="SearchCompare"
        component={CompareSearchScreen}
        options={{
          headerTitle: "Search phone",
          animation: "none",
          headerTintColor: colors.primary,
        }}
      />
      <Stack.Screen
        name="CompareDetail"
        component={CompareDetail}
        options={{
          headerTitle: "Details",
          animation: "none",
          headerTintColor: colors.primary,
        }}
      />
      <Stack.Screen
        name="Favourites"
        component={favouriteScreen}
        options={({ navigation }) => ({
          headerTitle: "Favourites",
          animation: "none",
          headerTintColor: colors.primary,
        })}
      />
      <Stack.Screen
        name="BlogDetail"
        component={BlogDetailScreen}
        options={({ navigation }) => ({
          headerTitle: "Blog post",
          animation: "none",
          headerTintColor: colors.primary,
        })}
      />
    </Stack.Navigator>
  );
};
