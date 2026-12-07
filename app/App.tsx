import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';

type Coordenadas = { latitud: number; longitud: number };

export default function App() {
  const [ubicacion, setUbicacion] = useState<Coordenadas | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  async function buscarMiUbicacion() {
    setCargando(true);
    setError(null);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Necesitamos permiso de ubicación para mostrar paraderos cercanos.');
        return;
      }
      const posicion = await Location.getCurrentPositionAsync({});
      setUbicacion({
        latitud: posicion.coords.latitude,
        longitud: posicion.coords.longitude,
      });
    } catch {
      setError('No pudimos obtener tu ubicación. Intenta de nuevo.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>UbiYA</Text>
      <Text style={styles.subtitulo}>Rutas y paraderos de transporte público cerca de ti</Text>

      <Pressable style={styles.boton} onPress={buscarMiUbicacion} disabled={cargando}>
        {cargando ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.textoBoton}>¿Dónde estoy?</Text>
        )}
      </Pressable>

      {ubicacion && (
        <Text style={styles.resultado}>
          Latitud: {ubicacion.latitud.toFixed(5)}{'\n'}
          Longitud: {ubicacion.longitud.toFixed(5)}
        </Text>
      )}
      {error && <Text style={styles.error}>{error}</Text>}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#0B6E4F',
  },
  subtitulo: {
    fontSize: 16,
    color: '#444',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  boton: {
    backgroundColor: '#0B6E4F',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    minWidth: 180,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultado: {
    marginTop: 24,
    fontSize: 16,
    textAlign: 'center',
  },
  error: {
    marginTop: 24,
    color: '#B00020',
    textAlign: 'center',
  },
});
