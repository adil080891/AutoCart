import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {
  appIcons,
  appImages,
  colors,
  fontFamily,
  fontPixel,
  heightPixel,
  widthPixel,
} from '../services';
import { FlatList } from 'react-native-gesture-handler';

const LastStreakComp = ({
  userDetail,
  image,
  title,
  userName,
  userPic,
  postTime,
  like,
  mood,
  onPressLike,
  onUserPress,
  // moods,
}) => {
  const moods = [
    { id: '2', label: 'Sad' },
    { id: '3', label: 'Hopeful' },
    { id: '4', label: 'Grateful' },
  ];
  const [selectedMood, setSelectedMood] = React.useState(null);
  return (
    <View
      style={{
        width: widthPixel(350),
        // height: heightPixel(303),

        alignSelf: 'center',
        marginTop: heightPixel(10),
      }}
    >
      {userDetail && (
        <View
          onPress={onUserPress}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: heightPixel(10),
          }}
        >
          <TouchableOpacity
            onPress={onUserPress}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            {userPic ? (
              <Image
                resizeMode="cover"
                source={userPic}
                style={{
                  width: widthPixel(40),
                  height: widthPixel(40),
                  borderRadius: widthPixel(20),
                  borderWidth: 1,
                  borderColor: colors.borderColorRed,
                }}
              />
            ) : (
              <View
                style={{
                  width: widthPixel(40),
                  height: widthPixel(40),
                  borderRadius: widthPixel(20),
                  borderWidth: 1,
                  borderColor: colors.borderColorRed,
                  backgroundColor: colors.theme,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    fontSize: fontPixel(16),
                    fontFamily: fontFamily.appTextBold,
                    color: colors.white,
                  }}
                >
                  {userName?.charAt(0)?.toUpperCase() || 'U'}
                </Text>
              </View>
            )}
            <View
              style={{
                marginLeft: widthPixel(10),
              }}
            >
              <Text
                style={{
                  fontSize: fontPixel(16),
                  fontFamily: fontFamily.appTextRegular,
                  color: colors.textPrimary,
                }}
              >
                {userName}
              </Text>
              <Text
                style={{
                  fontSize: fontPixel(10),
                  fontFamily: fontFamily.appTextRegular,
                  color: colors.textPrimary,
                }}
              >
                {postTime}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity>
            <Image
              style={{
                width: widthPixel(15),
                height: heightPixel(4),
              }}
              source={appIcons.option}
            />
          </TouchableOpacity>
          {/* </View> */}
        </View>
      )}
      {image ? (
        <Image
          source={image}
          style={{
            borderRadius: widthPixel(10),
            borderWidth: 1,
            borderColor: colors.borderColorRed,
            width: widthPixel(350),
            height: heightPixel(303),
          }}
        />
      ) : (
        <View
          style={{
            borderRadius: widthPixel(10),
            borderWidth: 1,
            borderColor: colors.borderColorRed,
            width: widthPixel(350),
            height: heightPixel(303),
            backgroundColor: colors.lightGray,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              fontSize: fontPixel(16),
              fontFamily: fontFamily.appTextMedium,
              color: colors.gray,
              textAlign: 'center',
            }}
          >
            No image uploaded
          </Text>
        </View>
      )}
      {like && (
        <TouchableOpacity
          style={{
            marginTop: heightPixel(10),
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Image
            resizeMode="contain"
            source={appIcons.like}
            style={{
              width: widthPixel(24),
              height: heightPixel(24),
            }}
          />
          <Text
            style={{
              marginLeft: widthPixel(10),
              fontFamily: fontFamily.appTextBold,
              color: colors.textPrimary,
              fontSize: fontPixel(15),
            }}
          >
            Like
          </Text>
        </TouchableOpacity>
      )}
      {mood && (
        <View style={{ marginTop: heightPixel(10) }}>
          <FlatList
            style={{ alignSelf: 'center' }}
            data={moods}
            horizontal
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => setSelectedMood(item.id)}
                style={{
                  paddingHorizontal: widthPixel(18),
                  paddingVertical: heightPixel(8),
                  borderRadius: widthPixel(20),
                  backgroundColor:
                    selectedMood === item.id
                      ? colors.borderColorRed
                      : colors.moodDisable,
                  marginRight: widthPixel(10),
                  // borderWidth: 1,
                  // borderColor: selectedMood === item.id ? '#F1B2DE' : '#E2DDD8',
                }}
              >
                <Text
                  style={{
                    color:
                      selectedMood === item.id
                        ? colors.white
                        : colors.textPrimary,
                    fontFamily: fontFamily.appTextRegular,
                    fontSize: fontPixel(13),
                  }}
                >
                  {item.label}
                </Text>
              </Pressable>
            )}
          />
        </View>
      )}

      <Text
        style={{
          fontSize: fontPixel(16),
          fontFamily: fontFamily.appTextBold,
          color: colors.black,
          marginVertical: heightPixel(10),
        }}
      >
        {title || 'Your Last Streak'}
      </Text>
    </View>
  );
};

export default LastStreakComp;

const styles = StyleSheet.create({});
