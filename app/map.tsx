import { Image, Platform, StyleSheet, Text, View } from "react-native";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useFocusEffect } from "expo-router";

import { getAllPhotos } from "../database/repositories/photosRepository";

import { Photo } from "../types/Photos";

let MapView: any;
let Marker: any;
let Callout: any;

if (Platform.OS !== "web") {
  const Maps = require("react-native-maps");

  MapView = Maps.default;

  Marker = Maps.Marker;

  Callout = Maps.Callout;
}

const FALLBACK_LATITUDE = -23.55052;
const FALLBACK_LONGITUDE = -46.633308;

export default function MapScreen() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [initialRegion, setInitialRegion] = useState({
    latitude: FALLBACK_LATITUDE,
    longitude: FALLBACK_LONGITUDE,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (photos.length > 0 && mapRef.current) {
      mapRef.current.animateToRegion(initialRegion, 1000);
    }
  }, [initialRegion, photos.length]);

  useFocusEffect(
    useCallback(() => {
      loadPhotos();
    }, []),
  );

  async function loadPhotos() {
    try {
      const result = await getAllPhotos();

      setPhotos(result);

      setInitialRegion({
        latitude: result.length > 0 ? result[0].latitude : FALLBACK_LATITUDE,
        longitude: result.length > 0 ? result[0].longitude : FALLBACK_LONGITUDE,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });
    } catch (error) {
      console.log(error);
    }
  }

  const groupedPhotos = useMemo(() => {
    const groups: Record<
      string,
      {
        coordinate: {
          latitude: number;
          longitude: number;
        };
        photos: Photo[];
      }
    > = {};

    photos.forEach((photo) => {
      const key = `${photo.latitude.toFixed(6)}|${photo.longitude.toFixed(6)}`;

      if (!groups[key]) {
        groups[key] = {
          coordinate: {
            latitude: photo.latitude,
            longitude: photo.longitude,
          },
          photos: [photo],
        };
      } else {
        groups[key].photos.push(photo);
      }
    });

    return Object.values(groups);
  }, [photos]);

  if (Platform.OS === "web") {
    return (
      <View style={styles.webContainer}>
        <Text style={styles.webText}>
          O mapa funciona apenas no dispositivo mobile.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView ref={mapRef} style={styles.map} initialRegion={initialRegion}>
        {groupedPhotos.map((group, index) => (
          <Marker
            key={`${group.coordinate.latitude}-${group.coordinate.longitude}-${index}`}
            coordinate={group.coordinate}
          >
            <Callout>
              <View style={styles.calloutContainer}>
                {group.photos.length === 1 ? (
                  <>
                    <Image
                      source={{
                        uri: group.photos[0].image_uri,
                      }}
                      style={styles.calloutImage}
                    />

                    <Text style={styles.calloutTitle}>
                      {group.photos[0].title}
                    </Text>
                  </>
                ) : (
                  <>
                    <Text style={styles.calloutTitle}>
                      {group.photos.length} fotos neste local
                    </Text>

                    <View style={styles.calloutThumbs}>
                      {group.photos.slice(0, 3).map((photo) => (
                        <Image
                          key={photo.id}
                          source={{ uri: photo.image_uri }}
                          style={styles.calloutThumb}
                        />
                      ))}
                    </View>

                    {group.photos.map((photo) => (
                      <Text key={photo.id} style={styles.calloutItem}>
                        • {photo.title}
                      </Text>
                    ))}
                  </>
                )}
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  map: {
    flex: 1,
  },

  webContainer: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",

    padding: 24,
  },

  webText: {
    fontSize: 18,

    textAlign: "center",
  },

  calloutContainer: {
    width: 220,

    backgroundColor: "#FFF",

    borderRadius: 12,

    overflow: "hidden",
  },

  calloutImage: {
    width: "100%",

    height: 120,
  },

  calloutTitle: {
    padding: 12,

    fontWeight: "700",

    textAlign: "center",

    fontSize: 16,
  },

  calloutThumbs: {
    flexDirection: "row",

    justifyContent: "center",

    paddingHorizontal: 8,

    marginBottom: 8,
  },

  calloutThumb: {
    width: 60,

    height: 60,

    borderRadius: 8,

    marginHorizontal: 4,
  },

  calloutItem: {
    paddingHorizontal: 12,

    paddingVertical: 2,

    fontSize: 13,
  },
});
