import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, commonStyles } from '../theme';
import { faqList } from '../data';
import Header from '../components/Header';

const contacts = [
  { icon: 'headset-outline', title: 'Customer Service', info: '+123 567 89000' },
  { icon: 'globe-outline', title: 'Website', info: 'www.skinfirts.com' },
  { icon: 'logo-whatsapp', title: 'Whatsapp', info: '+123 567 89000' },
  { icon: 'logo-facebook', title: 'Facebook', info: 'facebook.com/skinfirts' },
  { icon: 'logo-instagram', title: 'Instagram', info: '@skinfirts' },
];

export default function HelpCenterScreen({ goBack }) {
  const [tab, setTab] = useState('faq');
  const [openItem, setOpenItem] = useState(null);
  const [search, setSearch] = useState('');

  function toggleItem(title) {
    setOpenItem(openItem === title ? null : title);
  }

  const foundQuestions = faqList.filter((item) =>
    item.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={commonStyles.screen}>
      <View style={styles.blueTop}>
        <Header title="Help Center" onBack={goBack} blue />
        <Text style={styles.subtitle}>How Can We Help You?</Text>
        <View style={styles.search}>
          <Ionicons name="search" size={18} color={COLORS.placeholder} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            placeholderTextColor={COLORS.placeholder}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.bigTab, tab === 'faq' && commonStyles.tabActive]}
          onPress={() => setTab('faq')}
        >
          <Text style={[styles.bigTabText, tab === 'faq' && commonStyles.tabTextActive]}>FAQ</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.bigTab, tab === 'contact' && commonStyles.tabActive]}
          onPress={() => setTab('contact')}
        >
          <Text style={[styles.bigTabText, tab === 'contact' && commonStyles.tabTextActive]}>Contact Us</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={commonStyles.content}>
        {tab === 'faq' && foundQuestions.map((item) => (
          <TouchableOpacity key={item.question} style={styles.item} onPress={() => toggleItem(item.question)}>
            <View style={styles.itemRow}>
              <Text style={styles.itemTitle}>{item.question}</Text>
              <Ionicons
                name={openItem === item.question ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={COLORS.blue}
              />
            </View>
            {openItem === item.question && <Text style={styles.answer}>{item.answer}</Text>}
          </TouchableOpacity>
        ))}

        {tab === 'contact' && contacts.map((item) => (
          <TouchableOpacity key={item.title} style={styles.item} onPress={() => toggleItem(item.title)}>
            <View style={styles.itemRow}>
              <Ionicons name={item.icon} size={24} color={COLORS.blue} />
              <Text style={[styles.itemTitle, styles.contactTitle]}>{item.title}</Text>
              <Ionicons
                name={openItem === item.title ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={COLORS.blue}
              />
            </View>
            {openItem === item.title && <Text style={styles.answer}>{item.info}</Text>}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  blueTop: {
    backgroundColor: COLORS.blue,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  subtitle: {
    color: COLORS.white,
    textAlign: 'center',
    fontSize: 15,
    marginBottom: 12,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 20,
    marginHorizontal: 24,
    paddingHorizontal: 14,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 8,
    marginLeft: 8,
    fontSize: 15,
    color: COLORS.black,
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginVertical: 16,
  },
  bigTab: {
    width: '48%',
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
  },
  bigTabText: {
    color: COLORS.blue,
    fontSize: 16,
    fontWeight: '600',
  },
  item: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightBlue,
    paddingVertical: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemTitle: {
    flex: 1,
    fontSize: 15,
    color: COLORS.black,
    fontWeight: '500',
  },
  contactTitle: {
    marginLeft: 12,
  },
  answer: {
    color: COLORS.gray,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
});
