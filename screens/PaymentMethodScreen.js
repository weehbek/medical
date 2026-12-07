import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import Header from '../components/Header';
import InputField from '../components/InputField';

const otherMethods = [
  { name: 'Apple Pay', icon: 'logo-apple' },
  { name: 'Paypal', icon: 'logo-paypal' },
  { name: 'Google Pay', icon: 'logo-google' },
];

export default function PaymentMethodScreen({ goBack, booking, setBooking, user }) {
  const [method, setMethod] = useState(booking.method);
  const [holder, setHolder] = useState(user.name);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  function handleSave() {
    if (method === 'Card' && cardNumber.length < 12) {
      Alert.alert('Error', 'Please enter a valid card number');
      return;
    }
    setBooking({ ...booking, method: method });
    goBack();
  }

  return (
    <View style={commonStyles.screen}>
      <Header title="Payment Method" onBack={goBack} />

      <ScrollView contentContainerStyle={commonStyles.content}>
        <View style={styles.card}>
          <View style={styles.cardCircle} />
          <Ionicons name="card" size={30} color={COLORS.white} style={styles.cardIcon} />
          <Text style={styles.cardNumber}>{cardNumber === '' ? '0000 0000 0000 0000' : cardNumber}</Text>
          <View style={styles.cardBottom}>
            <View>
              <Text style={styles.cardLabel}>Card Holder Name</Text>
              <Text style={styles.cardValue}>{holder}</Text>
            </View>
            <View>
              <Text style={styles.cardLabel}>Expiry Date</Text>
              <Text style={styles.cardValue}>{expiry === '' ? 'MM/YY' : expiry}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Credit & Debit Card</Text>
        <TouchableOpacity style={styles.option} onPress={() => setMethod('Card')}>
          <Ionicons name="card-outline" size={22} color={COLORS.blue} />
          <Text style={styles.optionText}>Add New Card</Text>
          <Ionicons
            name={method === 'Card' ? 'radio-button-on' : 'radio-button-off'}
            size={22}
            color={COLORS.blue}
          />
        </TouchableOpacity>

        {method === 'Card' && (
          <View>
            <InputField label="Card Holder Name" placeholder="John Doe" value={holder} onChangeText={setHolder} />
            <InputField label="Card Number" placeholder="0000 0000 0000 0000" value={cardNumber} onChangeText={setCardNumber} />
            <View style={styles.row}>
              <View style={styles.half}>
                <InputField label="Expiry Date" placeholder="04/28" value={expiry} onChangeText={setExpiry} />
              </View>
              <View style={styles.half}>
                <InputField label="CVV" placeholder="000" value={cvv} onChangeText={setCvv} password />
              </View>
            </View>
          </View>
        )}

        <Text style={styles.sectionTitle}>More Payment Option</Text>
        {otherMethods.map((item) => (
          <TouchableOpacity key={item.name} style={styles.option} onPress={() => setMethod(item.name)}>
            <Ionicons name={item.icon} size={22} color={COLORS.blue} />
            <Text style={styles.optionText}>{item.name}</Text>
            <Ionicons
              name={method === item.name ? 'radio-button-on' : 'radio-button-off'}
              size={22}
              color={COLORS.blue}
            />
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={[commonStyles.button, styles.button]} onPress={handleSave}>
          <Text style={commonStyles.buttonText}>Save</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.blue,
    borderRadius: 20,
    padding: 20,
    height: 180,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  cardCircle: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: COLORS.placeholder,
    opacity: 0.5,
    right: -60,
    top: -90,
  },
  cardIcon: {
    alignSelf: 'flex-end',
  },
  cardNumber: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: 1,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardLabel: {
    color: COLORS.lightBlue,
    fontSize: 11,
  },
  cardValue: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  sectionTitle: {
    color: COLORS.blue,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 22,
    marginBottom: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBlue,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 10,
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.blue,
    marginLeft: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  half: {
    width: '48%',
  },
  button: {
    marginTop: 26,
  },
});
