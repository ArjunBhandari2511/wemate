import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface EventDetails {
  id: string;
  eventName: string;
  eventDate: string;
  location: string;
  noOfAttendees: string;
  eventDescription: string;
  createdAt: string;
}

export default function EventDetails() {
  const params = useLocalSearchParams();
  const [eventDetails, setEventDetails] = useState<EventDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.eventId) {
      // In a real app, you would fetch event details from an API
      // For now, we'll simulate getting event details
      const mockEventDetails: EventDetails = {
        id: params.eventId as string,
        eventName: 'Tech Conference 2024',
        eventDate: '12/15/2024',
        location: 'Convention Center, Downtown',
        noOfAttendees: '156',
        eventDescription: 'Join us for the biggest tech conference of the year! This event will feature keynote speakers, workshops, networking sessions, and the latest technology demonstrations. Don\'t miss out on this incredible opportunity to connect with industry leaders and learn about cutting-edge innovations.',
        createdAt: '2024-01-15T10:30:00Z'
      };
      
      setEventDetails(mockEventDetails);
      setLoading(false);
    }
  }, [params.eventId]);

  const handleBackPress = () => {
    router.back();
  };

  const handleShareEvent = () => {
    // Handle share event logic
    console.log('Share event:', eventDetails?.id);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <LinearGradient
          colors={['#f8fafc', '#e2e8f0', '#cbd5e1']}
          style={styles.container}
        >
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading event details...</Text>
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  if (!eventDetails) {
    return (
      <SafeAreaView style={styles.container}>
        <LinearGradient
          colors={['#f8fafc', '#e2e8f0', '#cbd5e1']}
          style={styles.container}
        >
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle" size={48} color="#ef4444" />
            <Text style={styles.errorText}>Event not found</Text>
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#f8fafc', '#e2e8f0', '#cbd5e1']}
        style={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
            <Ionicons name="arrow-back" size={24} color="#6366f1" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Event Details</Text>
          <TouchableOpacity style={styles.shareButton} onPress={handleShareEvent}>
            <Ionicons name="share-outline" size={24} color="#6366f1" />
          </TouchableOpacity>
        </View>

        {/* Event Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Event Header Card */}
          <View style={styles.eventHeaderCard}>
            <LinearGradient
              colors={['rgba(99, 102, 241, 0.1)', 'rgba(99, 102, 241, 0.05)']}
              style={styles.headerGradient}
            >
              <View style={styles.eventTitleContainer}>
                <Ionicons name="calendar" size={32} color="#6366f1" />
                <Text style={styles.eventTitle}>{eventDetails.eventName}</Text>
              </View>
              
                             <View style={styles.eventCodeBadge}>
                 <Ionicons name="key" size={16} color="#6366f1" />
                 <Text style={styles.eventCodeText}>123456</Text>
               </View>
            </LinearGradient>
          </View>

                     {/* Event Images Section */}
           <View style={styles.imagesSection}>
             <Text style={styles.sectionTitle}>Event Photos</Text>
             <View style={styles.imagesGrid}>
               {[
                 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
                 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop',
                 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop',
                 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=300&fit=crop',
                 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop',
                 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop'
               ].map((imageUrl, index) => (
                 <View key={index} style={styles.imageCard}>
                   <Image
                     source={{ uri: imageUrl }}
                     style={styles.eventImage}
                     resizeMode="cover"
                   />
                 </View>
               ))}
             </View>
           </View>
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
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#6b7280',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: '#ef4444',
    marginTop: 16,
  },
  eventHeaderCard: {
    marginBottom: 20,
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
  headerGradient: {
    padding: 24,
    alignItems: 'center',
  },
  eventTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  eventTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
    marginLeft: 12,
    textAlign: 'center',
  },
  eventCodeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  eventCodeText: {
    color: '#6366f1',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  imagesSection: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imagesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  imageCard: {
    width: '48%',
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  eventImage: {
    height: 120,
    width: '100%',
    borderRadius: 12,
  },
});
