import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { userImage } from '../data';
import Header from '../components/Header';

export default function ProfileScreen({ goTo, goBack, startFrom, user }) {
  const menuItems = [
    { icon: 'person-outline', title: 'Profile', screen: 'editProfile' },
    { icon: 'heart-outline', title: 'Favorite', screen: 'favorite' },
    { icon: 'wallet-outline', title: 'Payment Method', screen: 'paymentMethod' },
    { icon: 'lock-closed-outline', title: 'Privacy Policy', screen: 'privacy' },
    { icon: 'settings-outline', title: 'Settings', screen: 'settings' },
    { icon: 'help-circle-outline', title: 'Help', screen: 'help' },
  ];

  function handleLogout() {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Yes, Logout', onPress: () => startFrom('welcome') },
    ]);
  }

  return (
    <View style={commonStyles.screen}>
      <Header title="My Profile" onBack={goBack} />

      <ScrollView contentContainerStyle={commonStyles.content}>
        <View style={styles.top}>
          <Image source={userImage} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>
        </View>

        {menuItems.map((item) => (
          <TouchableOpacity key={item.title} style={styles.item} onPress={() => goTo(item.screen)}>
            <View style={styles.iconCircle}>
              <Ionicons name={item.icon} size={20} color={COLORS.white} />
            </View>
            <Text style={styles.itemText}>{item.title}</Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.item} onPress={handleLogout}>
          <View style={styles.iconCircle}>
            <Ionicons name="log-out-outline" size={20} color={COLORS.white} />
          </View>
          <Text style={styles.itemText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  top: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.black,
    marginTop: 10,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.placeholder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  itemText: {
    flex: 1,
    fontSize: 17,
    color: COLORS.black,
  },
});
