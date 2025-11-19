
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { collection, query, where, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';

const UserHomeScreen = () => {
  const [tasks, setTasks] = useState([]);
  const user = auth.currentUser;

  useEffect(() => {
    if (user) {
      const q = query(collection(db, 'tasks'), where('userId', '==', user.uid));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const tasksData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setTasks(tasksData);
      });

      return unsubscribe;
    }
  }, [user]);

  const handleCompleteTask = async (taskId) => {
    const taskDocRef = doc(db, 'tasks', taskId);
    await updateDoc(taskDocRef, {
      completed: true,
    });
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>My Tasks</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 10, borderBottomWidth: 1 }}>
            <Text style={{ fontSize: 18 }}>{item.title}</Text>
            <Text>{item.description}</Text>
            <Text>Completed: {item.completed ? 'Yes' : 'No'}</Text>
            {!item.completed && (
              <Button title="Complete Task" onPress={() => handleCompleteTask(item.id)} />
            )}
          </View>
        )}
      />
    </View>
  );
};

export default UserHomeScreen;
