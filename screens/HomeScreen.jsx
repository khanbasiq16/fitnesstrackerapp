import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, Pressable } from 'react-native';
import { ExerciseContext } from '../context/ExerciseContext';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const { exercises, deleteExercise } = useContext(ExerciseContext);

  const handleDelete = (id) => {
    Alert.alert(
      "Delete Exercise",
      "Are you sure you want to delete this exercise?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => deleteExercise(id) }
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={[styles.card, item.completed && styles.completedCard]}>
      <Pressable
        style={{ flex: 1 }}
        onPress={() => navigation.navigate('ExerciseDetail', { id: item.id })}
      >
        <Text style={[styles.title, item.completed && styles.completedText]}>
          {item.name}
        </Text>
        <Text style={styles.description}>
          {item.description}
        </Text>
      </Pressable>

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={() => navigation.navigate('AddExercise', { id: item.id })}
          style={styles.actionButton}
        >
          <Ionicons name="pencil" size={20} color="#4e9bff" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleDelete(item.id)}
          style={styles.actionButton}
        >
          <Ionicons name="trash" size={20} color="#ff4d4d" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Exercises</Text>
        <Text style={styles.headerSubtitle}>{exercises.length} exercises</Text>
      </View>

      <FlatList
        data={exercises}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={renderItem}
      />

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddExercise')}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', paddingHorizontal: 16, paddingTop: 24 },
  
  // Header
  header: { marginBottom: 16 },
  headerTitle: { fontSize: 28, fontWeight: '700', color: '#333' },
  headerSubtitle: { fontSize: 16, color: '#666', marginTop: 4 },

  // Card
  card: {
    padding: 20,
    marginVertical: 8,
    borderRadius: 16,
    backgroundColor: '#fff',
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  completedCard: { backgroundColor: '#d1ffd6' },
  title: { fontSize: 18, fontWeight: '600', color: '#333' },
  description: { fontSize: 14, color: '#666', marginTop: 4 },
  completedText: { textDecorationLine: 'line-through', color: '#888' },

  actions: { flexDirection: 'row', gap: 12 },
  actionButton: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: '#f0f2f5',
  },

  // Floating Add Button
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    backgroundColor: '#4e9bff',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 10,
  },
});
