import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const Marker = ({ children }: any) => <View style={{ display: 'none' }}>{children}</View>;
export const Callout = ({ children }: any) => <View style={{ display: 'none' }}>{children}</View>;
export const Polygon = () => null;

export default function MapView({ children, style }: any) {
  return (
    <View style={[style, styles.webMapContainer]}>
      <iframe
        title="Mapa de Cachoeiras de Macacu"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-42.85%2C-22.65%2C-42.45%2C-22.30&layer=mapnik&marker=-22.463%2C-42.653"
        style={{ width: '100%', height: '100%', border: 0 }}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  webMapContainer: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#e2e8f0',
  },
});

