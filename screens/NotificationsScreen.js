import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { notifications, shortText } from '../data';
import Header from '../components/Header';

const days = ['Today', 'Yesterday', '15 April'];

export default function NotificationsScreen({ goBack, goTo }) {
  const [readIds, setReadIds] = useState([]);

  function markAll() {
    setReadIds(notifications.map((item) => item.id));
  }

  function openNotification(id) {
    if (!readIds.includes(id)) {
      setReadIds([...readIds, id]);
    }
    goTo('appointments');
  }

  const newCount = notifications.length - readIds.length;

  return (
    <View style={commonStyles.screen}>
      <Header
        title="Notification"
        onBack={goBack}
        right={
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{newCount} New</Text>
          </View>
        }
      />

      <ScrollView>
        {days.map((day) => (
          <View key={day}>
            <View style={styles.dayRow}>
              <View style={styles.dayChip}>
                <Text style={styles.dayText}>{day}</Text>
              </View>
              {day === 'Today' && (
                <TouchableOpacity onPress={markAll}>
                  <Text style={styles.markAll}>Mark all</Text>
                </TouchableOpacity>
              )}
            </View>

            {notifications
              .filter((item) => item.day === day)
              .map((item) => {
                const isNew = !readIds.includes(item.id);
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[styles.item, isNew && styles.itemNew]}
                    onPress={() => openNotification(item.id)}
                  >
                    <View style={styles.icon}>
                      <Ionicons name={item.icon} size={22} color={COLORS.white} />
                    </View>
                    <View style={styles.texts}>
                      <Text style={styles.title}>{item.title}</Text>
                      <Text style={styles.text} numberOfLines={2}>{shortText}</Text>
                    </View>
                    <Text style={styles.time}>{item.time}</Text>
                  </TouchableOpacity>
                );
              })}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: COLORS.blue,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '600',
  },
  dayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginVertical: 10,
  },
  dayChip: {
    backgroundColor: COLORS.lightBlue,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 3,
  },
  dayText: {
    color: COLORS.blue,
    fontSize: 13,
  },
  markAll: {
    color: COLORS.blue,
    fontWeight: '600',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  itemNew: {
    backgroundColor: COLORS.inputBlue,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  texts: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.black,
  },
  text: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 2,
  },
  time: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 8,
  },
});
