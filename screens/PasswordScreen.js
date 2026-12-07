import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { COLORS, commonStyles } from '../theme';
import { shortText } from '../data';
import Header from '../components/Header';
import InputField from '../components/InputField';

export default function PasswordScreen({ goBack }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  function handleSave() {
    if (newPassword.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    Alert.alert('Done', 'Your new password has been saved');
    goBack();
  }

  return (
    <View style={commonStyles.screen}>
      <Header title="Set Password" onBack={goBack} />

      <ScrollView contentContainerStyle={commonStyles.content}>
        <Text style={commonStyles.smallText}>{shortText}</Text>

        <InputField
          label="Password"
          placeholder="*************"
          value={newPassword}
          onChangeText={setNewPassword}
          password
        />
        <InputField
          label="Confirm Password"
          placeholder="*************"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          password
        />

        <TouchableOpacity style={[commonStyles.button, styles.button]} onPress={handleSave}>
          <Text style={commonStyles.buttonText}>Create New Password</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: 40,
    marginHorizontal: 30,
  },
});
