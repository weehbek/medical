import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { COLORS, commonStyles } from '../theme';
import { shortText } from '../data';
import Header from '../components/Header';

const reasons = ['Rescheduling', 'Weather Conditions', 'Unexpected Work', 'Others'];

export default function CancelAppointmentScreen({ goBack }) {
  const [reason, setReason] = useState('Weather Conditions');
  const [comment, setComment] = useState('');

  function handleCancel() {
    Alert.alert('Cancelled', 'Your appointment has been cancelled');
    goBack();
  }

  return (
    <View style={commonStyles.screen}>
      <Header title="Cancel Appointment" onBack={goBack} />

      <ScrollView contentContainerStyle={commonStyles.content}>
        <Text style={commonStyles.smallText}>{shortText}</Text>

        <View style={styles.reasons}>
          {reasons.map((item) => {
            const isSelected = item === reason;
            return (
              <TouchableOpacity
                key={item}
                style={[styles.reason, isSelected && styles.reasonSelected]}
                onPress={() => setReason(item)}
              >
                <View style={styles.radio}>
                  {isSelected && <View style={styles.radioDot} />}
                </View>
                <Text style={styles.reasonText}>{item}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.hint}>Tell us more about the reason (optional):</Text>
        <TextInput
          style={[commonStyles.input, styles.comment]}
          placeholder="Enter Your Reason Here..."
          placeholderTextColor={COLORS.placeholder}
          value={comment}
          onChangeText={setComment}
          multiline
        />

        <TouchableOpacity style={[commonStyles.button, styles.button]} onPress={handleCancel}>
          <Text style={commonStyles.buttonText}>Cancel Appointment</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  reasons: {
    marginTop: 16,
  },
  reason: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 14,
    marginBottom: 4,
  },
  reasonSelected: {
    backgroundColor: COLORS.lightBlue,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.blue,
  },
  reasonText: {
    fontSize: 16,
    color: COLORS.black,
  },
  hint: {
    color: COLORS.blue,
    fontSize: 13,
    marginTop: 16,
    marginBottom: 8,
  },
  comment: {
    height: 140,
    textAlignVertical: 'top',
  },
  button: {
    marginTop: 30,
    marginHorizontal: 30,
  },
});
