import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, FlatList, Dimensions, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C } from '../theme';
import { Screen, BackButton, Logo, Input, PrimaryButton, SocialButton, RememberRow } from '../components';
import { CATEGORIES } from '../data';

const { width, height } = Dimensions.get('window');

/* ---------------- Splash ---------------- */
export function Splash({ navigation }) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Onboarding'), 1800);
    return () => clearTimeout(t);
  }, []);
  return (
    <LinearGradient colors={['#FFF1F1', '#FFFFFF', '#E9E8FF']} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Logo size={26} />
        <View style={{ marginLeft: 10 }}>
          <Text style={{ fontSize: 44, fontWeight: '700', color: C.primary }}>vent<Text style={{ color: C.cyan }}>Hub</Text></Text>
        </View>
      </View>
    </LinearGradient>
  );
}

/* ---------------- Onboarding ---------------- */
function MiniHome() {
  return (
    <View style={styles.phone}>
      <View style={styles.mockStatus}><Text style={styles.mockStatusText}>9:41</Text><Text style={styles.mockStatusText}>•• Wi-Fi ▰</Text></View>
      <View style={styles.mockHeader}>
        <View style={styles.mockLocation}><Ionicons name="menu" size={15} color="#fff" /><Text style={styles.mockLocationText}>Current Location⌄{'\n'}<Text style={{ fontWeight: '700' }}>New York, USA</Text></Text><Ionicons name="notifications-outline" size={14} color="#fff" /></View>
        <View style={styles.mockSearch}><Ionicons name="search" size={12} color="#aaa" /><Text style={styles.mockSearchText}>Search...</Text><Ionicons name="options-outline" size={12} color={C.primary} /></View>
        <View style={styles.mockChips}>{CATEGORIES.slice(0, 3).map((c, i) => <View key={c.id} style={[styles.mockChip, { backgroundColor: [C.red, C.orange, C.green][i] }]}><Text style={styles.mockChipText}>{c.name}</Text></View>)}</View>
      </View>
      <View style={styles.mockSectionHead}><Text style={styles.mockSectionTitle}>Upcoming Events</Text><Text style={styles.mockLink}>See All</Text></View>
      <View style={styles.mockCards}>{[0, 1].map((i) => <View key={i} style={styles.mockCard}><View style={[styles.mockPoster, i === 1 && { backgroundColor: '#F6A58C' }]}><Text style={styles.mockDate}>10{'\n'}JUN</Text><Text style={styles.mockPosterArt}>{i ? 'GIG' : 'JAZZ'}</Text><View style={styles.mockSticker}><Text style={{ fontSize: 11 }}>20</Text></View></View><Text numberOfLines={1} style={styles.mockEventName}>International Jazz Day</Text><Text style={styles.mockMeta}>20 Going</Text><Text numberOfLines={1} style={styles.mockMeta}>36 Guild Street, London, UK</Text></View>)}</View>
      <View style={[styles.mockSectionHead, { marginTop: 12 }]}><Text style={styles.mockSectionTitle}>Nearby You</Text><Text style={styles.mockLink}>See All</Text></View>
      <View style={styles.mockNearby}><Text style={{ fontSize: 20 }}>20</Text><View style={{ marginLeft: 8 }}><Text style={styles.mockMeta}>10 June · 9:00 PM</Text><Text style={styles.mockSectionTitle}>International Gala Music Festival</Text></View></View>
    </View>
  );
}
function MiniCalendar() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  return (
    <View style={styles.phone}>
      <Text style={{ margin: 14, fontWeight: '600', color: C.dark }}>â† Calendar</Text>
      <Text style={{ textAlign: 'center', fontWeight: '600', color: C.dark }}>March 2021</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', padding: 10 }}>
        {days.map((d) => (
          <View key={d} style={{ width: '14.28%', alignItems: 'center', paddingVertical: 4 }}>
            <View style={{ width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: d === 10 ? C.red : d === 15 ? C.orange : d === 23 ? C.green : d === 25 ? C.primary : 'transparent' }}>
              <Text style={{ fontSize: 10, color: [10, 15, 23, 25].includes(d) ? '#fff' : C.dark }}>{d}</Text>
            </View>
          </View>
        ))}
      </View>
      <View style={{ marginHorizontal: 14, height: 36, borderRadius: 8, backgroundColor: '#FFA37B', justifyContent: 'center', paddingLeft: 10 }}>
        <Text style={{ color: '#fff', fontWeight: '600', fontSize: 12 }}>Gala Music Festival.</Text>
      </View>
    </View>
  );
}

function MiniMap() {
  return (
    <View style={[styles.phone, { backgroundColor: '#EEF0F5' }]}>
      <View style={{ margin: 14, height: 34, borderRadius: 10, backgroundColor: '#fff', justifyContent: 'center', paddingLeft: 10 }}>
        <Text style={{ color: C.grey, fontSize: 11 }}>Search event, location etc.</Text>
      </View>
      {[['music-note', C.primary, 40, 30], ['silverware-fork-knife', C.green, 120, 20], ['palette', C.blue, 170, 150]].map(([n, col, t, l], i) => (
        <View key={i} style={{ position: 'absolute', top: t, left: l, width: 30, height: 30, borderRadius: 8, backgroundColor: col }} />
      ))}
    </View>
  );
}

const SLIDES = [
  { key: '1', title: 'Explore Upcoming and\nNearby Events', Preview: MiniHome },
  { key: '2', title: 'Web Have Modern Events\nCalendar Feature', Preview: MiniCalendar },
  { key: '3', title: 'To Look Up More Events or\nActivities Nearby By Map', Preview: MiniMap },
];

export function Onboarding({ navigation }) {
  const [index, setIndex] = useState(0);
  const ref = useRef(null);
  const finish = () => navigation.replace('SignIn');
  const next = () => {
    if (index === SLIDES.length - 1) return finish();
    ref.current.scrollToIndex({ index: index + 1 });
  };
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <FlatList
        ref={ref}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(i) => i.key}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={{ width, height }}>
            <SafeAreaView style={{ alignItems: 'center', paddingTop: 8 }}>
              <item.Preview />
            </SafeAreaView>
            <View style={styles.sheet}>
              <Text style={styles.sheetTitle}>{item.title}</Text>
              <Text style={styles.sheetText}>In publishing and graphic design, Lorem is{ '\n' }a placeholder text commonly</Text>
            </View>
          </View>
        )}
      />
      {/* Footer cá»‘ Ä‘á»‹nh */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={finish}><Text style={{ color: 'rgba(255,255,255,0.45)', fontSize: 17, fontWeight: '600' }}>Skip</Text></TouchableOpacity>
        <View style={{ flexDirection: 'row' }}>
          {SLIDES.map((s, i) => (
            <View key={s.key} style={{ width: 8, height: 8, borderRadius: 4, marginHorizontal: 4, backgroundColor: i === index ? '#fff' : 'rgba(255,255,255,0.35)' }} />
          ))}
        </View>
        <TouchableOpacity onPress={next}><Text style={{ color: '#fff', fontSize: 17, fontWeight: '700' }}>{index === SLIDES.length - 1 ? 'Start' : 'Next'}</Text></TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------------- Sign in ---------------- */
export function SignIn({ navigation }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={{ marginTop: 24, marginBottom: 28 }}><Logo size={30} dark /></View>
        <Text style={styles.h1}>Sign in</Text>
        <Input icon="mail-outline" placeholder="abc@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <Input icon="lock-closed-outline" placeholder="Your password" secure value={pw} onChangeText={setPw} />
        <RememberRow onForgot={() => navigation.navigate('ResetPassword')} />
        <PrimaryButton title="SIGN IN" onPress={() => navigation.replace('Main')} />
        <Text style={styles.or}>OR</Text>
        <SocialButton type="google" onPress={() => navigation.replace('Main')} />
        <SocialButton type="facebook" onPress={() => navigation.replace('Main')} />
        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 4 }}>
          <Text style={{ color: C.dark }}>Donâ€™t have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}><Text style={{ color: C.primary }}>Sign up</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </Screen>
  );
}

/* ---------------- Sign up ---------------- */
export function SignUp({ navigation }) {
  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <BackButton navigation={navigation} />
        <Text style={[styles.h1, { marginTop: 8, marginBottom: 20 }]}>Sign up</Text>
        <Input icon="person-outline" placeholder="Full name" />
        <Input icon="mail-outline" placeholder="abc@email.com" keyboardType="email-address" />
        <Input icon="lock-closed-outline" placeholder="Your password" secure />
        <Input icon="lock-closed-outline" placeholder="Confirm password" secure />
        <PrimaryButton title="SIGN UP" onPress={() => navigation.navigate('Verification')} style={{ marginTop: 20 }} />
        <Text style={styles.or}>OR</Text>
        <SocialButton type="google" onPress={() => navigation.replace('Main')} />
        <SocialButton type="facebook" onPress={() => navigation.replace('Main')} />
        <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
          <Text style={{ color: C.dark }}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}><Text style={{ color: C.primary }}>Signin</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </Screen>
  );
}

/* ---------------- Verification (OTP 4 sá»‘) ---------------- */
export function Verification({ navigation }) {
  const [code, setCode] = useState('');
  const [sec, setSec] = useState(20);
  const inputRef = useRef(null);
  useEffect(() => {
    if (sec <= 0) return;
    const t = setTimeout(() => setSec(sec - 1), 1000);
    return () => clearTimeout(t);
  }, [sec]);
  useEffect(() => {
    if (code.length === 4) navigation.replace('Main');
  }, [code]);
  return (
    <Screen>
      <BackButton navigation={navigation} />
      <Text style={[styles.h1, { marginTop: 8 }]}>Verification</Text>
      <Text style={{ color: C.dark, lineHeight: 24, marginVertical: 12 }}>Weâ€™ve send you the verification{'\n'}code on +1 2620 0323 7631</Text>
      <TouchableOpacity activeOpacity={1} onPress={() => inputRef.current.focus()} style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 20 }}>
        {[0, 1, 2, 3].map((i) => (
          <View key={i} style={[styles.otp, i === code.length && { borderColor: C.primary }]}>
            <Text style={{ fontSize: 22, fontWeight: '600', color: C.dark }}>{code[i] || 'â€”'}</Text>
          </View>
        ))}
      </TouchableOpacity>
      <TextInput ref={inputRef} autoFocus value={code} onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 4))} keyboardType="number-pad" style={{ position: 'absolute', opacity: 0, height: 1, width: 1 }} />
      <PrimaryButton title="CONTINUE" onPress={() => navigation.replace('Main')} />
      <Text style={{ textAlign: 'center', color: C.dark }}>
        Re-send code in <Text style={{ color: C.primary }}>0:{String(sec).padStart(2, '0')}</Text>
      </Text>
    </Screen>
  );
}

/* ---------------- Reset password ---------------- */
export function ResetPassword({ navigation }) {
  return (
    <Screen>
      <BackButton navigation={navigation} />
      <Text style={[styles.h1, { marginTop: 8 }]}>Resset Password</Text>
      <Text style={{ color: C.dark, lineHeight: 24, marginVertical: 12 }}>Please enter your email address to{'\n'}request a password reset</Text>
      <Input icon="mail-outline" placeholder="abc@email.com" keyboardType="email-address" />
      <PrimaryButton title="SEND" onPress={() => navigation.navigate('Verification')} style={{ marginTop: 20 }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 24, fontWeight: '600', color: C.dark, marginBottom: 16 },
  or: { textAlign: 'center', color: C.grey, marginBottom: 16 },
  otp: { width: 66, height: 56, borderRadius: 12, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  phone: { width: width * 0.7, height: height * 0.53, borderRadius: 30, backgroundColor: '#fff', borderWidth: 7, borderColor: '#E6EAF4', overflow: 'hidden', paddingBottom: 12 },
  mockStatus: { height: 23, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  mockStatusText: { fontSize: 7, color: '#111', fontWeight: '700' },
  mockHeader: { backgroundColor: C.primary, paddingHorizontal: 9, paddingTop: 5, paddingBottom: 9, borderBottomLeftRadius: 17, borderBottomRightRadius: 17 },
  mockLocation: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  mockLocationText: { flex: 1, color: '#fff', textAlign: 'center', fontSize: 6, lineHeight: 9 },
  mockSearch: { height: 24, borderRadius: 14, backgroundColor: '#fff', marginTop: 7, paddingHorizontal: 8, alignItems: 'center', flexDirection: 'row' },
  mockSearchText: { color: '#aaa', fontSize: 9, marginLeft: 5, flex: 1 },
  mockChips: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 },
  mockChip: { borderRadius: 10, paddingVertical: 4, paddingHorizontal: 7 }, mockChipText: { color: '#fff', fontSize: 7, fontWeight: '600' },
  mockSectionHead: { marginHorizontal: 9, marginTop: 11, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  mockSectionTitle: { color: C.dark, fontSize: 8, fontWeight: '600' }, mockLink: { color: C.grey, fontSize: 6 },
  mockCards: { flexDirection: 'row', paddingLeft: 9, marginTop: 7, gap: 7 }, mockCard: { width: width * 0.32 },
  mockPoster: { height: height * 0.125, borderRadius: 8, backgroundColor: '#00C9A7', overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  mockDate: { position: 'absolute', top: 5, left: 5, color: '#EF5B53', backgroundColor: '#fff', borderRadius: 5, paddingHorizontal: 4, textAlign: 'center', fontSize: 7, fontWeight: '700' },
  mockPosterArt: { fontSize: 35 }, mockSticker: { position: 'absolute', right: 5, top: 5, borderRadius: 5, backgroundColor: '#fff', padding: 3 },
  mockEventName: { color: C.dark, fontSize: 7, fontWeight: '600', marginTop: 4 }, mockMeta: { color: C.grey, fontSize: 6, marginTop: 3 },
  mockNearby: { backgroundColor: '#F7F8FC', marginHorizontal: 9, marginTop: 6, borderRadius: 8, padding: 7, flexDirection: 'row', alignItems: 'center' },
  sheet: {
    position: 'absolute', bottom: 0, width, height: height * 0.35, backgroundColor: C.primary,
    borderTopLeftRadius: 40, borderTopRightRadius: 40, alignItems: 'center', paddingTop: 28, paddingHorizontal: 30,
  },
  sheetTitle: { color: '#fff', fontSize: 18, fontWeight: '600', textAlign: 'center', lineHeight: 24 },
  sheetText: { color: 'rgba(255,255,255,0.75)', fontSize: 11, textAlign: 'center', marginTop: 12, lineHeight: 17 },
  footer: {
    position: 'absolute', bottom: 0, width, flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 30, paddingBottom: 30, paddingTop: 10,
  },
});

