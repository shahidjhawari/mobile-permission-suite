// src/screens/SettingsScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/actions/authActions';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { getPermissions, setPermissions } from '../utils/storage';
import {
  checkPermission,
  requestCameraPermission,
  requestMicrophonePermission,
  requestGalleryPermission,
} from '../utils/permissions';
import Toast from 'react-native-toast-message';

const SettingsScreen = ({ navigation }) => {
  const [permissions, setPermissionsState] = useState({
    camera: false,
    microphone: false,
    gallery: false,
  });
  const [darkMode, setDarkMode] = useState(true);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    loadPermissions();
  }, []);

  const loadPermissions = async () => {
    const camera = await checkPermission('camera');
    const microphone = await checkPermission('microphone');
    const gallery = await checkPermission('gallery');

    setPermissionsState({
      camera,
      microphone,
      gallery,
    });
  };

  const requestPermission = async (type) => {
    let result = false;

    if (type === 'camera') {
      result = await requestCameraPermission();
    } else if (type === 'microphone') {
      result = await requestMicrophonePermission();
    } else if (type === 'gallery') {
      result = await requestGalleryPermission();
    }

    if (result) {
      setPermissionsState((prev) => ({
        ...prev,
        [type]: result,
      }));
      await setPermissions({ ...permissions, [type]: result });
      Toast.show({
        type: 'success',
        text1: 'Permission Granted',
        text2: `${type} permission has been granted`,
      });
    } else {
      Toast.show({
        type: 'error',
        text1: 'Permission Denied',
        text2: `${type} permission was denied`,
      });
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Logout',
        onPress: () => {
          dispatch(logout());
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
        },
        style: 'destructive',
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      {/* User Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.card}>
          <View style={styles.userInfo}>
            <Icon name="account-circle" size={40} color="#007AFF" />
            <View style={styles.userDetails}>
              <Text style={styles.userName}>{user?.username}</Text>
              <Text style={styles.userEmail}>{user?.email}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Permissions Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Permissions</Text>

        {/* Camera Permission */}
        <View style={styles.permissionCard}>
          <View style={styles.permissionHeader}>
            <Icon name="camera" size={20} color="#007AFF" />
            <View style={styles.permissionInfo}>
              <Text style={styles.permissionName}>Camera</Text>
              <Text style={styles.permissionStatus}>
                {permissions.camera ? 'Granted' : 'Not Granted'}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={[
              styles.permissionButton,
              permissions.camera && styles.permissionButtonGranted,
            ]}
            onPress={() => requestPermission('camera')}
          >
            <Text style={styles.permissionButtonText}>
              {permissions.camera ? 'Granted' : 'Grant'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Microphone Permission */}
        <View style={styles.permissionCard}>
          <View style={styles.permissionHeader}>
            <Icon name="microphone" size={20} color="#007AFF" />
            <View style={styles.permissionInfo}>
              <Text style={styles.permissionName}>Microphone</Text>
              <Text style={styles.permissionStatus}>
                {permissions.microphone ? 'Granted' : 'Not Granted'}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={[
              styles.permissionButton,
              permissions.microphone && styles.permissionButtonGranted,
            ]}
            onPress={() => requestPermission('microphone')}
          >
            <Text style={styles.permissionButtonText}>
              {permissions.microphone ? 'Granted' : 'Grant'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Gallery Permission */}
        <View style={styles.permissionCard}>
          <View style={styles.permissionHeader}>
            <Icon name="image" size={20} color="#007AFF" />
            <View style={styles.permissionInfo}>
              <Text style={styles.permissionName}>Gallery</Text>
              <Text style={styles.permissionStatus}>
                {permissions.gallery ? 'Granted' : 'Not Granted'}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={[
              styles.permissionButton,
              permissions.gallery && styles.permissionButtonGranted,
            ]}
            onPress={() => requestPermission('gallery')}
          >
            <Text style={styles.permissionButtonText}>
              {permissions.gallery ? 'Granted' : 'Grant'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* App Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Appearance</Text>
        <View style={styles.card}>
          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Dark Mode</Text>
              <Text style={styles.settingDescription}>Always enabled</Text>
            </View>
            <Switch value={darkMode} disabled={true} />
          </View>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.card}>
          <View style={styles.aboutItem}>
            <Text style={styles.aboutLabel}>Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
          <View style={[styles.aboutItem, { borderTopWidth: 1, borderTopColor: '#333' }]}>
            <Text style={styles.aboutLabel}>Build</Text>
            <Text style={styles.aboutValue}>100</Text>
          </View>
        </View>
      </View>

      {/* Danger Zone */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="logout" size={20} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Security Notice */}
      <View style={styles.securityNotice}>
        <Icon name="shield-check" size={16} color="#4ade80" />
        <Text style={styles.securityNoticeText}>
          This app requires explicit user permissions for all sensitive features.
          All data is encrypted and stored securely.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999',
    textTransform: 'uppercase',
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#2a2a2a',
    borderRadius: 10,
    padding: 15,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  userEmail: {
    color: '#999',
    fontSize: 12,
    marginTop: 4,
  },
  permissionCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  permissionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  permissionInfo: {
    flex: 1,
  },
  permissionName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  permissionStatus: {
    color: '#999',
    fontSize: 11,
    marginTop: 2,
  },
  permissionButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  permissionButtonGranted: {
    backgroundColor: '#4ade80',
  },
  permissionButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLabel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  settingDescription: {
    color: '#999',
    fontSize: 11,
    marginTop: 2,
  },
  aboutItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  aboutLabel: {
    color: '#999',
    fontSize: 12,
  },
  aboutValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#ef4444',
    paddingVertical: 14,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  securityNotice: {
    flexDirection: 'row',
    backgroundColor: '#164e3b',
    margin: 20,
    padding: 12,
    borderRadius: 8,
    gap: 8,
    marginBottom: 30,
  },
  securityNoticeText: {
    color: '#86efac',
    fontSize: 12,
    flex: 1,
    lineHeight: 18,
  },
});

export default SettingsScreen;
