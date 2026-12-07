import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Switch, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import Header from '../components/Header';

export default function SettingsScreen({ goTo, goBack, startFrom }) {
  const [settings, setSettings] = useState({
    'General Notification': true,
    'Sound': true,
    'Sound Call': true,
    'Vibrate': false,
    'Special Offers': false,
    'Payments': true,
    'Promo And Discount': false,
    'Cashback': true,
  });

  function toggleSetting(name) {
    setSettings({ ...settings, [name]: !settings[name] });
  }

  function deleteAccount() {
    Alert.alert('Delete Account', 'Are you sure you want to delete your account?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Yes, Delete', style: 'destructive', onPress: () => startFrom('welcome') },
    ]);
  }

  return (
    <View style={commonStyles.screen}>
      <Header title="Settings" onBack={goBack} />

      <ScrollView contentContainerStyle={commonStyles.content}>
        <TouchableOpacity style={styles.item} onPress={() => goTo('password')}>
          <Ionicons name="key-outline" size={22} color={COLORS.blue} />
          <Text style={styles.itemText}>Password Manager</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.blue} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.item} onPress={deleteAccount}>
          <Ionicons name="person-remove-outline" size={22} color={COLORS.blue} />
          <Text style={styles.itemText}>Delete Account</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.blue} />
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Notification Setting</Text>

        {Object.keys(settings).map((name) => (
          <View key={name} style={styles.switchRow}>
            <Text style={styles.switchText}>{name}</Text>
            <Switch
              value={settings[name]}
              onValueChange={() => toggleSetting(name)}
              trackColor={{ false: COLORS.lightBlue, true: COLORS.blue }}
              thumbColor={COLORS.white}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  itemText: {
    flex: 1,
    fontSize: 17,
    color: COLORS.black,
    marginLeft: 14,
  },
  sectionTitle: {
    color: COLORS.blue,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 6,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  switchText: {
    fontSize: 16,
    color: COLORS.black,
  },
});
