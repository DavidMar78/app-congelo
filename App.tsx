import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import Item from './components/Item'

type itemData = {
  id: number,
  title: string
}

const DATA : itemData[] = [
  {
    id: 1,
    title: "Viandes"
  },
  {
    id: 2,
    title: "Poissons"
  },
  {
    id: 3,
    title: "Légumes"
  },
  {
    id: 4,
    title: "Divers"
  }
]

export default function App() {

  return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
            <FlatList
                data={DATA}
                renderItem={({item}) =>
                    <Item title={item.title} />}
                keyExtractor={item => item.id.toString()}
                numColumns={2}
            />
            <StatusBar style="auto" />
        </SafeAreaView>
      </SafeAreaProvider>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#05F2F2',
  },
});
