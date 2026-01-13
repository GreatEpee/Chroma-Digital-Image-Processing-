import * as ImageManipulator from 'expo-image-manipulator';
import * as MediaLibrary from 'expo-media-library';

export const applyFilter = async (imageUri, filterMatrix) => {
  try {
    const isIdentity = 
      filterMatrix[0] === 1 && filterMatrix[1] === 0 && filterMatrix[2] === 0 && filterMatrix[3] === 0 && filterMatrix[4] === 0 &&
      filterMatrix[5] === 0 && filterMatrix[6] === 1 && filterMatrix[7] === 0 && filterMatrix[8] === 0 && filterMatrix[9] === 0 &&
      filterMatrix[10] === 0 && filterMatrix[11] === 0 && filterMatrix[12] === 1 && filterMatrix[13] === 0 && filterMatrix[14] === 0 &&
      filterMatrix[15] === 0 && filterMatrix[16] === 0 && filterMatrix[17] === 0 && filterMatrix[18] === 1 && filterMatrix[19] === 0;
    
    if (isIdentity) {
      return imageUri;
    }

    return imageUri;
  } catch (error) {
    console.error('Filter application error:', error);
    return imageUri;
  }
};

export const saveImage = async (imageUri) => {
  try {
    const permission = await MediaLibrary.requestPermissionsAsync();
    if (!permission.granted) {
      throw new Error('Permission to access media library was denied');
    }
    const asset = await MediaLibrary.createAssetAsync(imageUri);
    return asset;
  } catch (error) {
    throw new Error(`Failed to save image: ${error.message}`);
  }
};

