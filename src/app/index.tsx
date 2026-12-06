import { useState } from 'react';
import { Text,  View, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import MenuCard from '../components/MenuCard';
const MENU = [
  { id: '1', name: 'Chai', price: 120, details: 'Hot doodh patti chai' },
  { id: '2', name: 'Coffee', price: 200 },
  { id: '3', name: 'Samosa', price: 80, details: 'Crispy aloo samosa' },
  { id: '4', name: 'Sandwich', price: 250 },
  { id: '5', name: 'Brownie', price: 180, details: 'Chocolate brownie' },
];
export default function Index() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);
 function addItem(price) {
    setCount(count + 1);
    setTotal(total + price);
  }
 function clearOrder() {
    setCount(0);
    setTotal(0);
  }
 return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Cafe</Text>
      <Text style={styles.count}>{MENU.length} items in the menu</Text>
    {MENU.length === 0 ? (
        <Text>No items found.</Text>
      ) : (
        <FlatList
          data={MENU}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MenuCard
              name={item.name}
              price={item.price}
              details={item.details}
              onPress={() => addItem(item.price)}
            />
          )}
        />
      )}
      <Text style={styles.order}>Items: {count}</Text>
      <Text style={styles.order}>Total: Rs. {total}</Text>
     <TouchableOpacity style={styles.button} onPress={clearOrder}>
        <Text style={styles.buttonText}>Clear Order</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 70, backgroundColor: '#f5f5f5' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  count: { fontSize: 16, textAlign: 'center', marginBottom: 15 },
  order: { fontSize: 18, fontWeight: 'bold' },
  button: { backgroundColor: 'red', padding: 12, borderRadius: 10, marginTop: 10, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});