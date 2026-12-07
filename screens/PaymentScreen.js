import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import Header from '../components/Header';

const PRICE = 100;

export default function PaymentScreen({ goTo, goBack, selectedDoctor, booking, favoriteIds, toggleFavorite }) {
  const isFavorite = favoriteIds.includes(selectedDoctor.id);

  return (
    <View style={commonStyles.screen}>
      <View style={styles.blueTop}>
        <Header title="Payment" onBack={goBack} blue />
        <Text style={styles.price}>$ {PRICE}.00</Text>
      </View>

      <ScrollView contentContainerStyle={commonStyles.content}>
        <View style={styles.doctor}>
          <Image source={selectedDoctor.image} style={styles.photo} />
          <View style={styles.doctorInfo}>
            <Text style={styles.name}>{selectedDoctor.name}</Text>
            <Text style={styles.specialty}>{selectedDoctor.specialty}</Text>
            <View style={styles.rating}>
              <Ionicons name="star" size={12} color={COLORS.blue} />
              <Text style={styles.ratingText}>{selectedDoctor.rating}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => toggleFavorite(selectedDoctor.id)}>
            <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={22} color={COLORS.blue} />
          </TouchableOpacity>
        </View>

        <View style={styles.block}>
          <View style={styles.line}>
            <Text style={styles.lineLabel}>Date / Hour</Text>
            <Text style={styles.lineValue}>June {booking.day}, 2026 / {booking.time}</Text>
          </View>
          <View style={styles.line}>
            <Text style={styles.lineLabel}>Duration</Text>
            <Text style={styles.lineValue}>30 Minutes</Text>
          </View>
          <View style={styles.line}>
            <Text style={styles.lineLabel}>Booking for</Text>
            <Text style={styles.lineValue}>
              {booking.bookingFor === 'another' ? 'Another Person' : 'Yourself'}
            </Text>
          </View>
        </View>

        <View style={styles.block}>
          <View style={styles.line}>
            <Text style={styles.lineLabel}>Amount</Text>
            <Text style={styles.lineValue}>${PRICE}.00</Text>
          </View>
          <View style={styles.line}>
            <Text style={styles.lineLabel}>Duration</Text>
            <Text style={styles.lineValue}>30 Minutes</Text>
          </View>
          <View style={styles.line}>
            <Text style={[styles.lineLabel, styles.bold]}>Total</Text>
            <Text style={[styles.lineValue, styles.bold]}>${PRICE}</Text>
          </View>
        </View>

        <View style={[styles.line, styles.methodRow]}>
          <Text style={styles.lineLabel}>Payment Method</Text>
          <Text style={styles.lineValue}>{booking.method}</Text>
          <TouchableOpacity onPress={() => goTo('paymentMethod')}>
            <Text style={styles.change}>Change</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={commonStyles.button} onPress={() => goTo('success')}>
          <Text style={commonStyles.buttonText}>Pay Now</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  blueTop: {
    backgroundColor: COLORS.blue,
    paddingBottom: 30,
  },
  price: {
    color: COLORS.white,
    fontSize: 40,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 10,
  },
  doctor: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightBlue,
  },
  photo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 14,
  },
  doctorInfo: {
    flex: 1,
  },
  name: {
    color: COLORS.blue,
    fontSize: 16,
    fontWeight: '700',
  },
  specialty: {
    color: COLORS.black,
    fontSize: 12,
    marginTop: 2,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COLORS.inputBlue,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 6,
  },
  ratingText: {
    color: COLORS.blue,
    fontSize: 12,
    marginLeft: 4,
  },
  block: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightBlue,
  },
  line: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  lineLabel: {
    color: COLORS.black,
    fontSize: 14,
  },
  lineValue: {
    color: COLORS.black,
    fontSize: 14,
    fontWeight: '500',
  },
  bold: {
    fontWeight: '700',
    fontSize: 16,
  },
  methodRow: {
    marginTop: 10,
  },
  change: {
    color: COLORS.blue,
    fontWeight: '600',
    fontSize: 14,
  },
});
