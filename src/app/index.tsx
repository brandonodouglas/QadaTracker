import * as Device from 'expo-device';
import { Platform, StyleSheet, TouchableOpacity, Text, Button, View} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, {useState, useEffect} from 'react';
import { AnimatedIcon } from '@/components/animated-icon';
import { HintRow } from '@/components/hint-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import DateTimePicker from '@react-native-community/datetimepicker';


function getDevMenuHint() {
  if (Platform.OS === 'web') {
    return <ThemedText type="small">use browser devtools</ThemedText>;
  }
  if (Device.isDevice) {
    return (
      <ThemedText type="small">
        shake device or press <ThemedText type="code">m</ThemedText> in terminal
      </ThemedText>
    );
  }
  const shortcut = Platform.OS === 'android' ? 'cmd+m (or ctrl+m)' : 'cmd+d';
  return (
    <ThemedText type="small">
      press <ThemedText type="code">{shortcut}</ThemedText>
    </ThemedText>
  );
}

export default function HomeScreen() {


  const [hanafi, setHanafi] = useState(false)
  // SHows which qadas are left and for what prayers
  const [fajrQada, setFajrQada] = useState(0)
  const [dhuhrQada, setDhuhrQada] = useState(0)
  const [asrQada, setAsrQada] = useState(0)
  const [magribQada, setMagribQada] = useState(0)
  const [ishaQada, setIshaQada] = useState(0)
  const [witrQada, setWitrQada] = useState(0)

  const [date, setDate] = useState(new Date());
  const [mode, setMode] = useState('date');
  const [show, setShow] = useState(false);
  const [showSalahCountInput, setShowSalahCountInput] = useState(false);

  const showMode = (currentMode) => {
    setShow(true);
    setMode(currentMode);
  };

  const showDatepicker = () => {
    showMode('date');
  };

  const showTimepicker = () => {
    showMode('time');
  };

  function showSalahCount() {
    setShowSalahCountInput(!showSalahCountInput)
    console.log(showSalahCountInput)


  }




  var today = new Date();
  var dd = String(today.getDate()).padStart(2, '0');
  var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
  var yyyy = today.getFullYear();

  today = dd + '/' + mm + '/' + yyyy;


  const qadaData = {
    data: today,
    hanafi: true,
    fajr: false,
    dhuhr: false,
    asr: false,
    magrib: false,
    isha: false,
    witr: false,
  };
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          <ThemedText type="title" style={styles.title}>
          🤲
          </ThemedText>
          <ThemedText type="title" style={styles.title}>
            QadaTracker
          </ThemedText>
        </ThemedView>

        <ThemedText type="code" style={styles.code}>
          "And seek help through patience and prayer, and indeed, it is difficult except for the humbly submissive [to Allah]."
        </ThemedText>
        <ThemedText type="code" style={styles.code}>
        - (Quran, 2:45)
        </ThemedText>
        <ThemedText type="code" style={styles.code}>
          How should we count?
        </ThemedText>

        <Button onPress={showDatepicker} title="Select reversion date" />
        <Button title="I know my count" onPress={showSalahCount}/>
        <Text>selected: {date.toLocaleString()}</Text>
        {show && (
          <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode={mode}
          is24Hour={true}
          onValueChange={(event, selectedDate) => setDate(selectedDate)}
          onDismiss={() => setShow(false)}
          />
        )}

        {showSalahCountInput && (
          <Text>salahcountinput goes here</Text>
        )}



        {Platform.OS === 'web' && <WebBadge />}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: 'red',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
});
