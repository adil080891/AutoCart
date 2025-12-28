import { FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import GlobalView from '../../../components/GlobalView';
import QuestionHeader from '../../../components/QuestionHeader';
import ChatHeader from '../../../components/ChatHeader';
import { ImageBackground } from 'react-native';
import {
  appIcons,
  appImages,
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../../../services';
import MoodBadge from '../../../components/MoodBadge';

export const moods = [
  {
    id: '1',
    icon: appIcons.sad,
  },
  {
    id: '2',
    icon: appIcons.hope,
  },
  {
    id: '3',
    icon: appIcons.monoHeart,
  },
];
const FriendProfile = ({ navigation, route }) => {
  const user = route?.params?.user;

  return (
    <GlobalView>
      <ChatHeader
        onPressBack={() => navigation.goBack()}
        noHi
        noTopPadding
        title={user?.name || 'Profile'}
        isback
      />
      <ImageBackground
        source={user?.profileImage || appImages.girl1}
        style={{
          alignSelf: 'center',
          width: widthPixel(163),
          height: heightPixel(232),
          borderColor: colors.borderColorRed,
          borderWidth: 1,
          borderRadius: 20,
          overflow: 'hidden',
          justifyContent: 'flex-end',
        }}
        imageStyle={{
          borderRadius: 20,
        }}
      ></ImageBackground>
      <View
        style={{
          alignSelf: 'center',
          // backgroundColor: 'rgba(0,0,0,0.4)',
          padding: 12,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
        }}
      >
        <Text
          style={{
            color: colors.black,
            fontSize: fontPixel(16),
            fontWeight: fontFamily.appTextSemiBold,
          }}
        >
          {user?.name || 'User'}, {user?.age || 'N/A'}
        </Text>
      </View>
      <FlatList
        style={{ alignSelf: 'center', marginTop: heightPixel(20) }}
        contentContainerStyle={{ columnGap: heightPixel(20) }}
        horizontal
        scrollEnabled={false}
        data={moods}
        renderItem={({ item, index }) => <MoodBadge item={item} />}
      />
    </GlobalView>
  );
};

export default FriendProfile;

const styles = StyleSheet.create({});
