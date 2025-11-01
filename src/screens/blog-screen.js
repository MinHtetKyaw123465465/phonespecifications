import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { calamusPhone } from "../api/calamusPhone";
import { LoadingComponent } from "../components/loading-component";
import { PostCard } from "../components/post-card-component";

const deviceWidth = Dimensions.get("window").width;

export const BlogScreen = () => {
  const [posts, setPosts] = useState([]);
  const [errMessage, setErrMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [nextLoading, setNextLoading] = useState(false);

  const getPosts = async () => {
    try {
      const fetchPosts = await calamusPhone.get("/posts", {
        params: {
          page: 1,
        },
      });
      setNextPageToken(fetchPosts.data.nextPageToken);
      setPosts(fetchPosts.data.data);
      setIsLoading(false);
    } catch (error) {
      setErrMessage(error.message);
      setIsLoading(false);
      console.log(error.message);
    }
  };

  const getNextPosts = async () => {
    if (nextPageToken) {
      try {
        setNextLoading(true);
        const nextPosts = await calamusPhone.get("/posts", {
          params: {
            page: nextPageToken,
          },
        });
        setPosts([...posts, ...nextPosts.data.data]);
        setNextPageToken(nextPosts.data.nextPageToken);
        setNextLoading(false);
      } catch (error) {
        console.log(error);
        setNextLoading(false);
      }
    }
  };

  useEffect(() => {
    setIsLoading(true);
    getPosts();
  }, []);

  if (isLoading) {
    return <LoadingComponent />;
  }

  if (errMessage.length) {
    return (
      <View style={{ padding: 5 }}>
        <Text style={{ color: "red", textAlign: "center" }}>{errMessage}</Text>
      </View>
    );
  }

  const NextLoading = nextLoading ? (
    <ActivityIndicator color="gray" style={{ padding: 5 }} />
  ) : null;

  return (
    <View>
      <FlatList
        data={posts}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => {
          return <PostCard post={item} />;
        }}
        onEndReached={getNextPosts}
        onEndReachedThreshold={0}
        ListFooterComponent={NextLoading}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};
