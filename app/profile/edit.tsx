import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Image, Modal, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useUser } from '../../contexts/UserContext';
import { setUserProfile } from '../../utils/firebase-crud';

// Branch options
const BRANCH_OPTIONS = [
  'Computer Science',
  'Information Technology',
  'Artificial Intelligence',
  'Electronic Communication',
  'Mechatronics Engineering',
  'Mechanical Engineering',
  'Electrical Engineering',
  'Civil Engineering',
  'Industrial and Production Engineering'
];

// Year options
const YEAR_OPTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year'
];

// Semester options
const SEMESTER_OPTIONS = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8'
];

export default function EditProfile() {
  const { userInfo, updateUserInfo, updateProfileImage } = useUser();
  const [localUserInfo, setLocalUserInfo] = useState(userInfo);
  const [profileImage, setProfileImage] = useState<string | null>(userInfo.profileImage || null);
  const [showBranchDropdown, setShowBranchDropdown] = useState(false);
  const [showYearDropdown, setShowYearDropdown] = useState(false);
  const [showSemesterDropdown, setShowSemesterDropdown] = useState(false);

  const requestMediaLibraryPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Sorry, we need camera roll permissions to make this work!',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  };

  const requestCameraPermission = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Sorry, we need camera permissions to make this work!',
        [{ text: 'OK' }]
      );
      return false;
    }
    return true;
  };

  const showImagePickerOptions = () => {
    Alert.alert(
      'Select Photo',
      'Choose how you want to add a photo',
      [
        {
          text: 'Camera',
          onPress: () => pickImageFromCamera(),
        },
        {
          text: 'Photo Library',
          onPress: () => pickImageFromLibrary(),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  const pickImageFromLibrary = async () => {
    const hasPermission = await requestMediaLibraryPermission();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const pickImageFromCamera = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) return;

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setProfileImage(result.assets[0].uri);
    }
  };

  useEffect(() => {
    // On first load, if no onboarded flag, force fill
    (async () => {
      const onboarded = await AsyncStorage.getItem('isOnboarded');
      if (!onboarded) {
        // no-op: we are already on edit screen
      }
    })();
  }, []);

  const handleSave = async () => {
    try {
      // Update the global user context with the local changes
      updateUserInfo(localUserInfo);
      if (profileImage !== userInfo.profileImage) {
        updateProfileImage(profileImage);
      }

      const uid = localUserInfo.studentId || localUserInfo.email || 'anonymous';
      await setUserProfile({
        uid,
        name: localUserInfo.name,
        email: localUserInfo.email,
        phone: localUserInfo.phone,
        department: localUserInfo.department,
        studentId: localUserInfo.studentId,
        year: localUserInfo.year,
        semester: localUserInfo.semester,
        role: localUserInfo.role,
        profileImage: profileImage || null,
      });

      await AsyncStorage.setItem('userProfile', JSON.stringify({
        ...localUserInfo,
        profileImage: profileImage || null,
      }));
      await AsyncStorage.setItem('isOnboarded', 'true');

      Alert.alert('Success', 'Profile updated successfully!', [
        { text: 'OK', onPress: () => router.replace('/(tabs)') }
      ]);
    } catch (e) {
      Alert.alert('Error', 'Failed to save profile. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Edit Profile</Text>
          <Text style={styles.headerSubtitle}>Update your personal information</Text>
        </View>

        {/* Profile Picture Section */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              {profileImage ? (
                <Image source={{ uri: profileImage }} style={styles.profileImage} />
              ) : (
                <Ionicons name="person" size={50} color="#ffffff" />
              )}
            </View>
            <TouchableOpacity style={styles.changePhotoButton} onPress={showImagePickerOptions}>
              <Ionicons name="camera" size={20} color="#007AFF" />
              <Text style={styles.changePhotoText}>Change Photo</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Form Fields */}
        <View style={styles.formSection}>
          {/* Personal Information */}
          <View style={styles.sectionHeader}>
            <Ionicons name="person-outline" size={20} color="#007AFF" />
            <Text style={styles.sectionTitle}>Personal Information</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="person" size={20} color="#666666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={localUserInfo.name}
                onChangeText={(text) => setLocalUserInfo({ ...localUserInfo, name: text })}
                placeholder="Enter your full name"
                placeholderTextColor="#999999"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="mail" size={20} color="#666666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={localUserInfo.email}
                onChangeText={(text) => setLocalUserInfo({ ...localUserInfo, email: text })}
                placeholder="Enter your email"
                placeholderTextColor="#999999"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="call" size={20} color="#666666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={localUserInfo.phone}
                onChangeText={(text) => setLocalUserInfo({ ...localUserInfo, phone: text })}
                placeholder="Enter your phone number"
                placeholderTextColor="#999999"
                keyboardType="phone-pad"
              />
            </View>
          </View>

          {/* Academic Information */}
          <View style={styles.sectionHeader}>
            <Ionicons name="school-outline" size={20} color="#007AFF" />
            <Text style={styles.sectionTitle}>Academic Information</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Student ID</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="card" size={20} color="#666666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={localUserInfo.studentId}
                onChangeText={(text) => setLocalUserInfo({ ...localUserInfo, studentId: text })}
                placeholder="Enter your student ID"
                placeholderTextColor="#999999"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Branch</Text>
            <TouchableOpacity 
              style={styles.dropdownContainer}
              onPress={() => setShowBranchDropdown(true)}
            >
              <Ionicons name="business" size={20} color="#666666" style={styles.inputIcon} />
              <Text style={[
                styles.dropdownText,
                { color: localUserInfo.department ? '#ffffff' : '#999999' }
              ]}>
                {localUserInfo.department || 'Select your branch'}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#666666" />
            </TouchableOpacity>
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, styles.halfWidth]}>
              <Text style={styles.label}>Year</Text>
              <TouchableOpacity 
                style={styles.dropdownContainer}
                onPress={() => setShowYearDropdown(true)}
              >
                <Ionicons name="calendar" size={20} color="#666666" style={styles.inputIcon} />
                <Text style={[
                  styles.dropdownText,
                  { color: localUserInfo.year ? '#ffffff' : '#999999' }
                ]}>
                  {localUserInfo.year || 'Select year'}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#666666" />
              </TouchableOpacity>
            </View>

            <View style={[styles.inputGroup, styles.halfWidth]}>
              <Text style={styles.label}>Semester</Text>
              <TouchableOpacity 
                style={styles.dropdownContainer}
                onPress={() => setShowSemesterDropdown(true)}
              >
                <Ionicons name="library" size={20} color="#666666" style={styles.inputIcon} />
                <Text style={[
                  styles.dropdownText,
                  { color: localUserInfo.semester ? '#ffffff' : '#999999' }
                ]}>
                  {localUserInfo.semester || 'Select semester'}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#666666" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Ionicons name="checkmark" size={24} color="#ffffff" />
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Branch Selection Modal */}
      <Modal
        visible={showBranchDropdown}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowBranchDropdown(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Your Branch</Text>
              <TouchableOpacity 
                onPress={() => setShowBranchDropdown(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color="#ffffff" />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.optionsContainer}>
              {BRANCH_OPTIONS.map((branch, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.optionItem,
                    localUserInfo.department === branch && styles.selectedOption
                  ]}
                  onPress={() => {
                    setLocalUserInfo({ ...localUserInfo, department: branch });
                    setShowBranchDropdown(false);
                  }}
                >
                  <Text style={[
                    styles.optionText,
                    localUserInfo.department === branch && styles.selectedOptionText
                  ]}>
                    {branch}
                  </Text>
                  {localUserInfo.department === branch && (
                    <Ionicons name="checkmark" size={20} color="#007AFF" />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
                 </View>
       </Modal>

       {/* Year Selection Modal */}
       <Modal
         visible={showYearDropdown}
         transparent={true}
         animationType="slide"
         onRequestClose={() => setShowYearDropdown(false)}
       >
         <View style={styles.modalOverlay}>
           <View style={styles.modalContent}>
             <View style={styles.modalHeader}>
               <Text style={styles.modalTitle}>Select Your Year</Text>
               <TouchableOpacity 
                 onPress={() => setShowYearDropdown(false)}
                 style={styles.closeButton}
               >
                 <Ionicons name="close" size={24} color="#ffffff" />
               </TouchableOpacity>
             </View>
             
             <ScrollView style={styles.optionsContainer}>
               {YEAR_OPTIONS.map((year, index) => (
                 <TouchableOpacity
                   key={index}
                   style={[
                     styles.optionItem,
                     localUserInfo.year === year && styles.selectedOption
                   ]}
                   onPress={() => {
                     setLocalUserInfo({ ...localUserInfo, year: year });
                     setShowYearDropdown(false);
                   }}
                 >
                   <Text style={[
                     styles.optionText,
                     localUserInfo.year === year && styles.selectedOptionText
                   ]}>
                     {year}
                   </Text>
                   {localUserInfo.year === year && (
                     <Ionicons name="checkmark" size={20} color="#007AFF" />
                   )}
                 </TouchableOpacity>
               ))}
             </ScrollView>
           </View>
         </View>
       </Modal>

       {/* Semester Selection Modal */}
       <Modal
         visible={showSemesterDropdown}
         transparent={true}
         animationType="slide"
         onRequestClose={() => setShowSemesterDropdown(false)}
       >
         <View style={styles.modalOverlay}>
           <View style={styles.modalContent}>
             <View style={styles.modalHeader}>
               <Text style={styles.modalTitle}>Select Your Semester</Text>
               <TouchableOpacity 
                 onPress={() => setShowSemesterDropdown(false)}
                 style={styles.closeButton}
               >
                 <Ionicons name="close" size={24} color="#ffffff" />
               </TouchableOpacity>
             </View>
             
             <ScrollView style={styles.optionsContainer}>
               {SEMESTER_OPTIONS.map((semester, index) => (
                 <TouchableOpacity
                   key={index}
                   style={[
                     styles.optionItem,
                     localUserInfo.semester === semester && styles.selectedOption
                   ]}
                   onPress={() => {
                     setLocalUserInfo({ ...localUserInfo, semester: semester });
                     setShowSemesterDropdown(false);
                   }}
                 >
                   <Text style={[
                     styles.optionText,
                     localUserInfo.semester === semester && styles.selectedOptionText
                   ]}>
                     Semester {semester}
                   </Text>
                   {localUserInfo.semester === semester && (
                     <Ionicons name="checkmark" size={20} color="#007AFF" />
                   )}
                 </TouchableOpacity>
               ))}
             </ScrollView>
           </View>
         </View>
       </Modal>
     </SafeAreaView>
   );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#999999',
    textAlign: 'center',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 30,
    marginBottom: 20,
  },
  avatarContainer: {
    alignItems: 'center',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#007AFF',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
  },
  changePhotoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#333333',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  changePhotoText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  formSection: {
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 10,
  },
  inputGroup: {
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333333',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#444444',
    paddingHorizontal: 16,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
    color: '#ffffff',
  },
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333333',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#444444',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  dropdownText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    width: '90%',
    maxHeight: '70%',
    borderWidth: 1,
    borderColor: '#333333',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  closeButton: {
    padding: 4,
  },
  optionsContainer: {
    maxHeight: 400,
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  selectedOption: {
    backgroundColor: '#007AFF20',
  },
  optionText: {
    fontSize: 16,
    color: '#ffffff',
    flex: 1,
  },
  selectedOptionText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    shadowColor: '#007AFF',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
}); 