import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StatusBar,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { db } from './firebaseConfig';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
} from 'firebase/firestore';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  // Real-time Firestore sync
  useEffect(() => {
    const q = query(collection(db, 'tasks'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTasks(list);
    });
    return () => unsubscribe();
  }, []);

  // Add new task
  const addTask = async () => {
    const trimmed = task.trim();
    if (!trimmed) return;
    try {
      await addDoc(collection(db, 'tasks'), {
        text: trimmed,
        status: 'Pending',
        createdAt: new Date(),
      });
      setTask('');
    } catch (error) {
      console.log('Add error:', error);
    }
  };

  // Delete task
  const confirmDelete = (id) => {
    Alert.alert('Delete task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteTask(id),
      },
    ]);
  };

  const deleteTask = async (id) => {
    try {
      await deleteDoc(doc(db, 'tasks', id));
    } catch (error) {
      console.log('Delete error:', error);
    }
  };

  // Toggle status
  const toggleStatus = async (id, currentStatus) => {
    try {
      await updateDoc(doc(db, 'tasks', id), {
        status: currentStatus === 'Pending' ? 'Done' : 'Pending',
      });
    } catch (error) {
      console.log('Status toggle error:', error);
    }
  };

  // Filter tasks
  const pendingTasks = tasks.filter((t) => t.status === 'Pending');
  const doneTasks = tasks.filter((t) => t.status === 'Done');

  const renderItem = ({ item }) => (
    <View style={styles.taskItem}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.taskText, item.status === 'Done' && styles.done]}>
          {item.text}
        </Text>
        <Text style={styles.timestamp}>
          {item.createdAt?.toDate
            ? item.createdAt.toDate().toLocaleString()
            : ''}
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => toggleStatus(item.id, item.status)}
        style={{ marginRight: 10 }}
      >
        <Ionicons
          name={
            item.status === 'Done' ? 'checkmark-done' : 'time-outline'
          }
          size={22}
          color={item.status === 'Done' ? '#00b894' : '#fdcb6e'}
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => confirmDelete(item.id)}>
        <Ionicons name="trash-outline" size={22} color="#ff6b6b" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>📝 My To-Do List</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a task..."
          placeholderTextColor="#aaa"
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Ionicons name="add-circle" size={32} color="#6c5ce7" />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>⏳ Pending Tasks</Text>
      <FlatList
        data={pendingTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No pending tasks</Text>}
      />

      <Text style={styles.sectionTitle}>✅ Done Tasks</Text>
      <FlatList
        data={doneTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No completed tasks</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#dfe6e9',
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    color: '#2d3436',
  },
  addButton: {
    marginLeft: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d3436',
    marginTop: 30,
    marginBottom: 10,
  },
  list: {
    paddingBottom: 100,
  },
  taskItem: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },
  taskText: {
    fontSize: 16,
    color: '#2d3436',
    flexShrink: 1,
  },
  done: {
    textDecorationLine: 'line-through',
    color: '#636e72',
  },
  timestamp: {
    fontSize: 12,
    color: '#b2bec3',
    marginTop: 4,
  },
  empty: {
    color: '#888',
    fontStyle: 'italic',
    paddingBottom: 10,
  },
});