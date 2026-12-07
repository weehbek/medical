import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { userImage } from '../data';
import Header from '../components/Header';
import InputField from '../components/InputField';

export default function EditProfileScreen({ goBack, goTo, user, setUser }) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);
  const [birth, setBirth] = useState(user.birth);

  function handleUpdate() {
    if (name === '') {
      Alert.alert('Error', 'Full name cannot be empty');
      return;
    }
    setUser({ name: name, phone: phone, email: email, birth: birth });
    Alert.alert('Done', 'Your profile has been updated');
    goBack();
  }

  return (
    <View style={commonStyles.screen}>
      <Header
        title="Profile"
        onBack={goBack}
        right={
          <TouchableOpacity onPress={() => goTo('settings')}>
            <Ionicons name="settings" size={22} color={COLORS.blue} />
          </TouchableOpacity>
        }
      />

      <ScrollView contentContainerStyle={commonStyles.content}>
        <View style={styles.top}>
          <Image source={userImage} style={styles.avatar} />
          <View style={styles.edit}>
            <Ionicons name="pencil" size={14} color={COLORS.white} />
          </View>
        </View>

        <InputField label="Full Name" placeholder="John Doe" value={name} onChangeText={setName} />
        <InputField label="Phone Number" placeholder="+123 567 89000" value={phone} onChangeText={setPhone} />
        <InputField label="Email" placeholder="example@example.com" value={email} onChangeText={setEmail} />
        <InputField label="Date Of Birth" placeholder="DD / MM / YYY" value={birth} onChangeText={setBirth} />

        <TouchableOpacity style={[commonStyles.button, styles.button]} onPress={handleUpdate}>
          <Text style={commonStyles.buttonText}>Update Profile</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  top: {
    alignSelf: 'center',
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  edit: {
    position: 'absolute',
    right: 0,
    bottom: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    marginTop: 34,
    marginHorizontal: 50,
  },
});
