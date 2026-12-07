import { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { shortText } from '../data';
import Header from '../components/Header';

export default function ReviewScreen({ goBack, selectedDoctor }) {
  const [stars, setStars] = useState(4);
  const [comment, setComment] = useState('');

  function handleSend() {
    Alert.alert('Thank you!', 'Your review: ' + stars + ' stars');
    goBack();
  }

  return (
    <View style={commonStyles.screen}>
      <Header title="Review" onBack={goBack} />

      <ScrollView contentContainerStyle={commonStyles.content}>
        <Text style={[commonStyles.smallText, styles.center]}>{shortText}</Text>

        <Image source={selectedDoctor.image} style={styles.photo} />
        <Text style={styles.name}>{selectedDoctor.name}</Text>
        <Text style={styles.specialty}>{selectedDoctor.specialty}</Text>

        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((number) => (
            <TouchableOpacity key={number} onPress={() => setStars(number)}>
              <Ionicons
                name={number <= stars ? 'star' : 'star-outline'}
                size={30}
                color={COLORS.blue}
                style={styles.star}
              />
            </TouchableOpacity>
          ))}
        </View>

        <TextInput
          style={[commonStyles.input, styles.comment]}
          placeholder="Enter Your Comment Here..."
          placeholderTextColor={COLORS.placeholder}
          value={comment}
          onChangeText={setComment}
          multiline
        />

        <TouchableOpacity style={[commonStyles.button, styles.button]} onPress={handleSend}>
          <Text style={commonStyles.buttonText}>Add Review</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    textAlign: 'center',
  },
  photo: {
    width: 130,
    height: 130,
    borderRadius: 65,
    alignSelf: 'center',
    marginTop: 20,
  },
  name: {
    color: COLORS.blue,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 12,
  },
  specialty: {
    color: COLORS.black,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 2,
  },
  stars: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  star: {
    marginHorizontal: 4,
  },
  comment: {
    height: 130,
    textAlignVertical: 'top',
    marginTop: 20,
  },
  button: {
    marginHorizontal: 40,
    marginTop: 30,
  },
});
