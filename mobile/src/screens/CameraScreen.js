// src/screens/CameraScreen.js
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { requestCameraPermission } from '../utils/permissions';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Toast from 'react-native-toast-message';
import api from '../services/api';
import { useSelector } from 'react-redux';

const CameraScreen = () => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraType, setCameraType] = useState('back');
  const [isFlashing, setIsFlashing] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const cameraRef = useRef(null);
  const { selectedDevice } = useSelector((state) => state.device);
  const device = useCameraDevice(cameraType);

  React.useEffect(() => {
    initializeCamera();
  }, []);

  const initializeCamera = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert('Permission Denied', 'Camera access is required');
      return;
    }
    setIsCameraActive(true);
  };

  const handleCapture = async () => {
    if (!cameraRef.current || !selectedDevice) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Camera or device not ready',
      });
      return;
    }

    setIsCapturing(true);

    try {
      // Show notification about photo capture for security
      Toast.show({
        type: 'info',
        text1: 'Capturing Photo',
        text2: 'Photo capture in progress',
        duration: 2000,
      });

      const photo = await cameraRef.current.takePhoto({
        flash: isFlashing ? 'on' : 'off',
        qualityPrioritization: 'quality',
      });

      // Upload photo
      const formData = new FormData();
      formData.append('media', {
        uri: `file://${photo.path}`,
        type: 'image/jpeg',
        name: `photo_${Date.now()}.jpg`,
      });
      formData.append('type', 'image');
      formData.append('mediaType', 'camera');
      formData.append('deviceId', selectedDevice.deviceId);
      formData.append(
        'metadata',
        JSON.stringify({
          timestamp: new Date(),
          source: `${cameraType}_camera`,
        })
      );

      const response = await api.post('/media/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Photo captured and uploaded',
      });
    } catch (error) {
      console.error('Capture error:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to capture photo',
      });
    } finally {
      setIsCapturing(false);
    }
  };

  const toggleCamera = () => {
    setCameraType(cameraType === 'back' ? 'front' : 'back');
  };

  if (!device || !isCameraActive) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.text}>Initializing Camera...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={isCameraActive}
        photo={true}
      />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Camera</Text>
        <View style={styles.recordingIndicator}>
          <Icon name="circle" size={10} color="#ef4444" />
          <Text style={styles.recordingText}>RECORDING ENABLED</Text>
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => setIsFlashing(!isFlashing)}
        >
          <Icon
            name={isFlashing ? 'flash' : 'flash-off'}
            size={24}
            color="#fff"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.captureButton}
          onPress={handleCapture}
          disabled={isCapturing}
        >
          {isCapturing ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Icon name="camera" size={32} color="#fff" />
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.controlButton} onPress={toggleCamera}>
          <Icon name="camera-flip" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
    paddingTop: 40,
    zIndex: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 10,
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ef4444',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
    alignSelf: 'flex-start',
    gap: 6,
  },
  recordingText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  text: {
    color: '#fff',
    marginTop: 20,
    fontSize: 16,
  },
  controls: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 40,
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  controlButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CameraScreen;
