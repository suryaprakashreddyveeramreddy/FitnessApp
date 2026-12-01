import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';

export default function ActivityHistory() {
  const [data, setData] = useState([]);
  const focused = useIsFocused();

  useEffect(() => {
    if (focused) {
      AsyncStorage.getItem('activities')
        .then(value => {
          console.log('Stored activites:' , value);
          const records = JSON.parse(value || '[]');
          setData(records.filter(item =>
            typeof item.name === 'string' &&
            typeof item.date === 'string' &&
            typeof item.duration === 'number'
            
          ));
        })
        .catch(() => Alert.alert('Failed to load activities'));
    }
  }, [focused]);

  const total = data.reduce((sum, item) => sum + item.duration, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Activity History</Text>
      <Text>Your recorded activities</Text>

      <View style={styles.summary}>
        <Text>Total Exercise Duration</Text>
        <Text style={styles.title}>{Number(total.toFixed(2))} minutes</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text>No fitness activities recorded yet</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View>
              <Text>{item.name}</Text>
              <Text>{item.date}</Text>
            </View>
            <Text>{item.duration} mins</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold' },
  summary: { padding: 20, backgroundColor: '#EAF2F8', marginVertical: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between',
    padding: 15, borderBottomWidth: 1 }
});
