import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ScrollView,
  Divider
} from 'react-native';
import { 
  Ionicons, 
  Feather, 
  MaterialCommunityIcons, 
  SimpleLineIcons,
  FontAwesome5
} from '@expo/vector-icons';

const AccountItem = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.itemContainer} onPress={onPress}>
    <View style={styles.itemLeft}>
      {icon}
      <Text style={styles.itemLabel}>{label}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="#181725" />
  </TouchableOpacity>
);

const Account = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Image 
            source={{ uri: 'https://i.pravatar.cc/150?u=afsar' }} // Hiếu có thể thay bằng require("../assets/user.png")
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.userName}>Afsar Hossen</Text>
              <TouchableOpacity>
                <Feather name="edit-2" size={16} color="#53B175" style={{ marginLeft: 8 }} />
              </TouchableOpacity>
            </View>
            <Text style={styles.userEmail}>Imshuvo97@gmail.com</Text>
          </View>
        </View>

        <View style={styles.dividerFull} />

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          <AccountItem 
            label="Orders" 
            icon={<Feather name="shopping-bag" size={22} color="#181725" />} 
          />
          <AccountItem 
            label="My Details" 
            icon={<Feather name="info" size={22} color="#181725" />} 
          />
          <AccountItem 
            label="Delivery Address" 
            icon={<Ionicons name="location-outline" size={22} color="#181725" />} 
          />
          <AccountItem 
            label="Payment Methods" 
            icon={<MaterialCommunityIcons name="credit-card-outline" size={22} color="#181725" />} 
          />
          <AccountItem 
            label="Promo Cord" 
            icon={<Ionicons name="pricetag-outline" size={22} color="#181725" />} 
          />
          <AccountItem 
            label="Notifecations" 
            icon={<Feather name="bell" size={22} color="#181725" />} 
          />
          <AccountItem 
            label="Help" 
            icon={<Feather name="help-circle" size={22} color="#181725" />} 
          />
          <AccountItem 
            label="About" 
            icon={<Feather name="alert-circle" size={22} color="#181725" />} 
          />
        </View>

        {/* Log Out Button */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.logoutBtn} onPress={() => navigation.navigate("SignIn")}>
            <View style={styles.logoutContent}>
              <MaterialCommunityIcons name="logout" size={24} color="#53B175" />
              <Text style={styles.logoutText}>Log Out</Text>
            </View>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  profileHeader: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: 'center',
  },
  avatar: {
    width: 65,
    height: 65,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: '#E2E2E2',
  },
  profileInfo: {
    marginLeft: 20,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#181725',
  },
  userEmail: {
    fontSize: 16,
    color: '#7C7C7C',
    marginTop: 4,
  },
  dividerFull: {
    height: 1,
    backgroundColor: '#E2E2E2',
    width: '100%',
  },
  menuContainer: {
    paddingHorizontal: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E2E2',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#181725',
    marginLeft: 20,
  },
  footer: {
    padding: 20,
    marginTop: 10,
    marginBottom: 30,
  },
  logoutBtn: {
    backgroundColor: '#F2F3F2',
    height: 67,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#53B175',
    marginLeft: 15,
  },
});

export default Account;