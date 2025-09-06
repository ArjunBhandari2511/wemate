import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalAttendees: 0,
    totalPhotos: 0
  });
  const [loading, setLoading] = useState(true);

  // Load and calculate stats from events data
  const loadStats = async () => {
    try {
      const eventsJson = await AsyncStorage.getItem('events');
      if (eventsJson) {
        const storedEvents = JSON.parse(eventsJson);
        // Filter out empty or invalid events (same logic as events.tsx)
        const validEvents = storedEvents.filter((event: any) => 
          event && 
          event.id && 
          event.eventName && 
          event.eventName.trim() !== '' &&
          event.eventDate && 
          event.location && 
          event.noOfAttendees
        );

        const totalEvents = validEvents.length;
        const totalAttendees = validEvents.reduce((sum: number, event: any) => {
          const attendees = parseInt(event.noOfAttendees) || 0;
          return sum + attendees;
        }, 0);
        
        // For now, we'll set photos to 0 since we don't have photo functionality yet
        const totalPhotos = 0;


        
        setStats({
          totalEvents,
          totalAttendees,
          totalPhotos
        });
      } else {
        console.log('No events found in AsyncStorage');
        setStats({ totalEvents: 0, totalAttendees: 0, totalPhotos: 0 });
      }
    } catch (error) {
      console.error('Error loading stats:', error);
      setStats({ totalEvents: 0, totalAttendees: 0, totalPhotos: 0 });
    } finally {
      setLoading(false);
    }
  };

  // Load stats on component mount
  React.useEffect(() => {
    loadStats();
  }, []);

  // Refresh stats when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadStats();
    }, [])
  );

  const renderStatsTab = (icon: string, value: string, label: string, color: string, onPress?: () => void) => (
    <TouchableOpacity 
      style={styles.statsTab} 
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.tabIconContainer}>
        <Ionicons name={icon as any} size={24} color={color} />
      </View>
      <View style={styles.tabContent}>
        <Text style={styles.tabValue}>{value}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderActionButton = (icon: string, title: string, onPress: () => void) => (
    <TouchableOpacity style={styles.actionButton} onPress={onPress}>
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
        style={styles.buttonGradient}
      >
        <Ionicons name={icon as any} size={32} color="#6366f1" />
        <Text style={styles.buttonText}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  const handleCreateEvent = () => {
    router.push('/create-event');
  };

  const handleJoinEvent = () => {
    router.push('/join-event');
  };

  const handleMyPhotos = () => {
    // Handle my photos navigation
    console.log('My Photos pressed');
  };

  const handleTotalEventsPress = () => {
    router.push('/events');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#f8fafc', '#e2e8f0', '#cbd5e1']}
        style={styles.container}
      >
        {/* Header with Welcome Text and User Icon */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back!</Text>
            <Text style={styles.userName}>Alex Johnson</Text>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <Ionicons name="person-circle" size={40} color="#6366f1" />
          </TouchableOpacity>
        </View>

        {/* Stats Tabs */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.statsTabsContainer}>
            {renderStatsTab('calendar', loading ? '...' : stats.totalEvents.toString(), 'Total Events', '#6366f1', handleTotalEventsPress)}
            {renderStatsTab('people', loading ? '...' : stats.totalAttendees.toString(), 'Total Attendees', '#10b981')}
            {renderStatsTab('camera', loading ? '...' : stats.totalPhotos.toString(), 'Total Photos', '#f59e0b')}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {renderActionButton('add-circle', 'Create an Event', handleCreateEvent)}
            {renderActionButton('people', 'Join an Event', handleJoinEvent)}
            {renderActionButton('images', 'My Photos', handleMyPhotos)}
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  greeting: {
    fontSize: 16,
    color: '#64748b',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  profileButton: {
    padding: 5,
  },
  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 0,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  statsTabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  statsTab: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  tabIconContainer: {
    marginBottom: 8,
    padding: 8,
    borderRadius: 10,
    backgroundColor: '#f8fafc',
  },
  tabContent: {
    alignItems: 'center',
  },
  tabValue: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1e293b',
    textAlign: 'center',
  },
  actionsSection: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  actionsGrid: {
    gap: 20,
  },
  actionButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonGradient: {
    padding: 25,
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
  },
  buttonText: {
    color: '#1e293b',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
    textAlign: 'center',
  },
});
