import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AddActivity() {
  const [name, setName] = useState('');
  const [duration, setDuration] = useState('');
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const options = ['Walking', 'Running', 'Cycling', 'Yoga', 'Workout'];
  const [date, setDate] = useState(new Date().toLocaleDateString('sv-SE'));

  const valid = name && Number(duration) > 0 &&
    Number.isFinite(Number(duration));

  const save = async () => {
    setSaving(true);
    try {
      const data = JSON.parse(await AsyncStorage.getItem('activities') || '[]');

      data.unshift({
        id: String(data.length + 1),
        name,
        duration: Number(duration),
        date
      });

      await AsyncStorage.setItem('activities', JSON.stringify(data));

      Alert.alert('Success', 'Activity saved successfully');
      setName('');
      setDuration('');
      setDate(new Date().toLocaleDateString('sv-SE'));
      
      setOpen(false);
    } catch {
      Alert.alert('Failed to save activity');
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Activity</Text>
      <Text>Record your fitness activity</Text>

      <Text>Activity Name *</Text>
      <Text style={styles.input} onPress={() => setOpen(!open)}>
        {name || 'Select Activity'} ▼
      </Text>

      {open && options.map(item => (
        <Text key={item} style={{ padding: 8 }}
          onPress={() => { setName(item); setOpen(false); }}>
          {item}
        </Text>
      ))}

      <Text>Duration (in minutes) *</Text>
      <TextInput style={styles.input} value={duration}
        onChangeText={setDuration} keyboardType="numeric"
        placeholder="e.g. 30" />

      <Text>Date (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" />

      <Button title="Save Activity" onPress={save}
        disabled={!valid || saving} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold' },
  input: { borderWidth: 1, padding: 10, marginVertical: 10 }
});
