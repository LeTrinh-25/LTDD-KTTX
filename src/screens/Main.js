import React, { useRef, useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, FlatList, TextInput, Animated, StyleSheet,
  Dimensions, PanResponder, Pressable, Alert, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { C, shadow, softShadow } from '../theme';
import { CATEGORIES, EVENTS } from '../data';
import { CategoryChip, Thumb, EventRow, Header, PrimaryButton } from '../components';
import { useAppState } from '../appState';

const { width } = Dimensions.get('window');
const MapComponents = Platform.OS === 'web' ? null : require('react-native-maps');
const MapView = MapComponents && MapComponents.default;
const Marker = MapComponents && MapComponents.Marker;
const MAP_INITIAL_REGION = {
  latitude: 37.45,
  longitude: -122.2,
  latitudeDelta: 1.3,
  longitudeDelta: 1.3,
};

/* ============ Home / Explore (kèm side menu) ============ */
const MENU = [
  ['person-outline', 'My Profile'],
  ['chatbubble-outline', 'Massage', 3],
  ['calendar-outline', 'Calender'],
  ['bookmark-outline', 'Bookmark'],
  ['mail-outline', 'Contact Us'],
  ['settings-outline', 'Settings'],
  ['help-circle-outline', 'Helps & FAQs'],
  ['log-in-outline', 'Sign Out'],
];

export function Home({ navigation, rootNav }) {
  const [open, setOpen] = useState(false);
  const slide = useRef(new Animated.Value(0)).current;
  const toggle = (v) => {
    setOpen(v);
    Animated.timing(slide, { toValue: v ? 1 : 0, duration: 250, useNativeDriver: true }).start();
  };
  const translateX = slide.interpolate({ inputRange: [0, 1], outputRange: [0, width * 0.62] });
  const scale = slide.interpolate({ inputRange: [0, 1], outputRange: [1, 0.9] });

  const onMenu = (label) => {
    toggle(false);
    if (label === 'Sign Out') rootNav.replace('SignIn');
    if (label === 'Calender' ) navigation.navigate('Events');
    if (label === 'Bookmark') rootNav.navigate('SavedEvents');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Menu phía sau */}
      <SafeAreaView style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: width * 0.7, padding: 24 }}>
        <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: '#5B5B6B', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 30 }}>🧑</Text>
        </View>
        <Text style={{ fontSize: 20, fontWeight: '600', color: C.dark, marginVertical: 12 }}>Ashfak Sayem</Text>
        {MENU.map(([icon, label, badge]) => (
          <TouchableOpacity key={label} onPress={() => onMenu(label)} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14 }}>
            <Ionicons name={icon} size={22} color={C.dark} />
            <Text style={{ marginLeft: 16, fontSize: 15, color: C.dark }}>{label}</Text>
            {badge && (
              <View style={{ marginLeft: 6, width: 16, height: 16, borderRadius: 8, backgroundColor: C.orange, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#fff', fontSize: 10 }}>{badge}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
        <View style={{ flex: 1 }} />
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#DDFCFD', padding: 12, borderRadius: 10, alignSelf: 'flex-start' }}>
          <MaterialCommunityIcons name="crown-outline" size={20} color="#00B8C4" />
          <Text style={{ marginLeft: 8, color: '#00B8C4', fontWeight: '600' }}>Upgrade Pro</Text>
        </TouchableOpacity>
      </SafeAreaView>

      {/* Nội dung chính trượt sang phải */}
      <Animated.View style={{ flex: 1, backgroundColor: '#fff', transform: [{ translateX }, { scale }], borderRadius: open ? 24 : 0, overflow: 'hidden', ...softShadow }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
          <LinearGradient colors={[C.primaryDark, C.primary]} style={styles.homeHeader}>
            <SafeAreaView edges={['top']}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <TouchableOpacity onPress={() => toggle(true)}><Ionicons name="menu" size={30} color="#fff" /></TouchableOpacity>
                <View style={{ alignItems: 'center' }}>
                  <Text style={{ color: '#fff', fontSize: 12, opacity: 0.8 }}>Current Location ▾</Text>
                  <Text style={{ color: '#fff', fontSize: 14, fontWeight: '500' }}>New Yourk, USA</Text>
                </View>
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel="Open notifications"
                  onPress={() => rootNav.navigate('Notifications')}
                  style={styles.bell}
                >
                  <Ionicons name="notifications-outline" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 20 }}>
                <Ionicons name="search" size={24} color="#fff" />
                <TouchableOpacity style={{ flex: 1, marginLeft: 8 }} onPress={() => rootNav.navigate('Search')}>
                  <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 18 }}>| Search...</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => rootNav.navigate('Filter')} style={styles.filterBtn}>
                  <Ionicons name="filter-circle" size={20} color="#fff" />
                  <Text style={{ color: '#fff', marginLeft: 4, fontSize: 12 }}>Filters</Text>
                </TouchableOpacity>
              </View>
            </SafeAreaView>
          </LinearGradient>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: -22 }} contentContainerStyle={{ paddingHorizontal: 24 }}>
            {CATEGORIES.map((c) => <CategoryChip key={c.id} cat={c} onPress={() => rootNav.navigate('Filter')} />)}
          </ScrollView>

          <SectionTitle title="Upcoming Events" onSee={() => rootNav.navigate('EventsList')} />
          <FlatList
            horizontal showsHorizontalScrollIndicator={false}
            data={EVENTS.slice(0, 3)} keyExtractor={(e) => e.id}
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 8 }}
            renderItem={({ item }) => <BigCard ev={item} onPress={() => rootNav.navigate('EventDetails', { id: item.id })} />}
          />

          <View style={styles.invite}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 18, fontWeight: '600', color: C.dark }}>Invite your friends</Text>
              <Text style={{ color: C.dark, marginVertical: 6 }}>Get $20 for ticket</Text>
              <TouchableOpacity style={{ backgroundColor: '#00F8FF', alignSelf: 'flex-start', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6 }}>
                <Text style={{ fontWeight: '600', color: C.dark }}>INVITE</Text>
              </TouchableOpacity>
            </View>
            <Text style={{ fontSize: 56 }}>🎁</Text>
          </View>

          <SectionTitle title="Nearby You" onSee={() => rootNav.navigate('EventsList')} />
          <View style={{ paddingHorizontal: 24 }}>
            {EVENTS.slice(3, 6).map((e) => <EventRow key={e.id} ev={e} onPress={() => rootNav.navigate('EventDetails', { id: e.id })} />)}
          </View>
        </ScrollView>
        {open && <Pressable onPress={() => toggle(false)} style={StyleSheet.absoluteFill} />}
      </Animated.View>
    </View>
  );
}

function SectionTitle({ title, onSee }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginTop: 20, marginBottom: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: '500', color: C.dark }}>{title}</Text>
      <TouchableOpacity onPress={onSee}><Text style={{ color: C.grey }}>See All ▸</Text></TouchableOpacity>
    </View>
  );
}

function BigCard({ ev, onPress }) {
  const { savedEventIds, toggleSavedEvent } = useAppState();
  const isSaved = savedEventIds.includes(ev.id);

  return (
    <View style={[styles.bigCard, softShadow]}>
      <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
        <View style={{ height: 130, borderRadius: 12, backgroundColor: ev.bg, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 60 }}>{ev.emoji}</Text>
          <View style={styles.dateBadge}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: C.red }}>{ev.day}</Text>
            <Text style={{ fontSize: 10, color: C.red }}>{ev.month}</Text>
          </View>
        </View>
        <Text style={{ fontSize: 17, fontWeight: '600', color: C.dark, marginTop: 10 }} numberOfLines={1}>{ev.short}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 8 }}>
          <Text style={{ fontSize: 18 }}>👩👨👧</Text>
          <Text style={{ color: C.primary, fontSize: 12, fontWeight: '600', marginLeft: 6 }}>{ev.going}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="location" size={14} color={C.light} />
          <Text style={{ color: C.grey, fontSize: 12, marginLeft: 4 }} numberOfLines={1}>{ev.place}</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={isSaved ? 'Remove saved event' : 'Save event'}
        onPress={() => toggleSavedEvent(ev.id)}
        style={styles.bookmark}
      >
        <Ionicons name={isSaved ? 'bookmark' : 'bookmark-outline'} size={14} color={C.red} />
      </TouchableOpacity>
    </View>
  );
}

/* ============ Event details ============ */
export function EventDetails({ navigation, route }) {
  const ev = EVENTS.find((e) => e.id === route.params?.id) || EVENTS[0];
  const { savedEventIds, toggleSavedEvent } = useAppState();
  const isSaved = savedEventIds.includes(ev.id);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <LinearGradient colors={['#C2352B', '#5A1A2A', '#14081F']} style={{ height: 230 }}>
        <SafeAreaView edges={['top']} style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 8 }}>
          <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={26} color="#fff" /></TouchableOpacity>
          <Text style={{ flex: 1, color: '#fff', fontSize: 22, marginLeft: 12, fontWeight: '500' }}>Event Details</Text>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={isSaved ? 'Remove saved event' : 'Save event'}
            onPress={() => toggleSavedEvent(ev.id)}
            style={styles.bookmarkBtn}
          >
            <Ionicons name={isSaved ? 'bookmark' : 'bookmark-outline'} size={18} color="#fff" />
          </TouchableOpacity>
        </SafeAreaView>
      </LinearGradient>

      <View style={[styles.goingBar, softShadow]}>
        <Text style={{ fontSize: 24 }}>👩👨👧</Text>
        <Text style={{ flex: 1, marginLeft: 10, color: C.primary, fontWeight: '600' }}>{ev.going}</Text>
        <TouchableOpacity style={{ backgroundColor: C.primary, paddingHorizontal: 18, paddingVertical: 8, borderRadius: 8 }}>
          <Text style={{ color: '#fff', fontWeight: '500' }}>Invite</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24, paddingTop: 36, paddingBottom: 130 }}>
        <Text style={{ fontSize: 34, color: C.dark, lineHeight: 42 }}>{ev.title}</Text>
        <InfoRow icon="calendar" title="14 December, 2021" sub="Tuesday, 4:00PM - 9:00PM" />
        <InfoRow icon="location" title="Gala Convention Center" sub={ev.place} />
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 22 }}>
          <View style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: C.orange, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 24 }}>🧑</Text></View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={{ fontSize: 16, color: C.dark, fontWeight: '500' }}>Ashfak Sayem</Text>
            <Text style={{ color: C.grey, fontSize: 12 }}>Organizer</Text>
          </View>
          <TouchableOpacity style={{ backgroundColor: '#EEF0FF', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 }}>
            <Text style={{ color: C.primary }}>Follow</Text>
          </TouchableOpacity>
        </View>
        <Text style={{ fontSize: 18, fontWeight: '500', color: C.dark, marginTop: 24, marginBottom: 8 }}>About Event</Text>
        <Text style={{ color: C.dark, fontSize: 16, lineHeight: 28 }}>
          Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. Read More...
        </Text>
      </ScrollView>

      <View style={styles.buyWrap}>
        <PrimaryButton title="BUY TICKET $120" onPress={() => {}} style={{ marginVertical: 0 }} />
      </View>
    </View>
  );
}

function InfoRow({ icon, title, sub }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 22 }}>
      <View style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: '#EEF0FF', alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icon} size={22} color={C.primary} />
      </View>
      <View style={{ marginLeft: 14, flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '500', color: C.dark }}>{title}</Text>
        <Text style={{ color: C.grey, fontSize: 12, marginTop: 4 }}>{sub}</Text>
      </View>
    </View>
  );
}

/* ============ Map ============ */
export function MapScreen({ navigation, rootNav }) {
  const mapRef = useRef(null);
  const [selectedEvent, setSelectedEvent] = useState(EVENTS[1]);
  const [hasLocationPermission, setHasLocationPermission] = useState(false);
  const { savedEventIds, toggleSavedEvent } = useAppState();
  const isSaved = savedEventIds.includes(selectedEvent.id);

  const showCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Location permission needed', 'Allow location access to center the map on your current location.');
        return;
      }

      setHasLocationPermission(true);
      const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      mapRef.current?.animateToRegion({
        latitude: coords.latitude,
        longitude: coords.longitude,
        latitudeDelta: 0.03,
        longitudeDelta: 0.03,
      }, 500);
    } catch (error) {
      Alert.alert('Could not get your location', error instanceof Error ? error.message : 'Please try again.');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#EEF0F4' }}>
      {Platform.OS === 'web' ? (
        <View style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center', padding: 24 }]}>
          <Text style={{ color: C.grey, textAlign: 'center' }}>Interactive maps are available in the Android and iOS app.</Text>
        </View>
      ) : (
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFill}
          initialRegion={MAP_INITIAL_REGION}
          showsUserLocation={hasLocationPermission}
          showsMyLocationButton={false}
          toolbarEnabled={false}
        >
          {EVENTS.map((event) => (
            <Marker
              key={event.id}
              coordinate={event.coordinate}
              title={event.title}
              description={event.place}
              onPress={() => setSelectedEvent(event)}
            />
          ))}
        </MapView>
      )}

      <SafeAreaView edges={['top']} style={{ position: 'absolute', top: 0, left: 0, right: 0, paddingHorizontal: 20 }}>
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          <View style={[styles.mapSearch, softShadow]}>
            <Ionicons name="chevron-back" size={20} color={C.dark} />
            <TextInput placeholder="Find for food or restaurant..." placeholderTextColor={C.grey} style={{ flex: 1, marginLeft: 10 }} />
          </View>
          <TouchableOpacity onPress={showCurrentLocation} style={[styles.locBtn, softShadow]}>
            <Ionicons name="locate" size={22} color={C.primary} />
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 14 }}>
          {CATEGORIES.map((c) => <CategoryChip key={c.id} cat={c} solid={false} />)}
        </ScrollView>
      </SafeAreaView>

      <TouchableOpacity onPress={() => rootNav.navigate('Filter')} style={[styles.locBtn, softShadow, { position: 'absolute', right: 20, bottom: 190, borderRadius: 22, backgroundColor: C.primary }]}>
        <Ionicons name="filter" size={20} color="#fff" />
      </TouchableOpacity>

      <View style={[styles.mapCard, softShadow]}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => rootNav.navigate('EventDetails', { id: selectedEvent.id })}
          style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
        >
          <Thumb ev={selectedEvent} size={70} />
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={{ color: C.primary, fontSize: 12 }}>{selectedEvent.date}</Text>
            <Text style={{ color: C.dark, fontSize: 16, fontWeight: '600', marginVertical: 4 }} numberOfLines={2}>{selectedEvent.title}</Text>
            <Text style={{ color: C.grey, fontSize: 12 }}>📍 {selectedEvent.place}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={isSaved ? 'Remove saved event' : 'Save event'}
          onPress={() => toggleSavedEvent(selectedEvent.id)}
          style={{ padding: 10 }}
        >
          <Ionicons name={isSaved ? 'bookmark' : 'bookmark-outline'} size={18} color={C.red} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ============ Search ============ */
export function Search({ navigation }) {
  const [q, setQ] = useState('');
  const data = EVENTS.filter((e) => e.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 24 }}>
      <Header navigation={navigation} title="Search" />
      <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 12 }}>
        <Ionicons name="search" size={24} color={C.primary} />
        <TextInput autoFocus value={q} onChangeText={setQ} placeholder="| Search..." placeholderTextColor="#A5A7B5" style={{ flex: 1, marginLeft: 8, fontSize: 18, color: C.dark }} />
        <TouchableOpacity onPress={() => navigation.navigate('Filter')} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 }}>
          <Ionicons name="filter-circle" size={16} color="#fff" /><Text style={{ color: '#fff', fontSize: 12, marginLeft: 4 }}>Filters</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={data}
        keyExtractor={(e) => e.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <EventRow ev={{ ...item, date: '1ST MAY- SAT -2:00 PM' }} onPress={() => navigation.navigate('EventDetails', { id: item.id })} />}
      />
    </SafeAreaView>
  );
}

/* ============ Events (Upcoming / Past + empty state) ============ */
export function Events({ navigation, route, isTab }) {
  const [tab, setTab] = useState('upcoming');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 24 }}>
      {isTab ? (
        <Text style={{ fontSize: 22, fontWeight: '500', color: C.dark, paddingVertical: 12 }}>Events</Text>
      ) : (
        <Header navigation={navigation} title="Events" right={<Ionicons name="search" size={22} color={C.dark} />} />
      )}
      <View style={styles.segment}>
        {['upcoming', 'past'].map((t) => (
          <TouchableOpacity key={t} onPress={() => setTab(t)} style={[styles.segItem, tab === t && { backgroundColor: '#fff', ...softShadow }]}>
            <Text style={{ color: tab === t ? C.primary : C.grey, fontSize: 12 }}>{t === 'upcoming' ? 'UPCOMING' : 'PAST EVENTS'}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'upcoming' ? (
        <FlatList
          style={{ marginTop: 20 }}
          data={EVENTS}
          keyExtractor={(e) => e.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 110 }}
          renderItem={({ item }) => <EventRow ev={item} onPress={() => navigation.navigate('EventDetails', { id: item.id })} />}
        />
      ) : (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: 180, height: 180, borderRadius: 90, backgroundColor: '#F1F6FF', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 80 }}>🗓️</Text>
          </View>
          <Text style={{ fontSize: 22, fontWeight: '500', color: C.dark, marginTop: 24 }}>No Upcoming Event</Text>
          <Text style={{ color: C.grey, marginTop: 8, textAlign: 'center' }}>Lorem ipsum dolor sit amet,{'\n'}consectetur</Text>
          <PrimaryButton title="EXPLORE EVENTS" onPress={() => setTab('upcoming')} style={{ alignSelf: 'stretch', marginTop: 60 }} />
        </View>
      )}
    </SafeAreaView>
  );
}

const NOTIFICATIONS = [
  { id: 'nearby', icon: 'location-outline', title: 'New event near you', message: EVENTS[1].title, time: 'Today', eventId: EVENTS[1].id },
  { id: 'music', icon: 'musical-notes-outline', title: 'Event suggestion', message: EVENTS[2].title, time: 'Yesterday', eventId: EVENTS[2].id },
  { id: 'weekend', icon: 'calendar-outline', title: 'Plan your next outing', message: EVENTS[3].title, time: '2 days ago', eventId: EVENTS[3].id },
];

export function Notifications({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 24 }}>
      <Header navigation={navigation} title="Notifications" />
      <FlatList
        data={NOTIFICATIONS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 24 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('EventDetails', { id: item.eventId })}
            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: C.border }}
          >
            <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: '#EEF0FF', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={item.icon} size={21} color={C.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={{ color: C.dark, fontSize: 15, fontWeight: '600' }}>{item.title}</Text>
              <Text style={{ color: C.grey, fontSize: 13, marginTop: 4 }} numberOfLines={2}>{item.message}</Text>
              <Text style={{ color: C.light, fontSize: 11, marginTop: 5 }}>{item.time}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={C.grey} />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

export function SavedEvents({ navigation }) {
  const { savedEventIds, toggleSavedEvent } = useAppState();
  const savedEvents = EVENTS.filter((event) => savedEventIds.includes(event.id));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff', paddingHorizontal: 24 }}>
      <Header navigation={navigation} title="Bookmarks" />
      {savedEvents.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 }}>
          <Ionicons name="bookmark-outline" size={54} color={C.light} />
          <Text style={{ color: C.dark, fontSize: 18, fontWeight: '600', marginTop: 16 }}>No saved events yet</Text>
          <Text style={{ color: C.grey, textAlign: 'center', marginTop: 8 }}>Tap the bookmark on an event to save it here.</Text>
        </View>
      ) : (
        <FlatList
          data={savedEvents}
          keyExtractor={(event) => event.id}
          contentContainerStyle={{ paddingBottom: 24 }}
          renderItem={({ item }) => (
            <View style={[styles.savedEvent, softShadow]}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => navigation.navigate('EventDetails', { id: item.id })}
                style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
              >
                <Thumb ev={item} size={68} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={{ color: C.primary, fontSize: 12 }}>{item.date}</Text>
                  <Text style={{ color: C.dark, fontSize: 15, fontWeight: '600', marginTop: 4 }} numberOfLines={2}>{item.title}</Text>
                  <Text style={{ color: C.grey, fontSize: 12, marginTop: 4 }} numberOfLines={1}>{item.place}</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Remove saved event"
                onPress={() => toggleSavedEvent(item.id)}
                hitSlop={8}
                style={{ padding: 10 }}
              >
                <Ionicons name="bookmark" size={20} color={C.red} />
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

/* ============ Filter (bottom sheet) ============ */
export function Filter({ navigation }) {
  const [cats, setCats] = useState(['sports', 'art']);
  const [when, setWhen] = useState('Tomorrow');
  const [range, setRange] = useState([20, 120]);
  const toggleCat = (id) => setCats((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const reset = () => { setCats([]); setWhen('Today'); setRange([20, 120]); };

  return (
    <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(10,8,30,0.85)' }}>
      <Pressable style={StyleSheet.absoluteFill} onPress={() => navigation.goBack()} />
      <View style={styles.filterSheet}>
        <View style={{ alignSelf: 'center', width: 32, height: 4, borderRadius: 2, backgroundColor: '#D8D8E0', marginBottom: 16 }} />
        <Text style={styles.fTitle}>Filter</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 12 }}>
          {CATEGORIES.map((c) => {
            const on = cats.includes(c.id);
            return (
              <TouchableOpacity key={c.id} onPress={() => toggleCat(c.id)} style={{ alignItems: 'center', marginRight: 18 }}>
                <View style={[{ width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.border }, on && { backgroundColor: C.primary, borderColor: C.primary, ...shadow }]}>
                  <MaterialCommunityIcons name={c.icon} size={26} color={on ? '#fff' : C.grey} />
                </View>
                <Text style={{ marginTop: 6, color: C.dark, fontSize: 12 }}>{c.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text style={styles.fTitle}>Time & Date</Text>
        <View style={{ flexDirection: 'row', marginVertical: 12 }}>
          {['Today', 'Tomorrow', 'This week'].map((w) => (
            <TouchableOpacity key={w} onPress={() => setWhen(w)} style={[styles.when, when === w && { backgroundColor: C.primary, borderColor: C.primary }]}>
              <Text style={{ color: when === w ? '#fff' : C.grey, fontSize: 13 }}>{w}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.calBtn}>
          <Ionicons name="calendar" size={18} color={C.primary} />
          <Text style={{ flex: 1, marginLeft: 10, color: C.grey, fontSize: 13 }}>Choose from calender</Text>
          <Ionicons name="chevron-forward" size={16} color={C.primary} />
        </TouchableOpacity>

        <Text style={[styles.fTitle, { marginTop: 20 }]}>Location</Text>
        <TouchableOpacity style={styles.locRow}>
          <View style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: '#EEF0FF', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="location" size={18} color={C.primary} />
          </View>
          <Text style={{ flex: 1, marginLeft: 14, color: C.dark }}>New Yourk, USA</Text>
          <Ionicons name="chevron-forward" size={16} color={C.primary} />
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
          <Text style={styles.fTitle}>Select price range</Text>
          <Text style={{ color: C.primary, fontWeight: '500' }}>${range[0]}-${range[1]}</Text>
        </View>
        <RangeSlider min={0} max={200} value={range} onChange={setRange} />

        <View style={{ flexDirection: 'row', marginTop: 20 }}>
          <TouchableOpacity onPress={reset} style={styles.resetBtn}><Text style={{ color: C.dark, fontWeight: '600' }}>RESET</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.applyBtn, shadow]}><Text style={{ color: '#fff', fontWeight: '600' }}>APPLY</Text></TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// Slider 2 đầu kéo, tự viết (không cần thư viện ngoài)
function RangeSlider({ min, max, value, onChange }) {
  const [w, setW] = useState(1);
  const bars = [10, 22, 40, 30, 26, 34, 28, 36, 24, 30, 20, 26, 14];
  const toX = (v) => ((v - min) / (max - min)) * w;
  const toV = (x) => Math.round(Math.max(min, Math.min(max, (x / w) * (max - min) + min)));
  const make = (idx) => {
    const start = useRef(0);
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => { start.current = toX(value[idx]); },
      onPanResponderMove: (_, g) => {
        const v = toV(start.current + g.dx);
        const next = [...value];
        next[idx] = idx === 0 ? Math.min(v, value[1] - 5) : Math.max(v, value[0] + 5);
        onChange(next);
      },
    });
  };
  const p0 = make(0);
  const p1 = make(1);
  return (
    <View onLayout={(e) => setW(e.nativeEvent.layout.width - 24)} style={{ height: 90, marginTop: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 44, marginHorizontal: 12 }}>
        {bars.map((h, i) => <View key={i} style={{ flex: 1, marginHorizontal: 2, height: h, backgroundColor: '#E8E9F2', borderRadius: 3 }} />)}
      </View>
      <View style={{ marginHorizontal: 12, marginTop: 14, height: 4, backgroundColor: '#E8E9F2', borderRadius: 2 }}>
        <View style={{ position: 'absolute', left: toX(value[0]), width: Math.max(0, toX(value[1]) - toX(value[0])), height: 4, backgroundColor: C.primary }} />
        {[p0, p1].map((p, i) => (
          <View key={i} {...p.panHandlers} style={[styles.thumb, { left: toX(value[i]) - 12 }]}>
            <Text style={{ color: C.primary, fontSize: 9 }}>◂▸</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

/* ============ Profile ============ */
const PROFILE_INTERESTS = [
  { label: 'Games Online', color: '#6878F5' },
  { label: 'Concert', color: '#F0524B' },
  { label: 'Music', color: '#FF875B' },
  { label: 'Art', color: '#8063E9' },
  { label: 'Movie', color: '#20CC9B' },
  { label: 'Others', color: '#36C6E8' },
];

export function Profile({ navigation }) {
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [interests, setInterests] = useState(PROFILE_INTERESTS.map((item) => item.label));
  const toggleInterest = (label) => setInterests((current) => current.includes(label)
    ? current.filter((item) => item !== label)
    : [...current, label]);

  return (
    <SafeAreaView style={profileStyles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={profileStyles.content} showsVerticalScrollIndicator={false}>
        <View style={profileStyles.header}>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Back to Explore" onPress={() => navigation.navigate('Explore')} hitSlop={10}>
            <Ionicons name="arrow-back" size={23} color={C.dark} />
          </TouchableOpacity>
          <Text style={profileStyles.headerTitle}>Profile</Text>
        </View>
        <View style={profileStyles.identity}>
          <View style={profileStyles.avatar}><Ionicons name="person" size={58} color="#fff" /></View>
          <Text style={profileStyles.name}>Ashfak Sayem</Text>
          <View style={profileStyles.stats}>
            <View style={profileStyles.stat}><Text style={profileStyles.statNumber}>350</Text><Text style={profileStyles.statLabel}>Following</Text></View>
            <View style={profileStyles.statDivider} />
            <View style={profileStyles.stat}><Text style={profileStyles.statNumber}>346</Text><Text style={profileStyles.statLabel}>Followers</Text></View>
          </View>
          <TouchableOpacity style={profileStyles.editButton} activeOpacity={0.75} onPress={() => Alert.alert('Edit Profile', 'Profile editing will be available soon.')}>
            <Ionicons name="create-outline" size={19} color={C.primary} /><Text style={profileStyles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
        <View style={profileStyles.section}>
          <Text style={profileStyles.sectionTitle}>About Me</Text>
          <Text style={profileStyles.about}>Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.{aboutExpanded ? ' Come join me at the next event!' : ' '}
            <Text style={profileStyles.readMore} onPress={() => setAboutExpanded((value) => !value)}>{aboutExpanded ? 'Read Less' : 'Read More'} v</Text>
          </Text>
        </View>
        <View style={profileStyles.interestsSection}>
          <View style={profileStyles.interestsHeader}>
            <Text style={profileStyles.sectionTitle}>Interest</Text>
            <TouchableOpacity style={profileStyles.changeButton} onPress={() => Alert.alert('Interests', 'Tap an interest below to add or remove it.')}>
              <Ionicons name="create-outline" size={12} color={C.primary} /><Text style={profileStyles.changeText}>CHANGE</Text>
            </TouchableOpacity>
          </View>
          <View style={profileStyles.chips}>{PROFILE_INTERESTS.filter((item) => interests.includes(item.label)).map((item) => (
            <TouchableOpacity key={item.label} activeOpacity={0.8} onPress={() => toggleInterest(item.label)} style={[profileStyles.chip, { backgroundColor: item.color }]}>
              <Text style={profileStyles.chipText}>{item.label}</Text>
            </TouchableOpacity>
          ))}</View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const profileStyles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  content: { paddingHorizontal: 30, paddingBottom: 28 },
  header: { height: 48, flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle: { fontSize: 19, fontWeight: '600', color: C.dark },
  identity: { alignItems: 'center', paddingTop: 25 },
  avatar: { width: 74, height: 74, borderRadius: 37, backgroundColor: '#AEB3BA', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  name: { color: C.dark, fontSize: 18, fontWeight: '600', marginTop: 15 },
  stats: { flexDirection: 'row', alignItems: 'center', marginTop: 15 },
  stat: { width: 82, alignItems: 'center' },
  statNumber: { color: C.dark, fontSize: 13, fontWeight: '600' },
  statLabel: { color: C.grey, fontSize: 11, marginTop: 4 },
  statDivider: { width: 1, height: 27, backgroundColor: '#E8E8EF' },
  editButton: { height: 40, minWidth: 120, paddingHorizontal: 13, borderRadius: 10, borderWidth: 1, borderColor: C.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, marginTop: 18 },
  editText: { color: C.primary, fontSize: 12 },
  section: { marginTop: 23 },
  sectionTitle: { color: '#29243D', fontSize: 14, fontWeight: '600' },
  about: { color: '#454258', fontSize: 12, lineHeight: 19, marginTop: 11 },
  readMore: { color: C.primary, fontSize: 12 },
  interestsSection: { marginTop: 14 },
  interestsHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  changeButton: { height: 24, borderRadius: 13, backgroundColor: '#F0F1FF', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, gap: 5 },
  changeText: { color: C.primary, fontSize: 8, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 12 },
  chip: { borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 },
  chipText: { color: '#fff', fontSize: 10, fontWeight: '500' },
});
const styles = StyleSheet.create({
  homeHeader: { paddingHorizontal: 24, paddingBottom: 44, borderBottomLeftRadius: 33, borderBottomRightRadius: 33 },
  bell: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  filterBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16 },
  bigCard: { width: width * 0.62, backgroundColor: '#fff', borderRadius: 16, padding: 10, marginRight: 16 },
  dateBadge: { position: 'absolute', top: 10, left: 10, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, alignItems: 'center' },
  bookmark: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 6, padding: 5 },
  savedEvent: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 10, marginBottom: 14 },
  invite: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#D3FDFE', borderRadius: 16, padding: 18, marginHorizontal: 24, marginTop: 12 },
  bookmarkBtn: { backgroundColor: 'rgba(255,255,255,0.3)', padding: 8, borderRadius: 8 },
  goingBar: { position: 'absolute', top: 195, left: 50, right: 50, height: 60, borderRadius: 30, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  buyWrap: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 50, paddingBottom: 30, paddingTop: 10, backgroundColor: 'rgba(255,255,255,0.9)' },
  pin: { position: 'absolute', width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  mapSearch: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', height: 50, borderRadius: 12, paddingHorizontal: 12 },
  locBtn: { width: 46, height: 46, borderRadius: 12, backgroundColor: '#fff', marginLeft: 12, alignItems: 'center', justifyContent: 'center' },
  mapCard: { position: 'absolute', bottom: 100, left: 20, right: 20, backgroundColor: '#fff', borderRadius: 14, padding: 10, flexDirection: 'row', alignItems: 'center' },
  segment: { flexDirection: 'row', backgroundColor: '#F1F2F8', borderRadius: 24, padding: 4, marginTop: 8 },
  segItem: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 20 },
  filterSheet: { backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 24, paddingBottom: 32 },
  fTitle: { fontSize: 16, fontWeight: '600', color: C.dark },
  when: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: C.border, marginRight: 10 },
  calBtn: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', borderWidth: 1, borderColor: C.border, borderRadius: 10, padding: 10, width: '75%' },
  locRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: C.border, borderRadius: 12, padding: 10, marginTop: 10 },
  resetBtn: { flex: 1, height: 52, borderRadius: 12, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  applyBtn: { flex: 1.4, height: 52, borderRadius: 12, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
  thumb: { position: 'absolute', top: -10, width: 24, height: 24, borderRadius: 6, backgroundColor: '#fff', borderWidth: 1, borderColor: C.primary, alignItems: 'center', justifyContent: 'center' },
});
