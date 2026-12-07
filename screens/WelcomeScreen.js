import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { shortText } from '../data';

export default function WelcomeScreen({ goTo }) {
  return (
    <View style={[commonStyles.screen, styles.container]}>
      <View style={styles.logo}>
        <View style={styles.crossVertical} />
        <View style={styles.crossHorizontal} />
        <Ionicons name="leaf" size={46} color={COLORS.white} style={styles.leaf} />
      </View>

      <Text style={styles.title}>Skin</Text>
      <Text style={styles.title}>Firts</Text>
      <Text style={styles.subtitle}>Dermatology Center</Text>

      <Text style={[commonStyles.smallText, styles.text]}>{shortText}</Text>

      <View style={styles.buttons}>
        <TouchableOpacity style={commonStyles.button} onPress={() => goTo('login')}>
          <Text style={commonStyles.buttonText}>Log In</Text>
        </TouchableOpacity>
        <TouchableOpacity style={commonStyles.lightButton} onPress={() => goTo('signup')}>
          <Text style={commonStyles.lightButtonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  logo: {
    width: 130,
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  crossVertical: {
    position: 'absolute',
    width: 54,
    height: 130,
    borderRadius: 18,
    backgroundColor: COLORS.blue,
  },
  crossHorizontal: {
    position: 'absolute',
    width: 130,
    height: 54,
    borderRadius: 18,
    backgroundColor: COLORS.blue,
  },
  leaf: {
    transform: [{ rotate: '-45deg' }],
  },
  title: {
    color: COLORS.blue,
    fontSize: 46,
    fontWeight: '300',
    lineHeight: 50,
  },
  subtitle: {
    color: COLORS.blue,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },
  text: {
    textAlign: 'center',
    marginTop: 50,
  },
  buttons: {
    width: '80%',
    marginTop: 20,
  },
});
