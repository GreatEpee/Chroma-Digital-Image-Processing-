import React, { useEffect, useRef } from 'react';
import { Image } from 'react-native';

const ENABLE_COLOR_MATRIX = true;

let ColorMatrix = null;
let ViewShot = null;

if (ENABLE_COLOR_MATRIX) {
  try {
    const colorMatrixModule = require('react-native-color-matrix-image-filters');
    ColorMatrix = colorMatrixModule.ColorMatrix;
  } catch (e) {
    console.warn('react-native-color-matrix-image-filters not available');
  }

  try {
    ViewShot = require('react-native-view-shot').default;
  } catch (e) {
    console.warn('react-native-view-shot not available');
  }
}

const FilteredImage = ({ source, filter, style, onFiltered }) => {
  const viewShotRef = useRef(null);
  
  const isIdentity = filter && filter.matrix &&
    filter.matrix[0] === 1 && filter.matrix[1] === 0 && filter.matrix[2] === 0 && filter.matrix[3] === 0 && filter.matrix[4] === 0 &&
    filter.matrix[5] === 0 && filter.matrix[6] === 1 && filter.matrix[7] === 0 && filter.matrix[8] === 0 && filter.matrix[9] === 0 &&
    filter.matrix[10] === 0 && filter.matrix[11] === 0 && filter.matrix[12] === 1 && filter.matrix[13] === 0 && filter.matrix[14] === 0 &&
    filter.matrix[15] === 0 && filter.matrix[16] === 0 && filter.matrix[17] === 0 && filter.matrix[18] === 1 && filter.matrix[19] === 0;

  const canUseColorMatrix = ENABLE_COLOR_MATRIX && ColorMatrix && !isIdentity;
  const canUseViewShot = ViewShot && canUseColorMatrix;

  useEffect(() => {
    if (!canUseViewShot && onFiltered && source?.uri) {
      onFiltered(source.uri);
    }
  }, [source, onFiltered, canUseViewShot]);

  useEffect(() => {
    if (canUseViewShot && viewShotRef.current && filter && filter.matrix) {
      const timer = setTimeout(() => {
        viewShotRef.current?.capture().then(uri => {
          if (onFiltered) {
            onFiltered(uri);
          }
        }).catch(err => {
          console.error('Failed to capture filtered image:', err);
          if (onFiltered && source?.uri) {
            onFiltered(source.uri);
          }
        });
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [filter, onFiltered, source, canUseViewShot]);

  if (!canUseColorMatrix) {
    return <Image source={source} style={style} />;
  }

  if (!ViewShot) {
    return (
      <ColorMatrix matrix={filter.matrix}>
        <Image source={source} style={style} />
      </ColorMatrix>
    );
  }

  return (
    <ViewShot 
      ref={viewShotRef} 
      options={{ format: 'png', quality: 1 }}
      style={style}
    >
      <ColorMatrix matrix={filter.matrix}>
        <Image source={source} style={style} />
      </ColorMatrix>
    </ViewShot>
  );
};

export default FilteredImage;

