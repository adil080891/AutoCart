import { Alert, Image, StyleSheet, Text, View, Animated } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import RootView from '../../../components/RootView';
import HeaderComponent from '../../../components/HeaderComponent';
import {
  appIcons,
  colors,
  fontPixel,
  heightPixel,
  routes,
  widthPixel,
} from '../../../services';
import Button from '../../../components/button';
import {
  Camera,
  CameraDevice,
  useCameraDevice,
  useCameraDevices,
} from 'react-native-vision-camera';
import { requestCameraPermission } from '../../../services/helpingMethods';
import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');
const SCAN_BOX_SIZE = width * 0.75;
const ScanScreen = ({ navigation }) => {
  const scanLineAnim = useRef(new Animated.Value(0)).current;
  const cameraRef = useRef(null);
  const [isCamera, setCamera] = useState(false);
  const devices = useCameraDevice('back');
  console.log(devices);
  //   const device = devices?.front;
  //   const device = 'back';
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanLineAnim, {
          toValue: SCAN_BOX_SIZE - 10,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scanLineAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);
  useEffect(() => {
    requestCameraPermission();
  });
  const closeCamera = () => {
    setCamera(true);
    setTimeout(() => {
      setCamera(false);
      Alert.alert('The Register Number found!', '', [
        {
          text: 'OK',
          onPress: () => navigation.navigate(routes.ScannerDetail),
        },
      ]);
    }, 2000);
  };

  return (
    <RootView>
      {isCamera ? (
        <View style={styles.container2}>
          {/* ===== CAMERA ===== */}
          <Camera
            ref={cameraRef}
            style={StyleSheet.absoluteFill}
            device={devices}
            isActive={true}
          />

          {/* ===== DARK OVERLAY ===== */}
          <View style={styles.overlay} />

          {/* ===== SCAN AREA ===== */}
          <View style={styles.scanArea}>
            {/* Corner Borders */}
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />

            {/* Animated Scan Line */}
            <Animated.View
              style={[
                styles.scanLine,
                {
                  transform: [{ translateY: scanLineAnim }],
                },
              ]}
            />
          </View>

          {/* ===== HELP TEXT ===== */}
          <Text style={styles.helpText}>
            Align the number plate inside the frame
          </Text>
        </View>
      ) : (
        <>
          <HeaderComponent noFilter noLeft noRight centerText={'Reg Scanner'} />
          <View style={styles.container}>
            {/* IMAGE */}
            <Image
              source={appIcons?.ScanLogo}
              style={styles.image}
              resizeMode="contain"
            />

            {/* TEXT */}
            <Text style={styles.description}>
              This option allows you to check your vehicle details before
              purchasing
            </Text>

            {/* PRIMARY BUTTON */}

            {/* SECONDARY BUTTON */}
            <Button
              mainStyle={{ marginTop: heightPixel(20) }}
              //   containerStyle={styles.secondaryBtn}
              textStyle={{ color: colors.themeSecondary }}
              outline
              onPress={() => {
                closeCamera();
                // TODO: Navigate to manual ad
              }}
            >
              Open Camera
            </Button>
            <Button
              mainStyle={{ marginTop: heightPixel(20) }}
              containerStyle={{ borderWidth: 1, borderColor: colors.green }}
              themeColor={colors.white}
              style={{ color: colors.green }}
              onPress={() => {
                // TODO: Open Camera
              }}
            >
              Place Ad Manually
            </Button>
          </View>
        </>
      )}
    </RootView>
  );
};

export default ScanScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: widthPixel(24),
    paddingTop: heightPixel(40),
  },

  image: {
    width: widthPixel(260),
    height: heightPixel(260),
    marginBottom: heightPixel(30),
  },

  description: {
    textAlign: 'center',
    fontSize: fontPixel(14),
    color: '#9CA3AF',
    lineHeight: fontPixel(20),
    marginBottom: heightPixel(40),
    paddingHorizontal: widthPixel(10),
  },

  primaryBtn: {
    width: '100%',
    marginBottom: heightPixel(16),
  },

  secondaryBtn: {
    width: '100%',
  },
  container2: {
    flex: 1,
    backgroundColor: '#000',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  scanArea: {
    position: 'absolute',
    top: height / 2 - SCAN_BOX_SIZE / 2,
    left: width / 2 - SCAN_BOX_SIZE / 2,
    width: SCAN_BOX_SIZE,
    height: SCAN_BOX_SIZE,
    borderRadius: 16,
    backgroundColor: 'transparent',
  },

  scanLine: {
    position: 'absolute',
    width: '100%',
    height: 2,
    backgroundColor: '#22C55E',
  },

  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#22C55E',
  },

  topLeft: {
    top: 0,
    left: 0,
    borderLeftWidth: 3,
    borderTopWidth: 3,
  },

  topRight: {
    top: 0,
    right: 0,
    borderRightWidth: 3,
    borderTopWidth: 3,
  },

  bottomLeft: {
    bottom: 0,
    left: 0,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
  },

  bottomRight: {
    bottom: 0,
    right: 0,
    borderRightWidth: 3,
    borderBottomWidth: 3,
  },

  helpText: {
    position: 'absolute',
    bottom: 80,
    alignSelf: 'center',
    color: '#FFFFFF',
    fontSize: 14,
    opacity: 0.9,
  },
});
