import React, { useContext } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { ExerciseContext } from '../context/ExerciseContext';
import { useNavigation } from '@react-navigation/native';

export default function ExerciseDetailScreen({ route }) {
  const { id } = route.params;
  const { exercises, toggleCompleted } = useContext(ExerciseContext);
  const navigation = useNavigation(); // <-- get navigation object

  const exercise = exercises.find(ex => ex.id === id);
  if (!exercise) return <Text>Exercise not found</Text>;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{exercise.name}</Text>
        <Image source={{ uri: exercise.image }} style={styles.image} />
        <Text style={styles.description}>{exercise.description}</Text>

       <View style={{ marginTop: 10 }}>
  <TouchableOpacity
    style={[styles.button, exercise.completed ? styles.incomplete : styles.complete]}
    onPress={() => toggleCompleted(exercise.id)}
  >
    <Text style={styles.buttonText}>
      {exercise.completed ? 'Mark as Incomplete' : 'Mark as Completed'}
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[styles.backButton]}
    onPress={() => navigation.goBack()}
  >
    <Text style={styles.backButtonText}>Back</Text>
  </TouchableOpacity>
</View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 16, color: '#333' },
  image: { width: '100%', height: 450, borderRadius: 16, marginBottom: 16 },
  description: { fontSize: 16, color: '#555', marginBottom: 20 },
  button: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  complete: { backgroundColor: '#4e9bff' },
  incomplete: { backgroundColor: '#ff6b6b' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
