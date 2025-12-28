import { Alert, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import RootView from '../../../components/RootView';
import HeaderComponent from '../../../components/HeaderComponent';
import AppInput from '../../../components/AppInput';
import DropDownComponent from '../../../components/DropDownComponent';
import ImageUploadComponent from '../../../components/ImageUploadComponent';
import PriceInputComponent from '../../../components/PriceInputComponent';
import ImagePickerComponent from '../../../components/ImagePickerComponent';
import {
  appIcons,
  colors,
  heightPixel,
  routes,
  widthPixel,
} from '../../../services';
import CategoryModal from '../../../components/CategoryModal';
import Button from '../../../components/button';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import VideoStoryModal from '../../../components/VideoStoryModal';
import SubscriptionCard from '../../../components/SubscriptionCard';

const CreateAd = ({ navigation }) => {
  const [images, setImages] = useState('');
  const [stories, setStories] = useState([]);
  const [categoryModal, setCategoryModal] = useState(false);
  const [category, setCategory] = useState(null);
  const [storyVisible, setStoryVisible] = useState(false);

  const onlyVideos = React.useMemo(() => {
    if (stories.length > 0) {
      return stories?.filter(item => {
        if (item?.type) {
          return item.type.startsWith('video');
        }
      });
    }
    return [];
  }, [stories]);
  return (
    <RootView>
      <HeaderComponent
        noRight
        leftIcon={appIcons.backIcon}
        leftPress={() => navigation.goBack()}
        centerText={'Place Ad'}
      />
      <KeyboardAwareScrollView>
        <View
          style={{
            marginTop: heightPixel(20),
          }}
        >
          <DropDownComponent
            label={'Category'}
            onPress={() => setCategoryModal(true)}
            value={category?.label}
            icon={category?.icon}
          />
        </View>
        <ImagePickerComponent images={images} setImages={setImages} />
        <View style={{ marginTop: heightPixel(0) }}>
          <ImagePickerComponent
            isVideo={true}
            title={'Upload Stories'}
            images={stories}
            setImages={setStories}
          />
        </View>
        <Button
          disable={(!onlyVideos || onlyVideos.length < 1) && true}
          onPress={
            () => setStoryVisible(true)
            // navigation.navigate(routes.VideoViewer, { videos: onlyVideos })
          }
          containerStyle={{
            borderColor: colors.green,
            borderWidth: 0.5,
            //   width: widthPixel(343),
          }}
          themeColor={'white'}
          style={{
            color: colors.green,
            fontSize: 16,
            fontWeight: '500',
          }}
        >
          Preview Story
        </Button>
        <View style={{ marginTop: heightPixel(15) }}>
          <AppInput label={'Phone Number'} placeholder={'Enter Phone number'} />
        </View>
        <AppInput label={'Location'} placeholder={'Enter your location'} />
        <PriceInputComponent label={'Price'} />
        <AppInput
          multiline
          label={'Description'}
          placeholder={'Enter your description'}
        />
        <SubscriptionCard
          planName="Basic Plan"
          price="$20/month"
          features="5 Ads, Standard Support"
          usedAds={2}
          totalAds={5}
          onUpgradePress={() => console.log('Upgrade pressed')}
        />
        <Button
          onPress={() => {
            Alert.alert('Success', 'Ad Created Successfully', [
              {
                text: 'OK',
                onPress: () => navigation.navigate(routes.dashboard),
              },
            ]);
          }}
        >
          Publish Ad
        </Button>
        <View style={{ marginBottom: heightPixel(30) }}></View>
        <CategoryModal
          visible={categoryModal}
          selectedCategory={category}
          onSelect={setCategory}
          onClose={() => setCategoryModal(false)}
        />
        <VideoStoryModal
          leftPress={() => setStoryVisible(false)}
          visible={storyVisible}
          onClose={() => setStoryVisible(false)}
          videos={!onlyVideos ? [] : onlyVideos}
        />
      </KeyboardAwareScrollView>
    </RootView>
  );
};

export default CreateAd;

const styles = StyleSheet.create({});
