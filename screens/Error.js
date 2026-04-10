import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  Modal, 
  Dimensions 
} from 'react-native';
import { AntDesign } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// SỬA: Thêm navigation vào props
const ErrorModal = ({ visible, onClose, onRetry, onBackHome, navigation }) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.errorCard}>
          {/* Nút đóng */}
          <TouchableOpacity style={styles.closeIcon} onPress={onClose}>
            <AntDesign name="close" size={24} color="#181725" />
          </TouchableOpacity>

          {/* Hình ảnh lỗi */}
          <Image 
            source={require('../assets/image 13.png')} 
            style={styles.errorImage}
            resizeMode="contain"
          />

          <Text style={styles.errorTitle}>Oops! Order Failed</Text>
          <Text style={styles.errorSubTitle}>Something went terribly wrong.</Text>

          <TouchableOpacity style={styles.retryBtn} onPress={onRetry}>
            <Text style={styles.retryText}>Please Try Again</Text>
          </TouchableOpacity>

          {/* SỬA: Xử lý chuyển trang tại đây */}
          <TouchableOpacity 
            style={styles.backHomeBtn} 
            onPress={() => {
              onClose(); // Đóng modal trước
              if (navigation) {
                navigation.navigate("Home"); // Chuyển về Home (đảm bảo tên trùng với App.js)
              }
            }}
          >
            <Text style={styles.backHomeText}>Back to home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  errorCard: { 
    width: width * 0.85, 
    backgroundColor: '#FFF', 
    borderRadius: 20, 
    padding: 25, 
    alignItems: 'center' 
  },
  closeIcon: { alignSelf: 'flex-start', marginBottom: 10 },
  errorImage: { width: 180, height: 180, marginBottom: 20 },
  errorTitle: { fontSize: 24, fontWeight: 'bold', color: '#181725', textAlign: 'center' },
  errorSubTitle: { fontSize: 16, color: '#7C7C7C', textAlign: 'center', marginTop: 10, marginBottom: 30 },
  retryBtn: { 
    backgroundColor: '#53B175', 
    width: '100%', 
    height: 67, 
    borderRadius: 19, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  retryText: { color: '#FFF', fontSize: 18, fontWeight: '600' },
  backHomeBtn: { marginTop: 20 },
  backHomeText: { fontSize: 16, fontWeight: 'bold', color: '#181725' }
});

export default ErrorModal;