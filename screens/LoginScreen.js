import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { shortText } from '../data';
import Header from '../components/Header';
import InputField from '../components/InputField';

export default function LoginScreen({ goTo, goBack, startFrom }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleLogin() {
    if (email === '' || password === '') {
      Alert.alert('Error', 'Please enter your email and password');
      return;
    }
    startFrom('home');
  }

  return (
    <View style={commonStyles.screen}>
      <Header title="Log In" onBack={goBack} />

      <ScrollView contentContainerStyle={commonStyles.content}>
        <Text style={commonStyles.blueTitle}>Welcome</Text>
        <Text style={commonStyles.smallText}>{shortText}</Text>

        <InputField
          label="Email or Mobile Number"
          placeholder="example@example.com"
          value={email}
          onChangeText={setEmail}
        />
        <InputField
          label="Password"
          placeholder="*************"
          value={password}
          onChangeText={setPassword}
          password
        />

        <TouchableOpacity onPress={() => goTo('password')}>
          <Text style={styles.forgot}>Forget Password</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[commonStyles.button, styles.loginButton]} onPress={handleLogin}>
          <Text style={commonStyles.buttonText}>Log In</Text>
        </TouchableOpacity>

        <Text style={styles.or}>or sign up with</Text>
        <View style={styles.socialRow}>
          {['logo-google', 'logo-facebook', 'finger-print'].map((icon) => (
            <TouchableOpacity key={icon} style={styles.social} onPress={() => startFrom('home')}>
              <Ionicons name={icon} size={22} color={COLORS.blue} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomRow}>
          <Text style={commonStyles.smallText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => goTo('signup')}>
            <Text style={styles.link}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  forgot: {
    color: COLORS.blue,
    textAlign: 'right',
    marginTop: 8,
    fontWeight: '500',
  },
  loginButton: {
    marginTop: 36,
    marginHorizontal: 40,
  },
  or: {
    textAlign: 'center',
    color: COLORS.gray,
    marginTop: 18,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  social: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.inputBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 6,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  link: {
    color: COLORS.blue,
    fontSize: 13,
    fontWeight: '600',
  },
});
