// src/screens/GalleryScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Alert,
  Modal,
  Dimensions,
} from 'react-native';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import { requestGalleryPermission } from '../utils/permissions';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Toast from 'react-native-toast-message';
import api from '../services/api';
import { useSelector } from 'react-redux';

const GalleryScreen = () => {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isUploadingAll, setIsUploadingAll] = useState(false);
  const { selectedDevice } = useSelector((state) => state.device);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    setIsLoading(true);
    try {
      const hasPermission = await requestGalleryPermission();
      if (!hasPermission) {
        Alert.alert('Permission Denied', 'Gallery access is required');
        setIsLoading(false);
        return;
      }

      // Get photos from gallery
      const result = await CameraRoll.getPhotos({
        first: 50,
        assetType: 'Photos',
      });

      setPhotos(result.edges);
    } catch (error) {
      console.error('Error loading gallery:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to load gallery',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const uploadMedia = async (photo) => {
    if (!selectedDevice) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'No device selected',
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append('media', {
        uri: photo.node.image.uri,
        type: 'image/jpeg',
        name: photo.node.image.filename || `photo_${Date.now()}.jpg`,
      });
      formData.append('type', 'image');
      formData.append('mediaType', 'gallery');
      formData.append('deviceId', selectedDevice.deviceId);
      formData.append(
        'metadata',
        JSON.stringify({
          timestamp: new Date(photo.node.timestamp * 1000),
          source: 'gallery',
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
        text2: 'Media uploaded successfully',
      });
    } catch (error) {
      console.error('Upload error:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to upload media',
      });
    }
  };

  const uploadAllPhotos = async () => {
    if (!selectedDevice) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'No device selected',
      });
      return;
    }

    setIsUploadingAll(true);
    let uploaded = 0;

    for (const photo of photos) {
      try {
        await uploadMedia(photo);
        uploaded++;
      } catch (error) {
        console.error('Error uploading:', error);
      }
    }

    setIsUploadingAll(false);
    Toast.show({
      type: 'success',
      text1: 'Complete',
      text2: `Uploaded ${uploaded} photos`,
    });
  };

  const renderPhoto = ({ item }) => (
    <TouchableOpacity
      style={styles.photoContainer}
      onPress={() => setSelectedPhoto(item)}
    >
      <Image
        source={{ uri: item.node.image.uri }}
        style={styles.photo}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Gallery</Text>
        <TouchableOpacity
          style={styles.uploadAllBtn}
          onPress={uploadAllPhotos}
          disabled={isUploadingAll || photos.length === 0}
        >
          {isUploadingAll ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <Icon name="cloud-upload" size={16} color="#fff" />
              <Text style={styles.uploadAllText}>Upload All</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={photos}
          renderItem={renderPhoto}
          keyExtractor={(item, index) => index.toString()}
          numColumns={3}
          scrollEnabled={true}
        />
      )}

      {/* Photo Preview Modal */}
      <Modal visible={!!selectedPhoto} transparent={true} animationType="fade">
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => setSelectedPhoto(null)}
          >
            <Icon name="close" size={24} color="#fff" />
          </TouchableOpacity>

          {selectedPhoto && (
            <>
              <Image
                source={{ uri: selectedPhoto.node.image.uri }}
                style={styles.largeImage}
                resizeMode="contain"
              />
              <TouchableOpacity
                style={styles.uploadBtn}
                onPress={() => {
                  uploadMedia(selectedPhoto);
                  setSelectedPhoto(null);
                }}
              >
                <Icon name="cloud-upload" size={20} color="#fff" />
                <Text style={styles.uploadBtnText}>Upload to Server</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  uploadAllBtn: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    gap: 6,
  },
  uploadAllText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  photoContainer: {
    flex: 1,
    margin: 2,
    height: Dimensions.get('window').width / 3 - 6,
  },
  photo: {
    flex: 1,
    borderRadius: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  closeBtn: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 10,
  },
  largeImage: {
    width: Dimensions.get('window').width - 40,
    height: Dimensions.get('window').height / 2,
    borderRadius: 10,
  },
  uploadBtn: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    gap: 10,
  },
  uploadBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default GalleryScreen;
