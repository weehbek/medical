import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { doctors, services, shortText } from '../data';
import Header from '../components/Header';
import DoctorCard from '../components/DoctorCard';

export default function FavoriteScreen({ goTo, goBack, openDoctor, setSelectedDoctor, favoriteIds, toggleFavorite }) {
  const [tab, setTab] = useState('doctors');
  const [openService, setOpenService] = useState(services[0]);

  const favoriteDoctors = doctors.filter((doctor) => favoriteIds.includes(doctor.id));

  function makeAppointment(doctor) {
    setSelectedDoctor(doctor);
    goTo('schedule');
  }

  function toggleService(service) {
    if (openService === service) {
      setOpenService(null);
    } else {
      setOpenService(service);
    }
  }

  return (
    <View style={commonStyles.screen}>
      <Header title="Favorite" onBack={goBack} />

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.bigTab, tab === 'doctors' && commonStyles.tabActive]}
          onPress={() => setTab('doctors')}
        >
          <Text style={[styles.bigTabText, tab === 'doctors' && commonStyles.tabTextActive]}>Doctors</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.bigTab, tab === 'services' && commonStyles.tabActive]}
          onPress={() => setTab('services')}
        >
          <Text style={[styles.bigTabText, tab === 'services' && commonStyles.tabTextActive]}>Services</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {tab === 'doctors' && favoriteDoctors.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            onPress={() => openDoctor(doctor)}
            isFavorite={true}
            onHeart={() => toggleFavorite(doctor.id)}
          >
            <TouchableOpacity style={styles.appointmentButton} onPress={() => makeAppointment(doctor)}>
              <Text style={styles.appointmentText}>Make Appointment</Text>
            </TouchableOpacity>
          </DoctorCard>
        ))}

        {tab === 'doctors' && favoriteDoctors.length === 0 && (
          <Text style={styles.empty}>
            No favorite doctors yet. Tap the heart on a doctor card to save them here.
          </Text>
        )}

        {tab === 'services' && services.map((service) => (
          <View key={service}>
            <TouchableOpacity style={styles.service} onPress={() => toggleService(service)}>
              <Ionicons name="heart" size={16} color={COLORS.white} />
              <Text style={styles.serviceText}>{service}</Text>
              <Ionicons
                name={openService === service ? 'chevron-up-circle' : 'chevron-down-circle'}
                size={22}
                color={COLORS.white}
              />
            </TouchableOpacity>

            {openService === service && (
              <View style={styles.serviceInfo}>
                <Text style={commonStyles.smallText}>{shortText}</Text>
                <TouchableOpacity style={styles.lookingButton} onPress={() => goTo('doctors')}>
                  <Text style={styles.lookingText}>Looking doctors</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 14,
  },
  bigTab: {
    width: '48%',
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
  },
  bigTabText: {
    color: COLORS.blue,
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  appointmentButton: {
    backgroundColor: COLORS.blue,
    borderRadius: 14,
    paddingVertical: 5,
    alignItems: 'center',
    marginTop: 10,
    marginLeft: 86,
  },
  appointmentText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
  empty: {
    textAlign: 'center',
    color: COLORS.gray,
    marginTop: 30,
    lineHeight: 20,
  },
  service: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blue,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
  },
  serviceText: {
    flex: 1,
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 8,
  },
  serviceInfo: {
    backgroundColor: COLORS.inputBlue,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  lookingButton: {
    backgroundColor: COLORS.lightBlue,
    borderRadius: 16,
    paddingVertical: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  lookingText: {
    color: COLORS.blue,
    fontWeight: '600',
  },
});
