import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function CreateEvent() {
  const [eventData, setEventData] = useState({
    eventName: '',
    eventDate: '',
    location: '',
    noOfAttendees: '',
    eventDescription: '',
  });

  const [datePickerVisible, setDatePickerVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleInputChange = (field: string, value: string) => {
    setEventData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleCreateEvent = async () => {
    try {
      // Validate required fields with more strict validation
      if (!eventData.eventName || !eventData.eventName.trim() || 
          !eventData.eventDate || !eventData.location || 
          !eventData.noOfAttendees || !eventData.noOfAttendees.trim()) {
        alert('Please fill in all required fields');
        return;
      }

      // Create new event object with trimmed values
      const newEvent = {
        id: Date.now(), // Use timestamp as unique ID
        eventName: eventData.eventName.trim(),
        eventDate: eventData.eventDate.trim(),
        location: eventData.location.trim(),
        noOfAttendees: eventData.noOfAttendees.trim(),
        eventDescription: eventData.eventDescription.trim(),
        createdAt: new Date().toISOString(),
      };

      // Get existing events from AsyncStorage
      const existingEventsJson = await AsyncStorage.getItem('events');
      const existingEvents = existingEventsJson ? JSON.parse(existingEventsJson) : [];

      // Filter out any existing invalid events and add new event
      const validExistingEvents = existingEvents.filter((event: any) => 
        event && 
        event.id && 
        event.eventName && 
        event.eventName.trim() !== '' &&
        event.eventDate && 
        event.location && 
        event.noOfAttendees
      );

      const updatedEvents = [...validExistingEvents, newEvent];

      // Save updated events list to AsyncStorage
      await AsyncStorage.setItem('events', JSON.stringify(updatedEvents));

      console.log('Event created successfully:', newEvent);
      
      // Navigate to events screen after creating event
      router.push('/events');
    } catch (error) {
      console.error('Error creating event:', error);
      alert('Failed to create event. Please try again.');
    }
  };

  const handleBackPress = () => {
    router.push('/dashboard');
  };

  const handleDatePress = () => {
    setDatePickerVisible(true);
  };

  const handleDateChange = (event: any, date?: Date) => {
    if (date) {
      setSelectedDate(date);
      const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });
      setEventData(prev => ({
        ...prev,
        eventDate: formattedDate
      }));
    }
  };

  const handleDateConfirm = () => {
    setDatePickerVisible(false);
  };

  const handleDateCancel = () => {
    setDatePickerVisible(false);
  };

  const renderInputField = (label: string, field: string, placeholder: string, icon: string) => (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputWrapper}>
        <Ionicons name={icon as any} size={20} color="#6366f1" style={styles.inputIcon} />
        <TextInput
          style={styles.textInput}
          placeholder={placeholder}
          placeholderTextColor="#9ca3af"
          value={eventData[field as keyof typeof eventData]}
          onChangeText={(value) => handleInputChange(field, value)}
        />
      </View>
    </View>
  );

  const renderDateField = () => (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>Event Date</Text>
      <TouchableOpacity style={styles.inputWrapper} onPress={handleDatePress}>
        <Ionicons name="calendar" size={20} color="#6366f1" style={styles.inputIcon} />
        <Text style={[styles.textInput, { color: eventData.eventDate ? '#1e293b' : '#9ca3af' }]}>
          {eventData.eventDate || 'MM/DD/YYYY'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#f8fafc', '#e2e8f0', '#cbd5e1']}
        style={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
            <Ionicons name="arrow-back" size={24} color="#6366f1" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Event</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Form */}
        <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.formCard}>
            {renderInputField('Event Name', 'eventName', 'Enter event name', 'create')}
            {renderDateField()}
            {renderInputField('Location', 'location', 'Enter event location', 'location')}
            {renderInputField('No Of Attendees', 'noOfAttendees', 'Enter number of attendees', 'people')}
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Event Description</Text>
              <View style={styles.textAreaWrapper}>
                <TextInput
                  style={styles.textArea}
                  placeholder="Enter event description..."
                  placeholderTextColor="#9ca3af"
                  multiline
                  numberOfLines={4}
                  value={eventData.eventDescription}
                  onChangeText={(value) => handleInputChange('eventDescription', value)}
                />
              </View>
            </View>
          </View>

          {/* Create Button */}
          <TouchableOpacity style={styles.createButton} onPress={handleCreateEvent}>
            <LinearGradient
              colors={['#6366f1', '#4f46e5']}
              style={styles.buttonGradient}
            >
              <Ionicons name="add-circle" size={24} color="#ffffff" />
              <Text style={styles.buttonText}>Create Event</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>

        {/* Bottom Date Picker Modal */}
        <Modal
          visible={datePickerVisible}
          transparent={true}
          animationType="slide"
        >
          <TouchableOpacity 
            style={styles.modalOverlay} 
            activeOpacity={1} 
            onPress={handleDateCancel}
          >
            <TouchableOpacity 
              style={styles.modalContent} 
              activeOpacity={1} 
              onPress={(e) => e.stopPropagation()}
            >
              <View style={styles.modalHeader}>
                <TouchableOpacity onPress={handleDateCancel}>
                  <Text style={styles.modalButton}>Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.modalTitle}>Select Date</Text>
                <TouchableOpacity onPress={handleDateConfirm}>
                  <Text style={[styles.modalButton, { color: '#6366f1' }]}>Done</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.datePickerContainer}>
                <DateTimePicker
                  value={selectedDate}
                  mode="date"
                  display="spinner"
                  onChange={handleDateChange}
                  style={styles.datePicker}
                  textColor="#1e293b"
                />
              </View>
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>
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
  placeholder: {
    width: 40,
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  formCard: {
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
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#1e293b',
  },
  textAreaWrapper: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  textArea: {
    fontSize: 16,
    color: '#1e293b',
    textAlignVertical: 'top',
    minHeight: 100,
  },
  createButton: {
    marginBottom: 30,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#6366f1',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
     modalOverlay: {
     flex: 1,
     backgroundColor: 'rgba(0, 0, 0, 0.5)',
     justifyContent: 'flex-end',
   },
   modalContent: {
     backgroundColor: '#ffffff',
     borderTopLeftRadius: 20,
     borderTopRightRadius: 20,
     paddingBottom: 20,
   },
   modalHeader: {
     flexDirection: 'row',
     justifyContent: 'space-between',
     alignItems: 'center',
     paddingHorizontal: 20,
     paddingVertical: 16,
     borderBottomWidth: 1,
     borderBottomColor: '#e5e7eb',
   },
   modalTitle: {
     fontSize: 18,
     fontWeight: '600',
     color: '#1e293b',
   },
   modalButton: {
     fontSize: 16,
     color: '#6b7280',
     fontWeight: '500',
   },
      datePickerContainer: {
     paddingTop: 20,
     paddingBottom: 20,
     alignItems: 'center',
     justifyContent: 'center',
   },
   datePicker: {
     width: '100%',
     backgroundColor: '#f9fafb',
     borderRadius: 12,
     paddingHorizontal: 16,
     paddingVertical: 12,
     borderWidth: 1,
     borderColor: '#e5e7eb',
   },
});
