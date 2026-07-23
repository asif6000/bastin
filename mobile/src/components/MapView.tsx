import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import MapViewNative, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { useTheme } from 'react-native-paper';
import { AppTheme } from '../utils/theme';
import { spacing, radius } from '../theme/spacing';
import type { LocationCoords } from '../types';

interface Props {
  initialRegion?: Region;
  markers?: Array<{
    id: string;
    coordinate: LocationCoords;
    title?: string;
    description?: string;
    color?: string;
  }>;
  onRegionChange?: (region: Region) => void;
  onMarkerPress?: (id: string) => void;
  showUserLocation?: boolean;
  style?: ViewStyle;
  mapHeight?: number;
  interactive?: boolean;
}

export const MapView: React.FC<Props> = ({
  initialRegion,
  markers = [],
  onRegionChange,
  onMarkerPress,
  showUserLocation = true,
  style,
  mapHeight = 250,
  interactive = true,
}) => {
  const theme = useTheme<AppTheme>();
  const { colors } = theme;

  const defaultRegion: Region = {
    latitude: 12.9716,
    longitude: 77.5946,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  return (
    <View style={[styles.container, { height: mapHeight, borderRadius: radius.lg }, style]}>
      <MapViewNative
        provider={PROVIDER_GOOGLE}
        initialRegion={initialRegion || defaultRegion}
        onRegionChange={onRegionChange}
        showsUserLocation={showUserLocation}
        showsMyLocationButton={interactive}
        showsCompass={interactive}
        zoomEnabled={interactive}
        scrollEnabled={interactive}
        rotateEnabled={interactive}
        pitchEnabled={interactive}
        style={styles.map}
        customMapStyle={theme.dark ? darkMapStyle : []}
        userInterfaceStyle={theme.dark ? 'dark' : 'light'}
      >
        {markers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={marker.coordinate}
            title={marker.title}
            description={marker.description}
            pinColor={marker.color || colors.primary}
            onPress={() => onMarkerPress?.(marker.id)}
          />
        ))}
      </MapViewNative>
    </View>
  );
};

const darkMapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
  {
    featureType: 'administrative.locality',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#d59563' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#d59563' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#263c3f' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#6b9a76' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#38414e' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#212a37' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#9ca5b3' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#746855' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#1f2835' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#f3d19c' }],
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#2f3948' }],
  },
  {
    featureType: 'transit.station',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#d59563' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#17263c' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#515c6d' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#17263c' }],
  },
];

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
});