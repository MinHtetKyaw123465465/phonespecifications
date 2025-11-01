import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  Dimensions,
  ActivityIndicator,
} from "react-native";

import { calamusPhone } from "../api/calamusPhone";
import { LoadingComponent } from "../components/loading-component";
import { PhoneCard } from "../components/phone-card-component";

const deviceWidth = Dimensions.get("window").width;

export const PhoneListScreen = ({ route }) => {
  const columnsOfList = deviceWidth <= 768 ? 1 : 2;
  const onReachThrehold = deviceWidth <= 768 ? 0.05 : 0.1;
  const { companyId } = route.params;
  const [phoneList, setPhoneList] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [pageToken, setPageToken] = useState(null);
  const [isNextLoading, setIsNextLoading] = useState(false);

  const getPhoneList = async () => {
    try {
      const getList = await calamusPhone.get("/specifications", {
        params: {
          page: 1,
          company_id: companyId,
        },
      });
      setPageToken(getList.data.nextPageToken);
      setPhoneList(getList.data.data);
      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      setError(err.message);
      console.log(err.message);
    }
  };

  const getNextPhoneList = async () => {
    if (pageToken) {
      try {
        setIsNextLoading(true);
        const getList = await calamusPhone.get("/specifications", {
          params: {
            page: pageToken,
            company_id: companyId,
          },
        });
        setPhoneList([...phoneList, ...getList.data.data]);
        setPageToken(getList.data.nextPageToken);
        setIsNextLoading(false);
      } catch (error) {
        setIsNextLoading(false);
        console.log(error.message);
      }
    }
  };

  useEffect(() => {
    getPhoneList();
    setIsLoading(true);
  }, []);

  const NextLoading = isNextLoading ? (
    <ActivityIndicator color="gray" style={{ padding: 5 }} />
  ) : null;

  if (isLoading) {
    return <LoadingComponent />;
  }

  if (error) {
    return (
      <View>
        <Text style={{ color: "red", textAlign: "center" }}>{error}</Text>
      </View>
    );
  }

  return (
    <View>
      <FlatList
        numColumns={columnsOfList}
        data={phoneList}
        keyExtractor={(item) => item.name + item.id}
        renderItem={({ item }) => {
          return <PhoneCard phone={item} />;
        }}
        onEndReachedThreshold={onReachThrehold}
        onEndReached={getNextPhoneList}
        ListFooterComponent={NextLoading}
      />
    </View>
  );
};
