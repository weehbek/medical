import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { longText } from '../data';
import Header from '../components/Header';

export default function DoctorInfoScreen({ goTo, goBack, selectedDoctor, favoriteIds, toggleFavorite }) {
  const doctor = selectedDoctor;
  const isFavorite = favoriteIds.includes(doctor.id);

  return (
    <View style={commonStyles.screen}>
      <Header
        title="Doctor Info"
        onBack={goBack}
        right={
          <TouchableOpacity onPress={() => toggleFavorite(doctor.id)}>
            <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={24} color={COLORS.blue} />
          </TouchableOpacity>
        }
      />

      <ScrollView>
        <View style={styles.card}>
          <View style={styles.row}>
            <Image source={doctor.image} style={styles.photo} />
            <View style={styles.rightColumn}>
              <View style={styles.experience}>
                <Ionicons name="ribbon-outline" size={18} color={COLORS.white} />
                <Text style={styles.experienceText}>{doctor.experience} years{'\n'}experience</Text>
              </View>
              <View style={styles.focus}>
                <Text style={styles.focusText}>
                  <Text style={styles.bold}>Focus: </Text>
                  The impact of hormonal imbalances on skin conditions.
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.nameBox}>
            <Text style={styles.name}>{doctor.name}</Text>
            <Text style={styles.specialty}>{doctor.specialty}</Text>
          </View>

          <View style={styles.chipsRow}>
            <View style={styles.chip}>
              <Ionicons name="star" size={12} color={COLORS.blue} />
              <Text style={styles.chipText}>{doctor.rating}</Text>
            </View>
            <View style={styles.chip}>
              <Ionicons name="chatbubble-ellipses-outline" size={12} color={COLORS.blue} />
              <Text style={styles.chipText}>{doctor.reviews}</Text>
            </View>
            <View style={[styles.chip, styles.timeChip]}>
              <Ionicons name="time-outline" size={12} color={COLORS.blue} />
              <Text style={styles.chipText}>{doctor.time}</Text>
            </View>
          </View>

          <View style={styles.buttonsRow}>
            <TouchableOpacity style={styles.scheduleButton} onPress={() => goTo('schedule')}>
              <Ionicons name="calendar-outline" size={16} color={COLORS.white} />
              <Text style={styles.scheduleText}>Schedule</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.circle} onPress={() => goTo('chat')}>
              <Ionicons name="chatbubble-outline" size={16} color={COLORS.blue} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={commonStyles.content}>
          <Text style={styles.sectionTitle}>Profile</Text>
          <Text style={commonStyles.smallText}>{longText}</Text>

          <Text style={styles.sectionTitle}>Career Path</Text>
          <Text style={commonStyles.smallText}>{longText}</Text>

          <Text style={styles.sectionTitle}>Highlights</Text>
          <Text style={commonStyles.smallText}>{longText}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.lightBlue,
    borderRadius: 20,
    marginHorizontal: 20,
    padding: 14,
  },
  row: {
    flexDirection: 'row',
  },
  photo: {
    width: 130,
    height: 130,
    borderRadius: 65,
  },
  rightColumn: {
    flex: 1,
    marginLeft: 12,
  },
  experience: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blue,
    borderRadius: 16,
    padding: 6,
  },
  experienceText: {
    color: COLORS.white,
    fontSize: 11,
    marginLeft: 6,
    flex: 1,
  },
  focus: {
    backgroundColor: COLORS.blue,
    borderRadius: 16,
    padding: 8,
    marginTop: 8,
  },
  focusText: {
    color: COLORS.white,
    fontSize: 11,
    lineHeight: 15,
  },
  bold: {
    fontWeight: '700',
  },
  nameBox: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingVertical: 8,
    alignItems: 'center',
    marginTop: 12,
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
  chipsRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
  },
  timeChip: {
    flex: 1,
    marginRight: 0,
  },
  chipText: {
    color: COLORS.blue,
    fontSize: 11,
    marginLeft: 4,
  },
  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  scheduleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.blue,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginRight: 'auto',
  },
  scheduleText: {
    color: COLORS.white,
    fontWeight: '600',
    marginLeft: 6,
  },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    color: COLORS.blue,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 18,
    marginBottom: 6,
  },
});
