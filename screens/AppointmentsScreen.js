import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { doctors } from '../data';
import Header from '../components/Header';
import DoctorCard from '../components/DoctorCard';

const tabs = [
  { key: 'complete', title: 'Complete' },
  { key: 'upcoming', title: 'Upcoming' },
  { key: 'cancelled', title: 'Cancelled' },
];

export default function AppointmentsScreen({ goTo, goBack, openDoctor, setSelectedDoctor, favoriteIds, toggleFavorite, booking }) {
  const [tab, setTab] = useState('upcoming');

  function openScreen(doctor, screenName) {
    setSelectedDoctor(doctor);
    goTo(screenName);
  }

  return (
    <View style={commonStyles.screen}>
      <Header title="All Appointment" onBack={goBack} />

      <View style={styles.tabs}>
        {tabs.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={[commonStyles.tab, tab === item.key && commonStyles.tabActive]}
            onPress={() => setTab(item.key)}
          >
            <Text style={[commonStyles.tabText, tab === item.key && commonStyles.tabTextActive]}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {doctors.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            onPress={() => openDoctor(doctor)}
            isFavorite={favoriteIds.includes(doctor.id)}
            onHeart={() => toggleFavorite(doctor.id)}
          >
            {tab === 'complete' && (
              <View style={styles.buttons}>
                <TouchableOpacity style={styles.whiteButton} onPress={() => openScreen(doctor, 'schedule')}>
                  <Text style={styles.whiteButtonText}>Re-Book</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.blueButton} onPress={() => openScreen(doctor, 'review')}>
                  <Text style={styles.blueButtonText}>Add Review</Text>
                </TouchableOpacity>
              </View>
            )}

            {tab === 'upcoming' && (
              <View>
                <View style={styles.dateRow}>
                  <View style={styles.dateChip}>
                    <Ionicons name="calendar-outline" size={13} color={COLORS.blue} />
                    <Text style={styles.dateText}>{booking.day} June</Text>
                  </View>
                  <View style={styles.dateChip}>
                    <Ionicons name="time-outline" size={13} color={COLORS.blue} />
                    <Text style={styles.dateText}>{booking.time}</Text>
                  </View>
                </View>
                <View style={styles.buttons}>
                  <TouchableOpacity style={styles.blueButton} onPress={() => openScreen(doctor, 'payment')}>
                    <Text style={styles.blueButtonText}>Details</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.circle} onPress={() => openScreen(doctor, 'cancel')}>
                    <Ionicons name="close" size={16} color={COLORS.blue} />
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {tab === 'cancelled' && (
              <TouchableOpacity style={[styles.blueButton, styles.wide]} onPress={() => openScreen(doctor, 'review')}>
                <Text style={styles.blueButtonText}>Add Review</Text>
              </TouchableOpacity>
            )}
          </DoctorCard>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 14,
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  whiteButton: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingVertical: 6,
    alignItems: 'center',
    marginRight: 8,
  },
  whiteButtonText: {
    color: COLORS.blue,
    fontWeight: '600',
  },
  blueButton: {
    flex: 1,
    backgroundColor: COLORS.blue,
    borderRadius: 14,
    paddingVertical: 6,
    alignItems: 'center',
  },
  blueButtonText: {
    color: COLORS.white,
    fontWeight: '600',
  },
  wide: {
    flex: 0,
    marginTop: 10,
  },
  dateRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  dateChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
  },
  dateText: {
    color: COLORS.blue,
    fontSize: 12,
    marginLeft: 4,
  },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});
