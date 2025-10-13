import React from "react";
import { SafeAreaView, Text } from "react-native";
import TripsScreen from "../my-app/app/screens/TripsScreen";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TripsScreen />
    </SafeAreaView>
  );
}
