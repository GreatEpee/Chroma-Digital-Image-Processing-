import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  Dimensions,
  PanResponder
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import { FILTER_LIST } from '../utils/filters';
import { applyFilter, saveImage } from '../utils/imageUtils';
import FilterSelector from '../components/FilterSelector';
import FilteredImage from '../components/FilteredImage';
import GalleryIcon from '../assets/gallery.png';
import CameraRotationIcon from '../assets/camera_rotation.png';
import SaveIcon from '../assets/save.png';

const { width, height } = Dimensions.get('window');

const CameraScreen = () => {
  const [facing, setFacing] = useState('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [mediaLibraryPermission, setMediaLibraryPermission] = useState(null);
  const [imageUri, setImageUri] = useState(null);
  const [filteredImageUri, setFilteredImageUri] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState(FILTER_LIST[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const cameraRef = useRef(null);
  const stateRef = useRef({ imageUri, selectedFilter, isProcessing });
  
  React.useEffect(() => {
    (async () => {
      if (!permission) {
        return;
      }
      if (!permission.granted && permission.canAskAgain !== false) {
        await requestPermission();
      }
    })();
  }, [permission]);
  
  React.useEffect(() => {
    (async () => {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      setMediaLibraryPermission(status === 'granted');
    })();
  }, []);
  
  React.useEffect(() => {
    stateRef.current = { imageUri, selectedFilter, isProcessing };
  }, [imageUri, selectedFilter, isProcessing]);

  const handleFilterSelect = async (filter) => {
    if (!stateRef.current.imageUri || stateRef.current.isProcessing) return;
    
    setSelectedFilter(filter);
    
    if (filter === FILTER_LIST[0]) {
      setFilteredImageUri(stateRef.current.imageUri);
      return;
    }

    setIsProcessing(false);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderRelease: (evt, gestureState) => {
        const { imageUri: currentImageUri, selectedFilter: currentFilter } = stateRef.current;
        if (currentImageUri && Math.abs(gestureState.dx) > 50) {
          const currentIndex = FILTER_LIST.findIndex(f => f === currentFilter);
          if (gestureState.dx > 0 && currentIndex > 0) {
            handleFilterSelect(FILTER_LIST[currentIndex - 1]);
          } else if (gestureState.dx < 0 && currentIndex < FILTER_LIST.length - 1) {
            handleFilterSelect(FILTER_LIST[currentIndex + 1]);
          }
        }
      }
    })
  ).current;

  const pickImageFromGallery = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant permission to access your photo library.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1
      });

      if (!result.canceled && result.assets[0]) {
        setImageUri(result.assets[0].uri);
        setFilteredImageUri(result.assets[0].uri);
        setSelectedFilter(FILTER_LIST[0]);
      }
    } catch (error) {
      console.error('Gallery picker error:', error);
      Alert.alert('Error', 'Failed to pick image from gallery');
    }
  };

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({
          quality: 1,
          base64: false
        });
        setImageUri(photo.uri);
        setFilteredImageUri(photo.uri);
        setSelectedFilter(FILTER_LIST[0]);
      } catch (error) {
        Alert.alert('Error', 'Failed to take picture');
      }
    }
  };

  const handleSave = async () => {
    if (!filteredImageUri && !imageUri) {
      Alert.alert('Error', 'No image to save');
      return;
    }

    const imageToSave = filteredImageUri || imageUri;

    if (!mediaLibraryPermission) {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant permission to save images to your gallery.');
        return;
      }
      setMediaLibraryPermission(true);
    }

    setIsSaving(true);
    try {
      console.log('Attempting to save image:', imageToSave);
      await saveImage(imageToSave);
      Alert.alert('Success', 'Image saved to gallery!');
    } catch (error) {
      console.error('Save error details:', error);
      console.error('Error stack:', error.stack);
      Alert.alert('Error', error.message || 'Failed to save image. Please check console for details.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setImageUri(null);
    setFilteredImageUri(null);
    setSelectedFilter(FILTER_LIST[0]);
  };

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  return (
    <View style={styles.container}>
      {!imageUri ? (
        <View style={styles.cameraContainer}>
          {permission?.granted ? (
            <CameraView
              ref={cameraRef}
              style={styles.camera}
              facing={facing}
            >
              <View style={styles.topBar}>
                <View style={styles.placeholder} />
                <View style={styles.topRight}>
                  <TouchableOpacity style={styles.iconButton} onPress={toggleCameraFacing}>
                    <Image source={CameraRotationIcon} style={styles.iconImage} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.bottomBar}>
                <TouchableOpacity style={styles.galleryButton} onPress={pickImageFromGallery}>
                  <Image source={GalleryIcon} style={styles.iconImage2} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
                  <View style={styles.captureButtonInner} />
                </TouchableOpacity>
                <View style={styles.placeholder} />
              </View>
            </CameraView>
          ) : (
            <View style={styles.camera}>
              <View style={styles.topBar}>
                <View style={styles.placeholder} /> 
                <View style={styles.topRight}>
                  <TouchableOpacity style={styles.iconButton} onPress={toggleCameraFacing}>
                    <Image source={CameraRotationIcon} style={styles.iconImage} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.bottomBar}>
                <TouchableOpacity style={styles.galleryButton} onPress={pickImageFromGallery}>
                  <Image source={GalleryIcon} style={styles.iconImage2} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
                  <View style={styles.captureButtonInner} />
                </TouchableOpacity>
                <View style={styles.placeholder} />
              </View>
            </View>
          )}
          
          {permission && !permission.granted && (
            <View style={styles.permissionOverlay} pointerEvents="box-none">
              <View style={styles.permissionContent}>
                <Text style={styles.permissionMessage}>Camera permission is required</Text>
                <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
                  <Text style={styles.permissionButtonText}>Grant Permission</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      ) : (
        <View style={styles.imageContainer} {...panResponder.panHandlers}>
          {isProcessing ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#FFFFFF" />
            </View>
          ) : (
            <FilteredImage 
              source={{ uri: imageUri }} 
              filter={selectedFilter}
              style={styles.image}
              onFiltered={(uri) => setFilteredImageUri(uri)}
            />
          )}
          
          <FilterSelector
            filters={FILTER_LIST}
            selectedFilter={selectedFilter}
            onFilterSelect={handleFilterSelect}
          />

          <View style={styles.actionBar}>
            <TouchableOpacity style={styles.actionButton} onPress={handleReset}>
              <Text style={styles.actionButtonText}>✕</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSave}
              disabled={isSaving}
            >
              {isSaving ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <Image source={SaveIcon} style={styles.iconImage3} />
              )}
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000'
  },
  cameraContainer: {
    flex: 1,
    position: 'relative'
  },
  camera: {
    flex: 1
  },
  permissionOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    pointerEvents: 'box-none'
  },
  permissionContent: {
    alignItems: 'center',
    pointerEvents: 'auto'
  },
  permissionMessage: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20
  },
  permissionButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8
  },
  permissionButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '600'
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20
  },
  topRight: {
    flexDirection: 'row'
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconImage: {
    marginTop: 20,
    width: 40,
    height: 40,
    resizeMode: 'contain'
  },
  iconImage2: {
    marginTop: 20,
    width: 60,
    height: 60,
    resizeMode: 'contain'
  },
  iconImage3: {
    marginTop: 30,
    width: 60,
    height: 95,
    resizeMode: 'cover'
  },
  iconText: {
    fontSize: 24
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 20
  },
  galleryButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center'
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent'
  },
  captureButtonInner: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FFFFFF'
  },
  placeholder: {
    width: 50,
    height: 50
  },
  imageContainer: {
    flex: 1,
    backgroundColor: '#000000'
  },
  image: {
    width: width,
    height: height,
    resizeMode: 'contain'
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000'
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    paddingBottom: 40,
    paddingTop: 20
  },
  actionButton: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginRight: 10,
    width: 60,
    height: 60,
  },
  saveButton: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  actionButtonText: {
    marginTop: 5,
    fontSize: 32, 
    color: '#FFFFFF',
  },
});

export default CameraScreen;

