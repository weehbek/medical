import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function PaymentSuccessScreen({ startFrom, selectedDoctor, booking }) {
  return (
    <View style={styles.screen}>
      <View style={styles.checkCircle}>
        <Ionicons name="checkmark" size={80} color={COLORS.white} />
      </View>

      <Text style={styles.title}>Congratulation</Text>
      <Text style={styles.subtitle}>Payment is Successfully</Text>

      <View style={styles.box}>
        <Text style={styles.boxText}>You have successfully booked an appointment with</Text>
        <Text style={styles.doctor}>{selectedDoctor.name}</Text>
        <View style={styles.row}>
          <Ionicons name="calendar-outline" size={16} color={COLORS.white} />
          <Text style={styles.info}>June {booking.day}, 2026</Text>
          <Ionicons name="time-outline" size={16} color={COLORS.white} />
          <Text style={styles.info}>{booking.time}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => startFrom('home')}>
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  checkCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: '700',
    marginTop: 24,
  },
  subtitle: {
    color: COLORS.white,
    fontSize: 17,
    marginTop: 4,
  },
  box: {
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.white,
    borderRadius: 20,
    padding: 18,
    alignItems: 'center',
    marginTop: 40,
  },
  boxText: {
    color: COLORS.lightBlue,
    fontSize: 13,
    textAlign: 'center',
  },
  doctor: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  info: {
    color: COLORS.white,
    fontSize: 13,
    marginLeft: 4,
    marginRight: 14,
  },
  button: {
    backgroundColor: COLORS.white,
    borderRadius: 30,
    paddingVertical: 13,
    paddingHorizontal: 40,
    marginTop: 40,
  },
  buttonText: {
    color: COLORS.blue,
    fontSize: 17,
    fontWeight: '600',
  },
});
