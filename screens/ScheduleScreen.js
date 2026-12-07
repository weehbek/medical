import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { COLORS, commonStyles } from '../theme';
import Header from '../components/Header';

const days = [
  { number: 22, name: 'MON' },
  { number: 23, name: 'TUE' },
  { number: 24, name: 'WED' },
  { number: 25, name: 'THU' },
  { number: 26, name: 'FRI' },
  { number: 27, name: 'SAT' },
];
const times = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
];
const busyTimes = ['9:30 AM', '12:00 PM', '2:30 PM'];

export default function ScheduleScreen({ goTo, goBack, selectedDoctor, booking, setBooking, user }) {
  const [day, setDay] = useState(booking.day);
  const [time, setTime] = useState(booking.time);
  const [bookingFor, setBookingFor] = useState('yourself');
  const [fullName, setFullName] = useState(user.name);
  const [age, setAge] = useState('30');
  const [gender, setGender] = useState('Male');
  const [problem, setProblem] = useState('');

  function handleBook() {
    if (fullName === '' || age === '') {
      Alert.alert('Error', 'Please enter full name and age');
      return;
    }
    setBooking({ ...booking, day: day, time: time, bookingFor: bookingFor });
    goTo('payment');
  }

  return (
    <View style={commonStyles.screen}>
      <Header title="Schedule" onBack={goBack} />

      <ScrollView contentContainerStyle={commonStyles.content}>
        <View style={styles.doctorPill}>
          <Text style={styles.doctorText}>{selectedDoctor.name}</Text>
        </View>

        <Text style={styles.month}>June 2026</Text>
        <View style={styles.daysRow}>
          {days.map((item) => {
            const isSelected = item.number === day;
            return (
              <TouchableOpacity
                key={item.number}
                style={[styles.day, isSelected && styles.selected]}
                onPress={() => setDay(item.number)}
              >
                <Text style={[styles.dayNumber, isSelected && styles.whiteText]}>{item.number}</Text>
                <Text style={[styles.dayName, isSelected && styles.whiteText]}>{item.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Available Time</Text>
        <View style={styles.timeGrid}>
          {times.map((item) => {
            const isBusy = busyTimes.includes(item);
            const isSelected = item === time;
            return (
              <TouchableOpacity
                key={item}
                style={[styles.time, isSelected && styles.selected, isBusy && styles.busy]}
                onPress={() => setTime(item)}
                disabled={isBusy}
              >
                <Text style={[styles.timeText, isSelected && styles.whiteText]}>{item}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Patient Details</Text>
        <View style={styles.row}>
          <TouchableOpacity
            style={[commonStyles.tab, bookingFor === 'yourself' && commonStyles.tabActive]}
            onPress={() => setBookingFor('yourself')}
          >
            <Text style={[commonStyles.tabText, bookingFor === 'yourself' && commonStyles.tabTextActive]}>Yourself</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[commonStyles.tab, bookingFor === 'another' && commonStyles.tabActive]}
            onPress={() => setBookingFor('another')}
          >
            <Text style={[commonStyles.tabText, bookingFor === 'another' && commonStyles.tabTextActive]}>Another Person</Text>
          </TouchableOpacity>
        </View>

        <Text style={commonStyles.label}>Full Name</Text>
        <TextInput style={commonStyles.input} value={fullName} onChangeText={setFullName} />

        <Text style={commonStyles.label}>Age</Text>
        <TextInput style={commonStyles.input} value={age} onChangeText={setAge} keyboardType="numeric" />

        <Text style={commonStyles.label}>Gender</Text>
        <View style={styles.row}>
          {['Male', 'Female', 'Other'].map((item) => (
            <TouchableOpacity
              key={item}
              style={[commonStyles.tab, gender === item && commonStyles.tabActive]}
              onPress={() => setGender(item)}
            >
              <Text style={[commonStyles.tabText, gender === item && commonStyles.tabTextActive]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={commonStyles.label}>Describe your problem</Text>
        <TextInput
          style={[commonStyles.input, styles.problem]}
          placeholder="Enter Your Problem Here..."
          placeholderTextColor={COLORS.placeholder}
          value={problem}
          onChangeText={setProblem}
          multiline
        />

        <TouchableOpacity style={commonStyles.button} onPress={handleBook}>
          <Text style={commonStyles.buttonText}>Book Appointment</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  doctorPill: {
    alignSelf: 'center',
    backgroundColor: COLORS.blue,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  doctorText: {
    color: COLORS.white,
    fontWeight: '600',
  },
  month: {
    color: COLORS.blue,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 10,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  day: {
    width: 48,
    paddingVertical: 8,
    borderRadius: 24,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
  },
  selected: {
    backgroundColor: COLORS.blue,
  },
  dayNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.blue,
  },
  dayName: {
    fontSize: 10,
    color: COLORS.blue,
  },
  whiteText: {
    color: COLORS.white,
  },
  sectionTitle: {
    color: COLORS.blue,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 10,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  time: {
    width: '23%',
    paddingVertical: 7,
    borderRadius: 14,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    marginBottom: 8,
  },
  busy: {
    opacity: 0.35,
  },
  timeText: {
    fontSize: 12,
    color: COLORS.blue,
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
  },
  problem: {
    height: 100,
    textAlignVertical: 'top',
  },
});
