import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";
import { api } from "../services/api";

// Defina o tipo de cada viagem
interface Trip {
  id: number;
  route: string;
  status: string;
}

export default function TripsScreen() {
  const [trips, setTrips] = useState<Trip[]>([]); // ✅ tipagem explícita

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await api.get<Trip[]>("/trips");
        setTrips(res.data);
      } catch (error) {
        console.error("Erro ao buscar viagens:", error);
      }
    };
    fetchTrips();
  }, []);

  const handleAccept = async (id: number) => {
    try {
      await api.post(`/trips/${id}/accept`);
      alert("Viagem aceita com sucesso!");
    } catch (error) {
      console.error("Erro ao aceitar viagem:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Viagens disponíveis</Text>

      <FlatList
        data={trips}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.route}>{item.route}</Text>
            <Text style={styles.status}>Status: {item.status}</Text>
            <Button title="Aceitar" onPress={() => handleAccept(item.id)} />
          </View>
        )}
        ListEmptyComponent={<Text>Nenhuma viagem disponível</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff", flex: 1 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  card: {
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: "#f1f1f1",
  },
  route: { fontSize: 16, fontWeight: "500" },
  status: { fontSize: 14, color: "#555", marginBottom: 10 },
});