import React, { useContext } from "react";
import { View, Text, FlatList } from "react-native";
import { FavouriteContext } from "../context/favourites-context";
import { FavouriteCardComponent } from "../components/favourite-card-component";

export const favouriteScreen = () => {
  const { favourites, removeFromFav } = useContext(FavouriteContext);

  if (!favourites.length) {
    return (
      <View>
        <Text style={{ padding: 5, textAlign: "center", color: "gray" }}>
          Your favourite phones will be display here
        </Text>
      </View>
    );
  }
  return (
    <View>
      <FlatList
        data={favourites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          return (
            <FavouriteCardComponent phone={item} removeFav={removeFromFav} />
          );
        }}
      />
    </View>
  );
};
