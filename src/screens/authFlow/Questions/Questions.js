import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  Alert,
} from 'react-native';
import moment from 'moment';

import QuestionsHeader from '../../../components/QuestionHeader';
import SelectionComp from '../../../components/SelectionComp';
import Button from '../../../components/button';
import { colors, heightPixel, routes } from '../../../services';
import { auth, storage } from '../../../services/config/firebaseConfig';
import MatchingService from '../../../services/matchingService';
// Import Firebase directly
import database, { push } from '@react-native-firebase/database';
// import { getMessaging } from '@react-native-firebase/messaging';
import messaging from '@react-native-firebase/messaging';
import NotificationService from '../../../services/notificationService';
import GlobalView from '../../../components/GlobalView';

const Questions = ({ navigation, route }) => {
  const { userDraft } = route.params || {};
  // userDraft: { fullName, email, password, dateOfBirth: 'YYYY-MM-DD', gender: 'male'|'female' }

  const [isIndex, setIsIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const [questionData, setQuestionData] = useState([
    {
      id: 'q1',
      question: 'Which values matter most in friendships for you?',
      data: [
        { id: 1, title: 'honesty & loyalty', selected: false },
        { id: 2, title: 'empathy & understanding', selected: false },
        { id: 3, title: 'faith & growth', selected: false },
        { id: 4, title: 'Consistency & reliability', selected: false },
        { id: 5, title: 'Humor & fun', selected: false },
      ],
    },
    {
      id: 'q2',
      question: 'What career field are you in ?',
      data: [
        { id: 1, title: 'healthcare', selected: false },
        { id: 2, title: 'creative arts', selected: false },
        { id: 3, title: 'tech', selected: false },
        { id: 4, title: 'education', selected: false },
        { id: 5, title: 'business', selected: false },
        { id: 6, title: 'hospitality', selected: false },
      ],
    },
    {
      id: 'q3',
      question:
        'Which activities or hobbies help you feel better when youre heartbroken?',
      data: [
        { id: 1, title: 'journaling', selected: false },
        { id: 2, title: 'gym', selected: false },
        { id: 3, title: 'art', selected: false },
        { id: 4, title: 'church', selected: false },
        { id: 5, title: 'travel', selected: false },
        { id: 6, title: 'Shopping', selected: false },
      ],
    },
    {
      id: 'q4',
      question: 'Which kind of encouragement feels best for you?',
      data: [
        { id: 1, title: 'journaling', selected: false },
        { id: 2, title: 'art', selected: false },
        { id: 3, title: 'church', selected: false },
        { id: 4, title: 'gym', selected: false },
      ],
    },
    {
      id: 'q5',
      question: 'What type of conversations feel most healing to you?',
      data: [
        { id: 1, title: 'Deep emotional talks', selected: false },
        { id: 2, title: 'Lighthearted, funny distractions', selected: false },
        { id: 3, title: 'Motivational & uplifting chats', selected: false },
        { id: 4, title: 'Faith/spiritual growth talks', selected: false },
      ],
    },
    {
      id: 'q6',
      question: 'What kind of friend do you want to be for someone else?',
      data: [
        { id: 1, title: 'The good listener', selected: false },
        { id: 2, title: 'The motivator', selected: false },
        { id: 3, title: 'The one who makes them laugh', selected: false },
        {
          id: 4,
          title: 'The activity buddy (lets do things together)',
          selected: false,
        },
      ],
    },
    {
      id: 'q7',
      question: 'How fast do you usually open up to new people?',
      data: [
        { id: 1, title: 'Right away — Im an open book', selected: false },
        {
          id: 2,
          title: 'Slowly — I need to build trust first',
          selected: false,
        },
        { id: 3, title: 'Depends on their vibe', selected: false },
        { id: 4, title: 'Not sure — I go with the flow', selected: false },
      ],
    },
    {
      id: 'q8',
      question: 'What stage of heartbreak are you in right now?',
      data: [
        {
          id: 1,
          title: 'Freshly heartbroken (it just happened)',
          selected: false,
        },
        { id: 2, title: 'In the process of healing', selected: false },
        { id: 3, title: 'Moving on and rediscovering myself', selected: false },
        {
          id: 4,
          title: 'Ready to grow and focus on new thing',
          selected: false,
        },
      ],
    },
  ]);

  const requireSelection = questionData[isIndex]?.data.some(x => x.selected);
  const allSelected = questionData.every(q => q.data.some(opt => opt.selected));

  const toSelectedIds = () => {
    return questionData.map(q => {
      const selectedOptions = q.data.filter(d => d.selected);
      return selectedOptions.length > 0 ? selectedOptions[0].id : null;
    });
  };

  const saveAllToFirebase = async () => {
    setSubmitting(true);
    let url = '';
    try {
      // 1) Create user
      const cred = await auth().createUserWithEmailAndPassword(
        userDraft.email,
        userDraft.password,
      );
      const user = cred.user;
      // return;
      console.log('User created:', user.uid);

      // 2) Upload profile image
      try {
        const fileUri = userDraft?.isImage?.path;
        const fileName = `images/${user.uid}.jpg`;
        console.log('Uploading file:', fileUri, 'to:', fileName);

        const reference = storage().ref(fileName);

        // Track upload state
        const task = reference.putFile(fileUri);
        task.on('state_changed', snapshot => {
          console.log(
            'Progress:',
            snapshot.bytesTransferred,
            '/',
            snapshot.totalBytes,
          );
        });

        await task;
        url = await reference.getDownloadURL();
        console.log('Image uploaded successfully. URL:', url);
      } catch (e) {
        console.log('Image upload error:', e);
        Alert.alert(
          'Error',
          'Failed to upload profile image. Please try again.',
        );
        setSubmitting(false);
        return;
      }

      // 3) Prepare user data for Realtime DB
      const getToken = await NotificationService.getToken();
      const userData = {
        displayName: userDraft.fullName,
        uid: user.uid,
        name: userDraft.fullName,
        email: userDraft.email,
        dateOfBirth: userDraft.dateOfBirth,
        profileImageUrl: url,
        gender: userDraft.gender,
        fcmToken: getToken,
        settings: {
          notifications: false,
          pushNotifications: false,
        },
        age: moment().diff(
          moment(userDraft.dateOfBirth, 'YYYY-MM-DD'),
          'years',
        ),
        createdAt: database.ServerValue.TIMESTAMP,
        updatedAt: database.ServerValue.TIMESTAMP,
      };

      console.log('Saving user data:', userData);

      // 4) Save user data to Firebase Database
      await database().ref(`users/${user.uid}`).set(userData);
      console.log('User data saved successfully');

      // 5) Update Firebase Auth user profile
      try {
        if (url) {
          await user.updateProfile({
            displayName: userDraft.fullName,
            photoURL: url,
          });

          // Reload the user to get the updated profile
          await user.reload();

          // Get the updated user object
          const updatedUser = auth().currentUser;

          console.log('Firebase Auth profile updated!');
          console.log('Display Name:', updatedUser?.displayName);
          console.log('Photo URL:', updatedUser?.photoURL);
        } else {
          console.warn(
            'No profile image URL available, updating only displayName',
          );
          await user.updateProfile({
            displayName: userDraft.fullName,
            photoURL: url,
          });
          await user.reload();
        }
      } catch (e) {
        console.error('Error updating Firebase Auth profile:', e);
        // Continue with the flow even if profile update fails
      }

      // 6) Save question answers
      const selectedIds = toSelectedIds();
      const formatted = selectedIds.map((id, index) => ({
        questionId: `q${index + 1}`,
        answerSelectedId: id,
      }));

      console.log('Saving question answers:', formatted);

      await database().ref(`questions/female/${user.uid}`).set(formatted);
      console.log('Question answers saved successfully');

      // 7) Process matches
      let matchesProcessed = false;
      try {
        const newMatches = await MatchingService.processMatchesAfterSignup(
          user.uid,
          'female',
          formatted,
        );
        console.log('New matches created:', newMatches.length);
        matchesProcessed = true;
      } catch (matchError) {
        console.error('Error processing matches:', matchError);
        // Continue even if matches fail - user account is created
        matchesProcessed = true;
      }

      // 8) Success - Navigate only after everything is complete
      if (matchesProcessed) {
        console.log('All operations completed successfully');

        Alert.alert(
          'Success!',
          'Account created successfully! Welcome to HeartBroken.',
          [
            {
              text: 'Continue',
              onPress: () => {
                navigation.reset({
                  index: 0,
                  routes: [{ name: routes.drawer }],
                });
              },
            },
          ],
          { cancelable: false },
        );
      }
    } catch (e) {
      console.log('Submit error:', e);
      let errorMessage = 'We could not complete your signup. Please try again.';

      if (e.code === 'auth/email-already-in-use') {
        errorMessage =
          'This email is already registered. Please use a different email.';
      } else if (e.code === 'auth/weak-password') {
        errorMessage = 'Password should be at least 6 characters.';
      } else if (e.code === 'auth/invalid-email') {
        errorMessage = 'Please enter a valid email address.';
      } else if (e.code === 'auth/network-request-failed') {
        errorMessage = 'Network error. Please check your internet connection.';
      }

      Alert.alert('Signup Failed', errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const handlePress = () => {
    if (!requireSelection) {
      Alert.alert(
        'Select Options',
        'Please select at least one option to continue.',
      );
      return;
    }

    if (isIndex < questionData.length - 1) {
      setIsIndex(isIndex + 1);
    } else {
      if (!allSelected) {
        Alert.alert('Incomplete', 'Please answer all questions.');
        return;
      }
      saveAllToFirebase();
    }
  };

  return (
    console.log(userDraft, 'userDraft===>'),
    (
      <GlobalView hideStatusBar>
        <View style={{ flex: 1 }}>
          <QuestionsHeader noHi title={questionData[isIndex]?.question} />

          <FlatList
            contentContainerStyle={{
              flex: 1,
              rowGap: 20,
              // marginTop: 20,
              // paddingBottom: 10,
            }}
            data={questionData[isIndex]?.data}
            keyExtractor={item => String(item.id)}
            renderItem={({ item, index }) => (
              <SelectionComp
                onPress={() => {
                  const temp = [...questionData];
                  temp[isIndex].data = temp[isIndex].data.map((opt, i) => ({
                    ...opt,
                    selected: i === index ? !opt.selected : opt.selected,
                  }));
                  setQuestionData(temp);
                }}
                item={item}
              />
            )}
          />
          <View
            style={{
              position: 'absolute',
              bottom: heightPixel(50),
              left: 0,
              right: 0,
              // paddingHorizontal: 20,
            }}
          >
            <Button
              themeColor={
                !requireSelection ? colors.placeholderColor : colors.newButton
              }
              // disabled={!requireSelection || submitting}
              onPress={handlePress}
            >
              {submitting ? (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <ActivityIndicator size="small" color="#fff" />
                  <Text style={{ marginLeft: 10, color: '#fff' }}>
                    Submitting…
                  </Text>
                </View>
              ) : isIndex < questionData.length - 1 ? (
                'NEXT'
              ) : (
                'FINISH'
              )}
            </Button>
          </View>
        </View>
      </GlobalView>
    )
  );
};

export default Questions;

const styles = StyleSheet.create({
  selectionCounter: {
    alignItems: 'center',
    paddingVertical: heightPixel(10),
    paddingHorizontal: 20,
    marginTop: heightPixel(10),
  },
  counterText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.theme,
    marginBottom: 4,
  },
  counterSubtext: {
    fontSize: 12,
    color: colors.darkGray,
    fontStyle: 'italic',
  },
});
