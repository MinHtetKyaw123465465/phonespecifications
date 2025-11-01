import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { Searchbar } from "react-native-paper";
import { calamusPhone } from "../api/calamusPhone";
import { LoadingComponent } from "../components/loading-component";
import { PhoneCard } from "../components/phone-card-component";

export const SearchScreen = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [phoneList, setPhoneList] = useState([]);
  const [errMessage, setErrMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSearched, setIsSearched] = useState(false);

  const searhPhone = async (term) => {
    try {
      const searchQuery = await calamusPhone.get(
        `/specifications/search-phone/${term}`
      );
      setPhoneList(searchQuery.data);
      setIsLoading(false);
      if (searchQuery.data.length === 0) {
        setIsSearched(true);
      }
    } catch (error) {
      setIsLoading(false);
      setErrMessage(error.message);
    }
  };

  if (errMessage) {
    return (
      <View>
        <Text style={{ color: "red", padding: 5, textAlign: "center" }}>
          {errMessage}
        </Text>
      </View>
    );
  }

  return (
    <>
      <View style={styles.searchBarContainer}>
        <Searchbar
          placeholder="Search"
          onSubmitEditing={({ nativeEvent: { text } }) => {
            setSearchTerm(text);
            searhPhone(text);
            setIsLoading(true);
          }}
        />
      </View>
      {isLoading ? (
        <LoadingComponent />
      ) : phoneList && isSearched ? (
        <View>
          <Text style={{ textAlign: "center", color: "gray" }}>
            Nothing found
          </Text>
        </View>
      ) : (
        <FlatList
          data={phoneList}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => {
            return <PhoneCard phone={item} />;
          }}
        />
      )}
    </>
  );
};

const styles = StyleSheet.create({
  searchBarContainer: {
    padding: 5,
  },
});
