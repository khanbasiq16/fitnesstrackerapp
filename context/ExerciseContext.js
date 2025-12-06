import React, { createContext, useState } from 'react';

export const ExerciseContext = createContext();

export const ExerciseProvider = ({ children }) => {
  const [exercises, setExercises] = useState([
    { id: '1', name: 'Push Ups', description: 'Do 20 push ups', image: 'https://media.istockphoto.com/id/1149242526/photo/determined-man-doing-push-ups-at-the-gym.jpg?s=612x612&w=0&k=20&c=QFxXGpxps01YLOfrtjhGeu_9-DbwiiLVzumDixHprj0=', completed: false },
    { id: '2', name: 'Squats', description: 'Do 15 squats', image: 'https://media.istockphoto.com/id/1412656736/video/online-workout-service-professional-trainer-explaining-exercise-virtual-video-tutorial-for.avif?s=640x640&k=20&c=55-LqNejMLtfUE7roxSDUkvSwDpax_LmDnC-Ti8Ieco=', completed: false },
  ]);

  const addExercise = (exercise) => {
    setExercises(prev => [...prev, { id: Date.now().toString(), ...exercise, completed: false }]);
  };

  const toggleCompleted = (id) => {
    setExercises(prev => prev.map(ex => ex.id === id ? { ...ex, completed: !ex.completed } : ex));
  };

  // <-- New delete function
  const deleteExercise = (id) => {
    setExercises(prev => prev.filter(ex => ex.id !== id));
  };

  return (
    <ExerciseContext.Provider value={{ exercises, addExercise, toggleCompleted, deleteExercise }}>
      {children}
    </ExerciseContext.Provider>
  );
};
