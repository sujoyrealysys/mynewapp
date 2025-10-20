import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Pressable } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function NotificationBell() {
  const [visible, setVisible] = useState(false);

  return (
    <View>
        <TouchableOpacity onPress={() => setVisible(true)} style={{ marginRight: 20 }}>
            <MaterialIcons name="notifications" size={30} color="#347edfff" />
            <View style={styles.badge}>
            <Text style={styles.badgeText}>5</Text>
            </View>
        </TouchableOpacity>
        <Modal transparent={true} visible={visible} animationType="fade">
            <Pressable style={styles.overlay} onPress={() => setVisible(false)}>
                <View style={styles.popup}>
                    <Text style={styles.item}>🔔 New order received</Text>
                    <Text style={styles.item}>⚠️ Stock running low</Text>
                    <Text style={styles.item}>💰 Price updated</Text>
                </View>
            </Pressable>
        </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -4,
    top: -2,
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 4,
    minWidth: 16,
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 13,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  popup: {
    marginTop: 60,
    marginRight: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 10,
    elevation: 5,
  },
  item: {
    padding: 8,
    fontSize: 14,
  },
});
