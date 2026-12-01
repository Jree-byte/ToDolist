import { useState,  } from 'react'
import { TextInput, View, Button } from 'react-native'
import styles from '../styles'


interface AddTodoProps {
  addTodo: (text: string) => void
}

export default function AddTodo({ addTodo }: AddTodoProps) {

  const [input, setInput] = useState<string>('')

  
  const submit = () => {
    if (!input.trim()) return // ignore empty or whitespace-only input
    addTodo(input.trim())     // pass the new task text up to App
    setInput('')              // clear the input field
  }

  return (
    <View style={styles.addRow}>
      <TextInput
        style={styles.input}
        value={input}
        placeholder="Add new task"
        onChangeText={setInput}
        onSubmitEditing={submit}
      />
      <Button title="Add" onPress={submit} />
    </View>
  )
}