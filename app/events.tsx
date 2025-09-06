import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// Empty array for initial load - no mock data
const defaultEvents: any[] = [];

export default function Events() {
  const [events, setEvents] = useState(defaultEvents);
  const [filteredEvents, setFilteredEvents] = useState(defaultEvents);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Load events from AsyncStorage on component mount
  useEffect(() => {
    loadEvents();
  }, []);

  // Load events from AsyncStorage
  const loadEvents = async () => {
    try {
      const eventsJson = await AsyncStorage.getItem('events');
      if (eventsJson) {
        const storedEvents = JSON.parse(eventsJson);
        // Filter out empty or invalid events
        const validEvents = storedEvents.filter((event: any) => 
          event && 
          event.id && 
          event.eventName && 
          event.eventName.trim() !== '' &&
          event.eventDate && 
          event.location && 
          event.noOfAttendees
        );
        setEvents(validEvents);
        setFilteredEvents(validEvents);
      } else {
        // If no stored events, show empty array
        setEvents([]);
        setFilteredEvents([]);
      }
    } catch (error) {
      console.error('Error loading events:', error);
      // Fallback to empty array if there's an error
      setEvents([]);
      setFilteredEvents([]);
    } finally {
      setLoading(false);
    }
  };

  // Utility function to clear all events (for testing)
  const clearAllEvents = async () => {
    try {
      await AsyncStorage.removeItem('events');
      setEvents([]);
      console.log('All events cleared');
    } catch (error) {
      console.error('Error clearing events:', error);
    }
  };

  // Utility function to clean up invalid events
  const cleanupInvalidEvents = async () => {
    try {
      const eventsJson = await AsyncStorage.getItem('events');
      if (eventsJson) {
        const storedEvents = JSON.parse(eventsJson);
        // Filter out empty or invalid events
        const validEvents = storedEvents.filter((event: any) => 
          event && 
          event.id && 
          event.eventName && 
          event.eventName.trim() !== '' &&
          event.eventDate && 
          event.location && 
          event.noOfAttendees
        );
        // Save only valid events back to storage
        await AsyncStorage.setItem('events', JSON.stringify(validEvents));
        setEvents(validEvents);
        console.log('Invalid events cleaned up');
      }
    } catch (error) {
      console.error('Error cleaning up events:', error);
    }
  };

  // Search functionality
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredEvents(events);
    } else {
      const filtered = events.filter((event: any) =>
        event.eventName.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredEvents(filtered);
    }
  };

  // Refresh events when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadEvents();
    }, [])
  );

  const renderEventCard = (event: any) => (
    <TouchableOpacity 
      key={event.id} 
      style={styles.eventCard}
      onPress={() => router.push(`/event-details?eventId=${event.id}`)}
    >
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.9)', 'rgba(255, 255, 255, 0.8)']}
        style={styles.eventGradient}
      >
        <View style={styles.eventContent}>
          <View style={styles.eventLeft}>
            {/* Event Name at the top */}
            <Text style={styles.eventName}>{event.eventName}</Text>
            
            {/* Date below Event Name */}
            <View style={styles.eventInfo}>
              <Ionicons name="calendar" size={16} color="#6366f1" />
              <Text style={styles.eventText}>{event.eventDate}</Text>
            </View>
            
            {/* Location below Date */}
            <View style={styles.eventInfo}>
              <Ionicons name="location" size={16} color="#6366f1" />
              <Text style={styles.eventText}>{event.location}</Text>
            </View>
          </View>
          
          {/* Attendees No on the right */}
          <View style={styles.eventRight}>
            <View style={styles.attendeesContainer}>
              <Ionicons name="people" size={20} color="#6366f1" />
              <Text style={styles.attendeesText}>{event.noOfAttendees}</Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderSearchBar = () => (
    <View style={styles.searchContainer}>
      <View style={styles.searchWrapper}>
        <Ionicons name="search" size={20} color="#9ca3af" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search events by name..."
          placeholderTextColor="#9ca3af"
          value={searchQuery}
          onChangeText={handleSearch}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => handleSearch('')} style={styles.clearButton}>
            <Ionicons name="close-circle" size={20} color="#9ca3af" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#f8fafc', '#e2e8f0', '#cbd5e1']}
        style={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => {
              router.back();
            }}
          >
            <Ionicons name="arrow-back" size={24} color="#6366f1" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Events</Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => router.push('/create-event')}
          >
            <Ionicons name="add" size={24} color="#6366f1" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        {renderSearchBar()}

        {/* Events List */}
        <ScrollView style={styles.eventsList} showsVerticalScrollIndicator={false}>
          {loading ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Loading events...</Text>
            </View>
          ) : filteredEvents.length > 0 ? (
            filteredEvents.map(renderEventCard)
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons name="calendar-outline" size={48} color="#9ca3af" />
              <Text style={styles.emptyText}>No events found</Text>
              <Text style={styles.emptySubtext}>Create your first event to get started</Text>
            </View>
          )}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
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
    paddingVertical: 20,
    position: 'relative',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1e293b',
  },
  clearButton: {
    marginLeft: 8,
    padding: 4,
  },
  eventsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#6b7280',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 8,
    textAlign: 'center',
  },
  eventCard: {
    marginBottom: 16,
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
  eventGradient: {
    padding: 20,
  },
  eventContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  eventLeft: {
    flex: 1,
    marginRight: 16,
  },
  eventRight: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 12,
  },
  eventInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  eventText: {
    color: '#374151',
    marginLeft: 8,
    fontSize: 14,
  },
  attendeesContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderRadius: 12,
    padding: 12,
    minWidth: 60,
  },
  attendeesText: {
    color: '#6366f1',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
