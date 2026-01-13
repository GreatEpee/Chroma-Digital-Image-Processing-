# Chroma

A React Native Expo application that mimics Snapchat's camera functionality with digital image processing filters. Capture or select photos and apply various predefined filters with a swipeable interface.

## Features

- **Direct Camera Access**: Opens directly to camera view with automatic permission handling
- **Seamless Permission Management**: Camera permissions are requested automatically on app launch with inline permission overlay
- **Gallery Picker**: Select photos from device gallery (works even if camera permission is denied)
- **Photo Capture**: Take photos using the capture button with front/back camera toggle
- **Filter Selection**: Swipe left/right or tap to select from 18 predefined filters
- **Real-time Filter Application**: Instant filter preview using color transformation matrices
- **Save Functionality**: Save filtered images to device gallery

## Available Filters

1. **Original** - No filter applied
2. **Vintage** - Warm, aged photo effect
3. **B&W** - Black and white conversion
4. **Sepia** - Classic sepia tone
5. **Sharpen** - Edge enhancement
6. **Contrast** - Increased contrast
7. **Bright** - Brightness boost
8. **Cool** - Cool color temperature
9. **Warm** - Warm color temperature
10. **Saturate** - Enhanced color saturation
11. **Invert** - Color inversion
12. **Contrast Stretch** - Enhanced contrast stretching
13. **Threshold (B&W)** - High-contrast black and white threshold effect
14. **Gamma Adjust** - Gamma correction for brightness adjustment
15. **Log Transform** - Logarithmic transformation for dynamic range compression
16. **Laplacian Sharpen** - Advanced sharpening using Laplacian operator
17. **High-Boost Filter** - Aggressive sharpening filter
18. **Bit-Plane Effect (Approx)** - High-contrast monochrome bit-plane slicing effect

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for Mac) or Android Emulator, or Expo Go app on your physical device

## Installation

1. Clone or navigate to the project directory:
```bash
cd Chroma
```

2. Install dependencies:
```bash
npm install
```

## Running the App

### Development Mode

Start the Expo development server:
```bash
npm start
```

This will open the Expo DevTools in your browser. You can then:
- Press `i` to open in iOS Simulator
- Press `a` to open in Android Emulator
- Scan the QR code with Expo Go app on your physical device

### Platform-Specific Commands

```bash
npm run ios      # Run on iOS
npm run android  # Run on Android
npm run web      # Run on web (limited functionality)
```

## Project Structure

```
Chroma/
├── App.js                 # Main app entry point
├── app.json              # Expo configuration
├── package.json          # Dependencies and scripts
├── babel.config.js       # Babel configuration with reanimated plugin
├── src/
│   ├── screens/
│   │   └── CameraScreen.js    # Main camera and filter screen
│   ├── components/
│   │   ├── FilterSelector.js  # Filter selection component
│   │   └── FilteredImage.js   # Image filtering component with color matrix
│   ├── utils/
│   │   ├── filters.js         # Filter definitions and matrices
│   │   └── imageUtils.js      # Image processing utilities
│   └── assets/
│       ├── gallery.png
│       ├── camera_rotation.png
│       └── save.png
└── README.md
```

## Usage

1. **Launch the App**: The app opens directly to the camera view. Camera permission is requested automatically.
2. **Grant Permission**: If camera permission is not granted, a permission overlay will appear on the camera screen. Tap "Grant Permission" to enable camera access.
3. **Gallery Access**: You can access the gallery even if camera permission is denied by tapping the gallery icon.
4. **Take a Photo**: Tap the large circular capture button at the bottom to take a photo.
5. **Select from Gallery**: Tap the gallery icon (left side) to pick a photo from your device.
6. **Toggle Camera**: Tap the camera rotation icon (top right) to switch between front and back cameras.
7. **Apply Filters**: 
   - Swipe left/right on the image to cycle through filters
   - Or tap filter names at the bottom to select a specific filter
8. **Save Image**: Tap the save button (bottom right) to save the filtered image to your gallery.
9. **Cancel**: Tap the X button (bottom left) to return to camera view.

## Permissions

The app requires the following permissions:
- **Camera**: To capture photos (requested automatically on app launch)
- **Photo Library**: To select and save images (requested when accessing gallery or saving)

Permissions are handled seamlessly:
- Camera permission is requested automatically when the app launches
- If denied, a non-intrusive overlay appears on the camera screen
- Gallery can be accessed independently of camera permission
- Media library permission is requested when needed for saving images

## Technologies Used

- **React Native**: Cross-platform mobile framework
- **Expo**: Development platform and toolchain
- **expo-camera**: Camera functionality with permission management
- **expo-image-picker**: Gallery access
- **expo-media-library**: Saving images to gallery
- **react-native-color-matrix-image-filters**: Real-time color matrix filtering
- **react-native-view-shot**: Capturing filtered images for saving
- **react-native-gesture-handler**: Swipe gesture support
- **react-native-reanimated**: Animation library for smooth interactions
- **react-native-worklets**: Worklet runtime for reanimated (required dependency)
- **@react-navigation/native**: Navigation library (installed for future use)

## Filter Implementation

Filters are implemented using 4x5 color transformation matrices. Each filter matrix transforms the RGBA values of each pixel to create the desired visual effect. The matrices are applied in real-time using `react-native-color-matrix-image-filters` for instant preview, and `react-native-view-shot` captures the filtered result when saving.

The filter system includes:
- Basic color adjustments (contrast, brightness, saturation)
- Color temperature adjustments (warm, cool)
- Artistic effects (vintage, sepia, black & white)
- Advanced image processing filters (sharpen, laplacian, high-boost)
- Mathematical transformations (gamma, log transform, threshold)

## Troubleshooting

### Camera not working
- Ensure camera permissions are granted through the permission overlay
- On physical devices, make sure you're using Expo Go or a development build
- Try closing and reopening the app if permission was just granted

### Permission overlay keeps appearing
- Grant camera permission in your device settings
- On Android, go to Settings > Apps > Chroma > Permissions > Camera
- On iOS, go to Settings > Privacy & Security > Camera > Chroma

### Filters not applying
- Check that the image was successfully loaded
- Ensure sufficient device memory
- Verify that `react-native-color-matrix-image-filters` is properly installed

### Save functionality not working
- Verify media library permissions are granted (requested automatically when saving)
- Check device storage space
- Ensure `react-native-view-shot` is properly installed

### Build errors
- Make sure all dependencies are installed: `npm install`
- For Android, rebuild the native app: `npx expo run:android`
- Clear cache if needed: `npx expo start -c`

## License

This project is created for educational purposes as part of a Digital Image Processing course.
