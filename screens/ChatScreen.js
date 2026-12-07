import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import Header from '../components/Header';

export default function ChatScreen({ goBack, goTo, selectedDoctor }) {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello doctor! I have a red rash on my hands for three days.', fromMe: true, time: '09:00' },
    { id: 2, text: 'Hello! Does it itch? Did you use any new cream or soap?', fromMe: false, time: '09:02' },
    { id: 3, text: 'Yes, it itches a little. I started using a new soap last week.', fromMe: true, time: '09:05' },
    { id: 4, text: 'Please stop using that soap. Let’s meet for a check-up.', fromMe: false, time: '09:06' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  function sendMessage() {
    if (newMessage.trim() === '') {
      return;
    }
    const message = {
      id: messages.length + 1,
      text: newMessage,
      fromMe: true,
      time: 'now',
    };
    setMessages([...messages, message]);
    setNewMessage('');
  }

  const doctorName = selectedDoctor.name.split(',')[0];

  return (
    <View style={commonStyles.screen}>
      <Header
        title={doctorName}
        onBack={goBack}
        blue
        right={
          <TouchableOpacity onPress={() => goTo('schedule')}>
            <Ionicons name="calendar" size={22} color={COLORS.white} />
          </TouchableOpacity>
        }
      />

      <ScrollView contentContainerStyle={styles.messages}>
        {messages.map((message) => (
          <View key={message.id} style={message.fromMe ? styles.myRow : styles.doctorRow}>
            <View style={[styles.bubble, message.fromMe ? styles.myBubble : styles.doctorBubble]}>
              <Text style={styles.messageText}>{message.text}</Text>
            </View>
            <Text style={styles.time}>{message.time}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Write Here..."
          placeholderTextColor={COLORS.placeholder}
          value={newMessage}
          onChangeText={setNewMessage}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Ionicons name="send" size={18} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  messages: {
    padding: 20,
  },
  myRow: {
    alignItems: 'flex-end',
    marginBottom: 12,
  },
  doctorRow: {
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16,
  },
  myBubble: {
    backgroundColor: COLORS.lightBlue,
    borderBottomRightRadius: 4,
  },
  doctorBubble: {
    backgroundColor: COLORS.inputBlue,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 14,
    color: COLORS.black,
    lineHeight: 20,
  },
  time: {
    fontSize: 11,
    color: COLORS.gray,
    marginTop: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBlue,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    fontSize: 15,
    color: COLORS.black,
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
});
