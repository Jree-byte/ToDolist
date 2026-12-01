import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { Text } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'


import AddTodo from './components/AddTodo'
import Todolist from './components/Todolist'
import useTodos from './hooks/useTodos'
import styles from './styles'
 
export default function App() {
  // All state and functions come from the custom hook
  const { tasks, addTodo, toggleTodo, removeTodo } = useTodos()
 
 
  return (
    
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Todo list</Text>
        <AddTodo addTodo={addTodo} />
        <Todolist tasks={tasks} toggleTodo={toggleTodo} removeTodo={removeTodo} />
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  )
}