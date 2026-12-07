import { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { doctors, userImage } from '../data';
import DoctorCard from '../components/DoctorCard';

const weekDays = [
  { number: 9, name: 'MON' },
  { number: 10, name: 'TUE' },
  { number: 11, name: 'WED' },
  { number: 12, name: 'THU' },
  { number: 13, name: 'FRI' },
  { number: 14, name: 'SAT' },
];

const dayNames = {
  9: 'Monday',
  10: 'Tuesday',
  11: 'Wednesday',
  12: 'Thursday',
  13: 'Friday',
  14: 'Saturday',
};

export default function HomeScreen({ goTo, openDoctor, user, favoriteIds, toggleFavorite }) {
  const [selectedDay, setSelectedDay] = useState(11);
  const [search, setSearch] = useState('');

  const foundDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={commonStyles.screen}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => goTo('profile')}>
          <Image source={userImage} style={styles.avatar} />
        </TouchableOpacity>
        <View style={styles.hello}>
          <Text style={styles.helloSmall}>Hi, Welcome Back</Text>
          <Text style={styles.helloName}>{user.name}</Text>
        </View>
        <TouchableOpacity style={styles.iconCircle} onPress={() => goTo('notifications')}>
          <Ionicons name="notifications-outline" size={18} color={COLORS.black} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconCircle} onPress={() => goTo('settings')}>
          <Ionicons name="settings-outline" size={18} color={COLORS.black} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchRow}>
        <TouchableOpacity style={styles.shortcut} onPress={() => goTo('doctors')}>
          <Ionicons name="medkit-outline" size={22} color={COLORS.blue} />
          <Text style={styles.shortcutText}>Doctors</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.shortcut} onPress={() => goTo('favorite')}>
          <Ionicons name="heart-outline" size={22} color={COLORS.blue} />
          <Text style={styles.shortcutText}>Favorite</Text>
        </TouchableOpacity>
        <View style={styles.search}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search doctor"
            placeholderTextColor={COLORS.placeholder}
            value={search}
            onChangeText={setSearch}
          />
          <Ionicons name="search" size={18} color={COLORS.blue} />
        </View>
      </View>

      <View style={styles.calendarArea}>
        <View style={styles.daysRow}>
          {weekDays.map((day) => {
            const isSelected = day.number === selectedDay;
            return (
              <TouchableOpacity
                key={day.number}
                style={[styles.day, isSelected && styles.dayActive]}
                onPress={() => setSelectedDay(day.number)}
              >
                <Text style={[styles.dayNumber, isSelected && styles.white]}>{day.number}</Text>
                <Text style={[styles.dayName, isSelected && styles.white]}>{day.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.scheduleBox}>
          <Text style={styles.scheduleTitle}>
            {selectedDay} {dayNames[selectedDay]} {selectedDay === 11 ? '- Today' : ''}
          </Text>
          <Text style={styles.hour}>9 AM</Text>
          <TouchableOpacity style={styles.appointment} onPress={() => goTo('appointments')}>
            <Text style={styles.hour}>10 AM</Text>
            <View style={styles.appointmentCard}>
              <Text style={styles.appointmentName}>Dr. Olivia Turner, M.D.</Text>
              <Text style={styles.appointmentText}>Treatment and prevention of skin and photodermatitis.</Text>
            </View>
          </TouchableOpacity>
          <Text style={styles.hour}>11 AM</Text>
        </View>
      </View>

      <View style={styles.list}>
        {foundDoctors.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            onPress={() => openDoctor(doctor)}
            isFavorite={favoriteIds.includes(doctor.id)}
            onHeart={() => toggleFavorite(doctor.id)}
          />
        ))}
        {foundDoctors.length === 0 && (
          <Text style={styles.empty}>No doctor found. Try another name.</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
  },
  hello: {
    flex: 1,
    marginLeft: 10,
  },
  helloSmall: {
    color: COLORS.blue,
    fontSize: 13,
  },
  helloName: {
    color: COLORS.black,
    fontSize: 17,
    fontWeight: '600',
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.inputBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 14,
  },
  shortcut: {
    alignItems: 'center',
    marginRight: 14,
  },
  shortcutText: {
    color: COLORS.blue,
    fontSize: 11,
    marginTop: 2,
  },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightBlue,
    borderRadius: 20,
    paddingHorizontal: 14,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 8,
    fontSize: 14,
    color: COLORS.black,
  },
  calendarArea: {
    backgroundColor: COLORS.lightBlue,
    padding: 16,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  day: {
    width: 46,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    alignItems: 'center',
  },
  dayActive: {
    backgroundColor: COLORS.blue,
  },
  dayNumber: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.black,
  },
  dayName: {
    fontSize: 10,
    color: COLORS.black,
  },
  white: {
    color: COLORS.white,
  },
  scheduleBox: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 14,
    marginTop: 12,
  },
  scheduleTitle: {
    color: COLORS.blue,
    textAlign: 'center',
    fontSize: 13,
    marginBottom: 6,
  },
  hour: {
    color: COLORS.placeholder,
    fontSize: 12,
    width: 44,
    paddingVertical: 4,
  },
  appointment: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appointmentCard: {
    flex: 1,
    backgroundColor: COLORS.lightBlue,
    borderRadius: 12,
    padding: 8,
  },
  appointmentName: {
    color: COLORS.blue,
    fontWeight: '600',
    fontSize: 13,
  },
  appointmentText: {
    color: COLORS.black,
    fontSize: 11,
    marginTop: 2,
  },
  list: {
    padding: 20,
  },
  empty: {
    textAlign: 'center',
    color: COLORS.gray,
    marginTop: 10,
  },
});
