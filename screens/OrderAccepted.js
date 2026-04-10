import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView } from 'react-native';

export default function OrderAccepted({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Hình ảnh minh họa */}
        <Image 
          source={require('../assets/Group 6872.png')} 
          style={styles.image}
          resizeMode="contain"
        />

        <Text style={styles.title}>Your Order has been accepted</Text>
        <Text style={styles.subTitle}>
          Your items has been placed and is on its way to being processed
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.trackBtn}>
          <Text style={styles.trackText}>Track Order</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.backBtn}
          // SỬA TẠI ĐÂY: Thay "Main" bằng tên màn hình chính của bạn (ví dụ: "Home")
          onPress={() => navigation.navigate("Home")} 
        >
          <Text style={styles.backText}>Back to home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 },
  image: { width: 250, height: 250, marginBottom: 40 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#181725', marginBottom: 20 },
  subTitle: { fontSize: 16, textAlign: 'center', color: '#7C7C7C', lineHeight: 22 },
  footer: { padding: 25 },
  trackBtn: { backgroundColor: '#53B175', borderRadius: 19, height: 67, justifyContent: 'center', alignItems: 'center' },
  trackText: { color: '#FFF', fontSize: 18, fontWeight: '600' },
  backBtn: { marginTop: 25, alignItems: 'center' },
  backText: { fontSize: 18, fontWeight: '600', color: '#181725' }
});