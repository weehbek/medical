import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { doctors } from '../data';
import Header from '../components/Header';
import DoctorCard from '../components/DoctorCard';

const sortOptions = [
  { key: 'az', label: 'A → Z', title: 'Doctors' },
  { key: 'rating', icon: 'star', title: 'Rating' },
  { key: 'female', icon: 'female', title: 'Female' },
  { key: 'male', icon: 'male', title: 'Male' },
];

export default function DoctorsScreen({ goTo, goBack, openDoctor, setSelectedDoctor, favoriteIds, toggleFavorite }) {
  const [sortBy, setSortBy] = useState('az');

  let doctorList = [...doctors];
  if (sortBy === 'az') {
    doctorList.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'rating') {
    doctorList.sort((a, b) => b.rating - a.rating);
  } else {
    doctorList = doctorList.filter((doctor) => doctor.gender === sortBy);
  }

  const title = sortOptions.find((option) => option.key === sortBy).title;

  function openSchedule(doctor) {
    setSelectedDoctor(doctor);
    goTo('schedule');
  }

  return (
    <View style={commonStyles.screen}>
      <Header title={title} onBack={goBack} />

      <View style={styles.sortRow}>
        <Text style={styles.sortLabel}>Sort By</Text>
        {sortOptions.map((option) => {
          const isActive = option.key === sortBy;
          return (
            <TouchableOpacity
              key={option.key}
              style={[styles.sortButton, isActive && commonStyles.tabActive]}
              onPress={() => setSortBy(option.key)}
            >
              {option.label ? (
                <Text style={[styles.sortText, isActive && commonStyles.tabTextActive]}>{option.label}</Text>
              ) : (
                <Ionicons name={option.icon} size={14} color={isActive ? COLORS.white : COLORS.blue} />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {doctorList.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            onPress={() => openDoctor(doctor)}
            isFavorite={favoriteIds.includes(doctor.id)}
            onHeart={() => toggleFavorite(doctor.id)}
          >
            <View style={styles.actions}>
              <TouchableOpacity style={styles.infoButton} onPress={() => openDoctor(doctor)}>
                <Text style={styles.infoText}>Info</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.smallCircle} onPress={() => openSchedule(doctor)}>
                <Ionicons name="calendar-outline" size={15} color={COLORS.blue} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.smallCircle} onPress={() => goTo('chat')}>
                <Ionicons name="chatbubble-outline" size={15} color={COLORS.blue} />
              </TouchableOpacity>
            </View>
          </DoctorCard>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  sortLabel: {
    color: COLORS.black,
    fontSize: 13,
    marginRight: 8,
  },
  sortButton: {
    minWidth: 30,
    height: 26,
    paddingHorizontal: 8,
    borderRadius: 13,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  sortText: {
    color: COLORS.blue,
    fontSize: 12,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginLeft: 86,
  },
  infoButton: {
    backgroundColor: COLORS.blue,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 4,
    marginRight: 'auto',
  },
  infoText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
  smallCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
});
