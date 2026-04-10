import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  TouchableOpacity, 
  Modal, 
  Dimensions 
} from 'react-native';
import { AntDesign, Entypo } from '@expo/vector-icons';

const { height } = Dimensions.get('window');

const COLORS = {
  green: '#53B175',
  dark: '#181725',
  grey: '#7C7C7C',
  border: '#E2E2E2',
  bgGrey: '#F2F3F2',
  white: '#FFFFFF'
};

const CheckoutScreen = ({ visible = true, onClose }) => {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        {/* Vùng nhấn bên ngoài để đóng */}
        <TouchableOpacity style={styles.flex1} onPress={onClose} />
        
        <View style={styles.bottomSheet}>
          {/* Nút gạch ngang nhỏ trên cùng của sheet */}
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Checkout</Text>
            <TouchableOpacity onPress={onClose}>
              <AntDesign name="close" size={24} color={COLORS.dark} />
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* Checkout Options */}
          <CheckoutRow label="Delivery" value="Select Method" />
          <CheckoutRow 
            label="Payment" 
            value={<Image source={{ uri: 'https://img.icons8.com/color/48/mastercard.png' }} style={styles.cardIcon} />} 
          />
          <CheckoutRow label="Promo Code" value="Pick discount" />
          <CheckoutRow label="Total Cost" value="$13.97" isBold />

          {/* Điều khoản */}
          <View style={styles.termsContainer}>
            <Text style={styles.termsText}>
              By placing an order you agree to our 
              <Text style={styles.boldText}> Terms</Text> and 
              <Text style={styles.boldText}> Conditions</Text>
            </Text>
          </View>

          {/* Nút Place Order */}
          <TouchableOpacity style={styles.placeOrderBtn} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Place Order</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const CheckoutRow = ({ label, value, isBold }) => (
  <TouchableOpacity style={styles.row} activeOpacity={0.6}>
    <Text style={styles.rowLabel}>{label}</Text>
    <View style={styles.rowRight}>
      {typeof value === 'string' ? (
        <Text style={[styles.rowValue, isBold && styles.boldTextValue]}>{value}</Text>
      ) : (
        value
      )}
      <Entypo name="chevron-thin-right" size={16} color={COLORS.dark} style={{ marginLeft: 12 }} />
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // Làm mờ nền sau
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 25,
    paddingBottom: 40,
    paddingTop: 10,
    // Đổ bóng cho iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    // Đổ bóng cho Android
    elevation: 20,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#E2E2E2',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.dark,
    fontFamily: 'System', // Thay bằng 'Gilroy-Bold' nếu có
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: -25,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rowLabel: {
    fontSize: 18,
    color: COLORS.grey,
    fontWeight: '500',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowValue: {
    fontSize: 16,
    color: COLORS.dark,
    fontWeight: '600',
  },
  boldTextValue: {
    fontWeight: '700',
    fontSize: 17,
  },
  cardIcon: {
    width: 28,
    height: 18,
    resizeMode: 'contain',
  },
  termsContainer: {
    marginTop: 25,
    marginBottom: 10,
  },
  termsText: {
    fontSize: 14,
    color: COLORS.grey,
    lineHeight: 22,
  },
  boldText: {
    color: COLORS.dark,
    fontWeight: '600',
  },
  placeOrderBtn: {
    backgroundColor: COLORS.green,
    borderRadius: 19,
    height: 67,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
  },
});

export default CheckoutScreen;