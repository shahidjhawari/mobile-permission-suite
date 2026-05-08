// src/screens/DashboardScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { getDevices, registerDevice } from '../redux/actions/deviceActions';
import NetInfo from '@react-native-community/netinfo';
import Toast from 'react-native-toast-message';

const DashboardScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { devices, isLoading } = useSelector((state) => state.device);
  const { user } = useSelector((state) => state.auth);
  const [isOnline, setIsOnline] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Check device registration
    if (!devices.length) {
      dispatch(registerDevice());
    }
    dispatch(getDevices());

    // Monitor network status
    const subscription = NetInfo.addEventListener((state) => {
      setIsOnline(state.isConnected);
    });

    return () => subscription();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await dispatch(getDevices());
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello, {user?.username}!</Text>
          <View style={styles.statusBar}>
            <Icon
              name={isOnline ? 'wifi' : 'wifi-off'}
              size={16}
              color={isOnline ? '#4ade80' : '#ef4444'}
            />
            <Text style={[styles.status, { color: isOnline ? '#4ade80' : '#ef4444' }]}>
              {isOnline ? 'Online' : 'Offline'}
            </Text>
          </View>
        </View>

        {/* Devices Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Registered Devices</Text>

          {isLoading ? (
            <ActivityIndicator size="large" color="#007AFF" style={{ marginVertical: 20 }} />
          ) : devices.length > 0 ? (
            devices.map((device) => (
              <TouchableOpacity
                key={device._id}
                style={[styles.deviceCard, device.isOnline && styles.deviceOnline]}
                onPress={() => navigation.navigate('DeviceDetail', { device })}
              >
                <View style={styles.deviceHeader}>
                  <View>
                    <Text style={styles.deviceName}>{device.deviceName}</Text>
                    <Text style={styles.deviceModel}>{device.model}</Text>
                  </View>
                  <View
                    style={[
                      styles.statusIndicator,
                      { backgroundColor: device.isOnline ? '#4ade80' : '#ef4444' },
                    ]}
                  />
                </View>

                <View style={styles.deviceInfo}>
                  <Text style={styles.infoText}>OS: {device.osVersion}</Text>
                  <Text style={styles.infoText}>
                    Last seen: {new Date(device.lastSeen).toLocaleString()}
                  </Text>
                </View>

                <View style={styles.permissions}>
                  {device.permissions.camera && (
                    <Icon name="camera" size={16} color="#4ade80" />
                  )}
                  {device.permissions.microphone && (
                    <Icon name="microphone" size={16} color="#4ade80" />
                  )}
                  {device.permissions.gallery && (
                    <Icon name="image" size={16} color="#4ade80" />
                  )}
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <Text style={styles.noDevices}>No devices registered yet</Text>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <View style={styles.actionsGrid}>
            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('Gallery')}
            >
              <Icon name="image-multiple" size={32} color="#007AFF" />
              <Text style={styles.actionLabel}>Gallery</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('Camera')}
            >
              <Icon name="camera" size={32} color="#007AFF" />
              <Text style={styles.actionLabel}>Camera</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('Recording')}
            >
              <Icon name="microphone" size={32} color="#007AFF" />
              <Text style={styles.actionLabel}>Recording</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => navigation.navigate('Settings')}
            >
              <Icon name="cog" size={32} color="#007AFF" />
              <Text style={styles.actionLabel}>Settings</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  status: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  deviceCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#444',
  },
  deviceOnline: {
    borderLeftColor: '#4ade80',
  },
  deviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  deviceName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  deviceModel: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  statusIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  deviceInfo: {
    marginBottom: 10,
  },
  infoText: {
    fontSize: 11,
    color: '#999',
    marginBottom: 2,
  },
  permissions: {
    flexDirection: 'row',
    gap: 10,
  },
  noDevices: {
    color: '#999',
    textAlign: 'center',
    paddingVertical: 20,
    fontSize: 14,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#2a2a2a',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    marginBottom: 12,
    justifyContent: 'center',
    minHeight: 120,
  },
  actionLabel: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 10,
  },
});

export default DashboardScreen;
