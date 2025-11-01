import React, { useState } from "react";
import { Image } from "react-native";
import { StackNavigator } from "./src/navigation/stack-navigator";
import { NavigationContainer } from "@react-navigation/native";
import { FavouriteContextProvider } from "./src/context/favourites-context";
import * as firebase from "firebase";

import AppLoading from "expo-app-loading";
import { Asset } from "expo-asset";
import { CountContextProvider } from "./src/context/count-context";

const cacheImages = (images) => {
  return images.map((image) => {
    if (typeof image === "string") {
      return Image.prefetch(image);
    } else {
      return Asset.fromModule(image).downloadAsync();
    }
  });
};

const firebaseConfig = {
  apiKey: "AIzaSyDCXf69cyuevFNJPMS7YeLVr32bKww3654",
  authDomain: "phone-reviews-31f8a.firebaseapp.com",
  projectId: "phone-reviews-31f8a",
  storageBucket: "phone-reviews-31f8a.appspot.com",
  messagingSenderId: "697519665251",
  appId: "1:697519665251:web:846129caddb4b35fa6c856",
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default function App() {
  const [isReady, setIsReady] = useState(false);

  const _loadAssetsAsync = async () => {
    const imageAssets = cacheImages([require("./assets/loading.gif")]);
    await Promise.all([...imageAssets]);
  };

  if (!isReady) {
    return (
      <AppLoading
        startAsync={_loadAssetsAsync}
        onFinish={() => setIsReady(true)}
        onError={console.warn}
      />
    );
  }

  return (
    <CountContextProvider>
      <FavouriteContextProvider>
        <NavigationContainer>
          <StackNavigator />
        </NavigationContainer>
      </FavouriteContextProvider>
    </CountContextProvider>
  );
}
