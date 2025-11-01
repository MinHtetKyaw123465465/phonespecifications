import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, ScrollView } from "react-native";
import { CompanyCard } from "../components/company-card-components";
import { calamusPhone } from "../api/calamusPhone";
import { PplPhoneCard } from "../components/popular-card-component";
import { colors } from "../theme/color-theme";
import { LoadingComponent } from "../components/loading-component";

export const MainScreen = () => {
  const [pplPhones, setPplPhones] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const getCompanies = async () => {
    try {
      const companies = await calamusPhone.get("/companies");
      setCompanies(companies.data);
      setLoading(false);
    } catch (error) {
      setErrorMsg(error.message);
      setLoading(false);
    }
  };

  const getPplPhones = async () => {
    try {
      const ppl_phone_list = await calamusPhone.get("/popular-phone");
      setPplPhones(ppl_phone_list.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    setLoading(true);
    getPplPhones();
    getCompanies();
  }, []);
  if (loading) {
    return <LoadingComponent />;
  }

  if (errorMsg.length) {
    return (
      <View>
        <Text style={{ padding: 5, color: "red" }}>{errorMsg}</Text>
      </View>
    );
  }

  return (
    <ScrollView>
      {pplPhones.length ? (
        <View style={{ backgroundColor: colors.primary }}>
          <View style={{ backgroundColor: "white", paddingVertical: 5 }}>
            <Text
              style={{
                fontSize: 15,
                color: "gray",
                marginLeft: 10,
                textAlign: "center",
              }}
            >
              Popular Phones
            </Text>
          </View>
          <FlatList
            data={pplPhones}
            keyExtractor={(item) => item.id.toString()}
            horizontal={true}
            renderItem={({ item }) => {
              return <PplPhoneCard phone={item} />;
            }}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      ) : null}
      <View style={styles.companyContainer}>
        {companies.map((u) => {
          return <CompanyCard company={u} key={u.id.toString()} />;
        })}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  companyContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-around",
  },
});
