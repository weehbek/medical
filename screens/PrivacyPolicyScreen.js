import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { COLORS, commonStyles } from '../theme';
import { longText, shortText } from '../data';
import Header from '../components/Header';

const rules = [shortText, longText, shortText, longText];

export default function PrivacyPolicyScreen({ goBack }) {
  return (
    <View style={commonStyles.screen}>
      <Header title="Privacy Policy" onBack={goBack} />

      <ScrollView contentContainerStyle={commonStyles.content}>
        <Text style={styles.date}>Last Update: 14/08/2024</Text>
        <Text style={commonStyles.smallText}>{longText}</Text>
        <Text style={[commonStyles.smallText, styles.space]}>{longText}</Text>

        <Text style={styles.title}>Terms & Conditions</Text>

        {rules.map((rule, index) => (
          <View key={index} style={styles.rule}>
            <Text style={styles.number}>{index + 1}.</Text>
            <Text style={[commonStyles.smallText, styles.ruleText]}>{rule}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  date: {
    color: COLORS.blue,
    fontSize: 13,
    marginBottom: 10,
  },
  space: {
    marginTop: 10,
  },
  title: {
    color: COLORS.blue,
    fontSize: 20,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 10,
  },
  rule: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  number: {
    width: 20,
    color: COLORS.gray,
    fontSize: 13,
  },
  ruleText: {
    flex: 1,
  },
});
