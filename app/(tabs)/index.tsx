// app/index.tsx
import React, { useState } from "react";
import { SafeAreaView, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const [search, setSearch] = useState("");

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>📚 도서관</Text>
        <TextInput
          placeholder="책 검색..."
          style={{
            borderWidth: 1,
            padding: 10,
            marginTop: 10,
            borderRadius: 8,
          }}
          onChangeText={setSearch}
        />
        <Text style={{ marginTop: 20 }}>검색어: {search}</Text>
        {/* 여기에 나중에 도서 목록(FlatList)을 넣을 거예요! */}
      </View>
    </SafeAreaView>
  );
}
