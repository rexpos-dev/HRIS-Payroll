import { Slot } from 'expo-router';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

export default function RootLayout() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  return (
    <View style={styles.container}>
      {isDesktop && <Sidebar />}
      <View style={styles.main}>
        <Header />
        <View style={styles.content}>
          <Slot />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#f5f7fa',
  },
  main: {
    flex: 1,
    flexDirection: 'column',
  },
  content: {
    flex: 1,
    overflow: 'hidden',
  },
});
