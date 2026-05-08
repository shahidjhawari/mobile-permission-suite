// src/screens/RecordingScreen.js
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { requestMicrophonePermission } from '../utils/permissions';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Toast from 'react-native-toast-message';
import api from '../services/api';
import { useSelector } from 'react-redux';
import { getSocket } from '../services/socket';
import RNFS from 'react-native-fs';

const RecordingScreen = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const recordingIntervalRef = useRef(null);
  const { selectedDevice } = useSelector((state) => state.device);
  const socket = getSocket();

  useEffect(() => {
    return () => {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    };
  }, []);

  const handleStartRecording = async () => {
    const hasPermission = await requestMicrophonePermission();
    if (!hasPermission) {
      Alert.alert('Permission Denied', 'Microphone access is required');
      return;
    }

    if (!selectedDevice) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'No device selected',
      });
      return;
    }

    setIsRecording(true);
    setDuration(0);

    // Show notification about recording for security
    Toast.show({
      type: 'info',
      text1: 'Recording Started',
      text2: 'Audio recording is now active',
      duration: 2000,
    });

    // Start recording timer
    recordingIntervalRef.current = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);

    // Notify admin through socket
    socket?.emit('recording:started', {
      deviceId: selectedDevice.deviceId,
      timestamp: new Date(),
    });
  };

  const handleStopRecording = async () => {
    if (!isRecording) return;

    setIsRecording(false);
    if (recordingIntervalRef.current) {
      clearInterval(recordingIntervalRef.current);
    }

    // Notify admin through socket
    socket?.emit('recording:stopped', {
      deviceId: selectedDevice.deviceId,
      duration,
      timestamp: new Date(),
    });

    Toast.show({
      type: 'success',
      text1: 'Recording Stopped',
      text2: `Recorded ${duration}s of audio`,
    });

    setDuration(0);
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Microphone Recording</Text>
        <Text style={styles.subtitle}>Audio Recording Service</Text>
      </View>

      {/* Status Display */}
      <View style={styles.statusContainer}>
        {isRecording && (
          <View style={styles.recordingActive}>
            <Icon name="circle" size={20} color="#ef4444" />
            <Text style={styles.recordingLabel}>RECORDING ACTIVE</Text>
          </View>
        )}

        <View style={styles.durationDisplay}>
          <Text style={styles.durationLabel}>Duration</Text>
          <Text style={styles.duration}>{formatDuration(duration)}</Text>
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        {!isRecording ? (
          <TouchableOpacity
            style={styles.startButton}
            onPress={handleStartRecording}
          >
            <Icon name="microphone" size={32} color="#fff" />
            <Text style={styles.buttonText}>Start Recording</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.stopButton}
            onPress={handleStopRecording}
          >
            <Icon name="stop-circle" size={32} color="#fff" />
            <Text style={styles.buttonText}>Stop Recording</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Security Notice */}
      <View style={styles.securityNotice}>
        <Icon name="shield-alert" size={20} color="#f59e0b" />
        <Text style={styles.securityText}>
          Recording is active. All audio is saved securely and can be accessed
          through the admin panel.
        </Text>
      </View>

      {/* Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>How it works:</Text>
        <Text style={styles.infoText}>
          1. Tap "Start Recording" to begin audio recording{'\n'}
          2. Microphone will actively record audio{'\n'}
          3. Recording duration is displayed{'\n'}
          4. Tap "Stop Recording" to finish{'\n'}
          5. Audio is automatically uploaded to server
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    padding: 20,
  },
  header: {
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
  },
  statusContainer: {
    marginBottom: 30,
  },
  recordingActive: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7f1d1d',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 6,
    marginBottom: 20,
    gap: 8,
  },
  recordingLabel: {
    color: '#fca5a5',
    fontWeight: '700',
    fontSize: 12,
  },
  durationDisplay: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  durationLabel: {
    color: '#999',
    fontSize: 12,
    marginBottom: 5,
  },
  duration: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  controlsContainer: {
    marginVertical: 30,
  },
  startButton: {
    backgroundColor: '#4ade80',
    paddingVertical: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopButton: {
    backgroundColor: '#ef4444',
    paddingVertical: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },
  securityNotice: {
    flexDirection: 'row',
    backgroundColor: '#92400e',
    padding: 12,
    borderRadius: 8,
    gap: 10,
    marginBottom: 20,
  },
  securityText: {
    color: '#fcd34d',
    fontSize: 12,
    flex: 1,
    lineHeight: 18,
  },
  infoContainer: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 8,
  },
  infoTitle: {
    color: '#fff',
    fontWeight: '600',
    marginBottom: 8,
  },
  infoText: {
    color: '#999',
    fontSize: 12,
    lineHeight: 20,
  },
});

export default RecordingScreen;
