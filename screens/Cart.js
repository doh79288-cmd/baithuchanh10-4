import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Image, 
  TouchableOpacity, 
  SafeAreaView,
  Modal, 
  Dimensions 
} from 'react-native';
import { AntDesign, Ionicons, Entypo } from '@expo/vector-icons';
import ErrorModal from './Error'; // Đảm bảo đường dẫn này đúng với dự án của bạn

const { height } = Dimensions.get('window');

const initialCart = [
  { id: '1', name: 'Bell Pepper Red', description: '1kg, Price', price: 4.99, quantity: 1, image: require('../assets/pepper.png') },
  { id: '2', name: 'Egg Chicken Red', description: '4pcs, Price', price: 1.99, quantity: 1, image: require('../assets/eggred.png') },
  { id: '3', name: 'Organic Bananas', description: '12kg, Price', price: 3.00, quantity: 1, image: require('../assets/banana.png') },
  { id: '4', name: 'Ginger', description: '250gm, Price', price: 2.99, quantity: 1, image: require('../assets/ginger.png') },
];

const Cart = ({ navigation }) => {
  const [cartItems, setCartItems] = useState(initialCart);
  const [isCheckoutVisible, setIsCheckoutVisible] = useState(false);
  const [showError, setShowError] = useState(false); // Thêm state để ẩn/hiện lỗi

  const increaseQuantity = (id) => {
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decreaseQuantity = (id) => {
    setCartItems(prev => prev.map(item => item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const getTotalPrice = () => {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return total.toFixed(2);
  };

  const CheckoutRow = ({ label, value }) => (
    <View style={styles.checkoutRow}>
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={styles.rowValue}>{value}</Text>
        <Entypo name="chevron-right" size={20} color="#181725" />
      </View>
    </View>
  );

  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={item.image} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <View style={styles.titleRow}>
          <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
          <TouchableOpacity onPress={() => removeItem(item.id)}>
            <AntDesign name="close" size={20} color="#B3B3B3" />
          </TouchableOpacity>
        </View>
        <Text style={styles.itemDesc}>{item.description}</Text>
        <View style={styles.actionRow}>
          <View style={styles.quantityControl}>
            <TouchableOpacity style={styles.qtyBtn} onPress={() => decreaseQuantity(item.id)}>
              <AntDesign name="minus" size={16} color="#B3B3B3" />
            </TouchableOpacity>
            <Text style={styles.qtyText}>{item.quantity}</Text>
            <TouchableOpacity style={styles.qtyBtn} onPress={() => increaseQuantity(item.id)}>
              <AntDesign name="plus" size={16} color="#53B175" />
            </TouchableOpacity>
          </View>
          <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
      </View>
      <View style={styles.divider} />

      <FlatList
        data={cartItems}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* SỬA: Gọi ErrorModal và truyền navigation vào */}
      <ErrorModal 
        visible={showError} 
        onClose={() => setShowError(false)}
        onRetry={() => setShowError(false)}
        navigation={navigation} 
      />

      <Modal visible={isCheckoutVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={{ flex: 1 }} onPress={() => setIsCheckoutVisible(false)} />
          <View style={styles.checkoutSheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Checkout</Text>
              <TouchableOpacity onPress={() => setIsCheckoutVisible(false)}>
                <AntDesign name="close" size={24} color="#181725" />
              </TouchableOpacity>
            </View>
            <CheckoutRow label="Delivery" value="Select Method" />
            <CheckoutRow label="Payment" value="Credit Card" />
            <CheckoutRow label="Promo Code" value="Pick discount" />
            <CheckoutRow label="Total Cost" value={`$${getTotalPrice()}`} />
            
            <TouchableOpacity 
              style={styles.placeOrderBtn}
              onPress={() => {
                setIsCheckoutVisible(false);
                if (cartItems.length === 0) {
                  setShowError(true); // Hiện bảng lỗi nếu giỏ hàng trống
                } else {
                  navigation.navigate("OrderAccepted");
                }
              }}
            >
              <Text style={styles.placeOrderText}>Place Order</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.checkoutBtn} onPress={() => setIsCheckoutVisible(true)}>
          <Text style={styles.checkoutText}>Go to Checkout</Text>
          <View style={styles.totalBadge}>
            <Text style={styles.totalBadgeText}>${getTotalPrice()}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { paddingVertical: 20, alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#181725' },
  divider: { height: 1, backgroundColor: '#E2E2E2', marginHorizontal: 20 },
  listContainer: { paddingHorizontal: 20, paddingBottom: 20 },
  cartItem: { flexDirection: 'row', paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#E2E2E2', alignItems: 'center' },
  itemImage: { width: 70, height: 70, resizeMode: 'contain', marginRight: 20 },
  itemDetails: { flex: 1 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#181725', flex: 1 },
  itemDesc: { fontSize: 14, color: '#7C7C7C', marginTop: 4, marginBottom: 12 },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  quantityControl: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { width: 35, height: 35, borderRadius: 12, borderWidth: 1, borderColor: '#E2E2E2', justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' },
  qtyText: { fontSize: 16, fontWeight: '600', color: '#181725', marginHorizontal: 15 },
  itemPrice: { fontSize: 18, fontWeight: 'bold', color: '#181725' },
  footer: { padding: 20, backgroundColor: '#FFFFFF' },
  checkoutBtn: { backgroundColor: '#53B175', borderRadius: 19, height: 67, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', position: 'relative' },
  checkoutText: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' },
  totalBadge: { position: 'absolute', right: 20, backgroundColor: '#489E67', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  totalBadgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  checkoutSheet: { backgroundColor: '#FFF', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25, minHeight: height * 0.45 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  sheetTitle: { fontSize: 24, fontWeight: 'bold' },
  checkoutRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#E2E2E2' },
  rowLabel: { fontSize: 18, color: '#7C7C7C' },
  rowValue: { fontSize: 16, fontWeight: '600' },
  placeOrderBtn: { backgroundColor: '#53B175', borderRadius: 19, height: 67, justifyContent: 'center', alignItems: 'center', marginTop: 25 },
  placeOrderText: { color: '#FFF', fontSize: 18, fontWeight: '600' }
});

export default Cart;