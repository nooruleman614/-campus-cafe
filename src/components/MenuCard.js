import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={styles.card}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>Rs. {price}</Text>
        <Text style={styles.details}>{details ? details : 'No details yet'}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1,borderColor: 'white',padding: 15,marginBottom: 10,borderRadius: 10,backgroundColor: 'ehite',
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  price: { fontSize: 16, color: 'green', marginTop: 5 },
  details: { fontSize: 14, color: 'black', marginTop: 5 },
});