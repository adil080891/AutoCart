import React from 'react';
import RootView from '../../../components/RootView';
import HeaderComponent from '../../../components/HeaderComponent';
import AdComponent from '../../../components/AdComponent';
import { appIcons, heightPixel, routes } from '../../../services';
import { FlatList } from 'react-native';

const Dashboard = ({ navigation }) => {
  const dummyAds = [
    {
      id: '1',
      user: {
        name: 'Frances Swann',
        image: appIcons.user001,
        verified: true,
      },
      createdAt: new Date(),
      sellerType: 'Trade Seller',
      images: [
        appIcons.samplePic5,
        appIcons.samplePic3,
        appIcons.samplePic4,
        appIcons.samplePic5,
      ],
      title: 'BMW 520 M Sport',
      location: '2614 Sweetwood Drive, Arvada, CO 80002',
      views: 20,
      likes: 10,
      shares: 237,
      description:
        'Luxury sedan with excellent handling and premium interior finish.',
      price: '20,000',
      installment: 430,
    },

    {
      id: '2',
      user: {
        name: 'Michael Brown',
        image: appIcons.user001,
        verified: false,
      },
      createdAt: new Date(Date.now() - 3600 * 1000),
      sellerType: 'Private Seller',
      images: [
        appIcons.samplePic5,
        appIcons.samplePic3,
        appIcons.samplePic4,
        appIcons.samplePic5,
      ],
      title: 'Audi A6 Quattro',
      location: '1120 Sunset Blvd, Los Angeles, CA 90026',
      views: 35,
      likes: 18,
      shares: 120,
      description:
        'Smooth drive with quattro all-wheel system and modern infotainment.',
      price: '24,500',
      installment: 520,
    },

    {
      id: '3',
      user: {
        name: 'Sarah Johnson',
        image: appIcons.user001,
        verified: true,
      },
      createdAt: new Date(Date.now() - 7200 * 1000),
      sellerType: 'Trade Seller',
      images: [
        appIcons.samplePic5,
        appIcons.samplePic3,
        appIcons.samplePic4,
        appIcons.samplePic5,
      ],
      title: 'Mercedes-Benz C300',
      location: '845 Pine Street, Seattle, WA 98101',
      views: 48,
      likes: 26,
      shares: 310,
      description:
        'Comfort meets performance with elegant design and safety features.',
      price: '27,800',
      installment: 610,
    },

    {
      id: '4',
      user: {
        name: 'Daniel Cooper',
        image: appIcons.user001,
        verified: false,
      },
      createdAt: new Date(Date.now() - 10800 * 1000),
      sellerType: 'Private Seller',
      images: [
        appIcons.samplePic5,
        appIcons.samplePic3,
        appIcons.samplePic4,
        appIcons.samplePic5,
      ],
      title: 'Tesla Model 3 Long Range',
      location: '390 Market Street, San Francisco, CA 94111',
      views: 72,
      likes: 44,
      shares: 520,
      description:
        'Electric performance with long range and advanced autopilot features.',
      price: '39,900',
      installment: 780,
    },
  ];

  return (
    <RootView>
      <HeaderComponent
        onPlaceAdPress={() => navigation.navigate(routes.createAd)}
        // onPlaceAdPress={() => console.log(routes.createAd)}
      />
      <FlatList
        style={{
          marginBottom: heightPixel(80),
        }}
        data={dummyAds}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <AdComponent
            onPress={() =>
              navigation.navigate(routes.carDetail, { item: item })
            }
            onPressImage={() =>
              navigation.navigate(routes.imageViewer, {
                images: item?.images,
                startIndex: 0,
              })
            }
            ad={item}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </RootView>
  );
};

export default Dashboard;
