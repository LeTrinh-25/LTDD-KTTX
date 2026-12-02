import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, shadow, softShadow } from './theme';

// Nền gradient nhẹ như thiết kế
export function Screen({ children, style }) {
  return (
    <LinearGradient colors={['#FFFFFF', '#FFFFFF', '#F1F0FF']} style={{ flex: 1 }}>
      <SafeAreaView style={[{ flex: 1, paddingHorizontal: 24 }, style]}>{children}</SafeAreaView>
    </LinearGradient>
  );
}

export function BackButton({ navigation }) {
  return (
    <TouchableOpacity onPress={() => navigation.goBack()} style={{ paddingVertical: 12, alignSelf: 'flex-start' }}>
      <Ionicons name="arrow-back" size={24} color={C.dark} />
    </TouchableOpacity>
  );
}

export function Logo({ size = 30, dark }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{ width: size * 2, height: size * 2, borderRadius: size, borderWidth: size * 0.18, borderColor: C.primary, borderRightColor: 'transparent', shadowColor: C.primary, shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 5 }}>
        <View style={{ position: 'absolute', width: size * 0.9, height: size * 0.18, borderRadius: size * 0.09, backgroundColor: '#35E7F5', left: size * 0.8, top: size * 0.91, transform: [{ rotate: '-18deg' }] }} />
      </View>
      {dark && <Text style={{ fontSize: 34, color: C.dark, marginTop: 8, fontWeight: '500' }}>EventHub</Text>}
    </View>
  );
}

export function Input({ icon, placeholder, secure, value, onChangeText, keyboardType }) {
  const [hide, setHide] = useState(!!secure);
  return (
    <View style={styles.input}>
      <Ionicons name={icon} size={20} color={C.grey} />
      <TextInput
        style={{ flex: 1, marginLeft: 12, fontSize: 15, color: C.dark }}
        placeholder={placeholder}
        placeholderTextColor="#A5A7B5"
        secureTextEntry={hide}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        autoCapitalize="none"
      />
      {secure && (
        <TouchableOpacity onPress={() => setHide(!hide)}>
          <Ionicons name={hide ? 'eye-off' : 'eye'} size={20} color={C.light} />
        </TouchableOpacity>
      )}
    </View>
  );
}

export function PrimaryButton({ title, onPress, arrow = true, style }) {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[styles.btn, shadow, style]}>
      <Text style={styles.btnText}>{title}</Text>
      {arrow && (
        <View style={styles.btnArrow}>
          <Ionicons name="arrow-forward" size={16} color="#fff" />
        </View>
      )}
    </TouchableOpacity>
  );
}

export function SocialButton({ type, onPress }) {
  const google = type === 'google';
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[styles.social, softShadow]}>
      <Ionicons name={google ? 'logo-google' : 'logo-facebook'} size={24} color={google ? '#EA4335' : '#1877F2'} />
      <Text style={{ marginLeft: 14, fontSize: 15, color: C.dark }}>{google ? 'Login with Google' : 'Login with Facebook'}</Text>
    </TouchableOpacity>
  );
}

export function RememberRow({ onForgot }) {
  const [on, setOn] = useState(true);
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Switch value={on} onValueChange={setOn} trackColor={{ true: C.primary }} />
        <Text style={{ marginLeft: 6, color: C.dark }}>Remember Me</Text>
      </View>
      <TouchableOpacity onPress={onForgot}>
        <Text style={{ color: C.dark }}>Forgot Password?</Text>
      </TouchableOpacity>
    </View>
  );
}

export function CategoryChip({ cat, active, onPress, solid = true }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.chip,
        solid ? { backgroundColor: cat.color } : { backgroundColor: '#fff', ...softShadow },
      ]}
    >
      <MaterialCommunityIcons name={cat.icon} size={18} color={solid ? '#fff' : cat.color} />
      <Text style={{ marginLeft: 8, fontWeight: '600', color: solid ? '#fff' : C.dark }}>{cat.label}</Text>
    </TouchableOpacity>
  );
}

// Ảnh minh họa sự kiện (dùng emoji + màu nền thay cho ảnh)
export function Thumb({ ev, size = 80, radius = 12 }) {
  return (
    <View style={{ width: size, height: size, borderRadius: radius, backgroundColor: ev.bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: size * 0.5 }}>{ev.emoji}</Text>
    </View>
  );
}

export function EventRow({ ev, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={[styles.row, softShadow]}>
      <Thumb ev={ev} size={72} />
      <View style={{ flex: 1, marginLeft: 14 }}>
        <Text style={{ color: C.primary, fontSize: 12, fontWeight: '500' }}>{ev.date}</Text>
        <Text style={{ color: C.dark, fontSize: 16, fontWeight: '600', marginVertical: 4 }} numberOfLines={2}>{ev.title}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="location" size={14} color={C.light} />
          <Text style={{ color: C.grey, fontSize: 12, marginLeft: 4 }} numberOfLines={1}>{ev.place}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export function Header({ navigation, title, right }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12 }}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color={C.dark} />
      </TouchableOpacity>
      <Text style={{ flex: 1, marginLeft: 12, fontSize: 22, fontWeight: '500', color: C.dark }}>{title}</Text>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    flexDirection: 'row', alignItems: 'center', height: 56, borderRadius: 14,
    borderWidth: 1, borderColor: C.border, paddingHorizontal: 16, marginBottom: 16, backgroundColor: 'rgba(255,255,255,0.8)',
  },
  btn: {
    height: 58, borderRadius: 14, backgroundColor: C.primary, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', marginVertical: 16,
  },
  btnText: { color: '#fff', fontSize: 15, fontWeight: '600', letterSpacing: 1 },
  btnArrow: {
    position: 'absolute', right: 14, width: 30, height: 30, borderRadius: 15,
    backgroundColor: C.primaryDark, alignItems: 'center', justifyContent: 'center',
  },
  social: {
    height: 56, borderRadius: 14, backgroundColor: '#fff', flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  chip: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 40,
    borderRadius: 20, marginRight: 10,
  },
  row: {
    flexDirection: 'row', backgroundColor: '#fff', borderRadius: 14, padding: 10, marginBottom: 14,
  },
});
