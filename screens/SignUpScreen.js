import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import Header from '../components/Header';
import InputField from '../components/InputField';

export default function SignUpScreen({ goTo, goBack, startFrom, user, setUser }) {
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birth, setBirth] = useState('');

  function handleSignUp() {
    if (fullName === '' || email === '' || password === '') {
      Alert.alert('Error', 'Please fill in name, email and password');
      return;
    }
    setUser({ ...user, name: fullName, email: email, phone: phone, birth: birth });
    startFrom('home');
  }

  return (
    <View style={commonStyles.screen}>
      <Header title="New Account" onBack={goBack} />

      <ScrollView contentContainerStyle={commonStyles.content}>
        <InputField label="Full name" placeholder="John Doe" value={fullName} onChangeText={setFullName} />
        <InputField label="Password" placeholder="*************" value={password} onChangeText={setPassword} password />
        <InputField label="Email" placeholder="example@example.com" value={email} onChangeText={setEmail} />
        <InputField label="Mobile Number" placeholder="+123 567 89000" value={phone} onChangeText={setPhone} />
        <InputField label="Date Of Birth" placeholder="DD / MM / YYY" value={birth} onChangeText={setBirth} />

        <Text style={styles.terms}>
          By continuing, you agree to{'\n'}
          <Text style={styles.link} onPress={() => goTo('privacy')}>
            Terms of Use and Privacy Policy.
          </Text>
        </Text>

        <TouchableOpacity style={[commonStyles.button, styles.button]} onPress={handleSignUp}>
          <Text style={commonStyles.buttonText}>Sign Up</Text>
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
          <Text style={commonStyles.smallText}>already have an account? </Text>
          <TouchableOpacity onPress={() => goTo('login')}>
            <Text style={styles.link}>Log in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  terms: {
    textAlign: 'center',
    color: COLORS.gray,
    fontSize: 13,
    marginTop: 20,
    lineHeight: 19,
  },
  link: {
    color: COLORS.blue,
    fontSize: 13,
    fontWeight: '600',
  },
  button: {
    marginHorizontal: 40,
  },
  or: {
    textAlign: 'center',
    color: COLORS.gray,
    marginTop: 14,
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
    marginTop: 20,
  },
});
