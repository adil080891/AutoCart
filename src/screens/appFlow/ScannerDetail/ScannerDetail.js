import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React from 'react';
import RootView from '../../../components/RootView';
import HeaderComponent from '../../../components/HeaderComponent';
import { appIcons, widthPixel, heightPixel, colors } from '../../../services';
import Button from '../../../components/button';

const ScannerDetail = ({ navigation }) => {
  return (
    <RootView>
      {/* ===== HEADER (UNCHANGED) ===== */}
      <HeaderComponent
        leftIcon={appIcons.backIcon}
        leftPress={() => navigation.goBack()}
        noFilter
        noRight
        centerText={'EKY-105-DF'}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          {/* ================= VEHICLE OVERVIEW ================= */}
          <Section title="Vehicle Overview">
            <Row>
              <Info label="Trim Level" value="A6" />
              <Info label="Model" value="A6" />
              <Info label="Fuel Type" value="Diesel" />
            </Row>
            <Row>
              <Info label="Make" value="Audi" />
              <Info label="Year" value="2014" />
              <Info label="Transmission" value="Automatic" />
            </Row>
            <Row>
              <Info label="Trim" value="S line" />
              <Info label="Doors" value="04" />
              <Info label="Body Type" value="Saloon" />
            </Row>
            <Row>
              <Info label="Mileage" value="147,200 mi" />
              <Info label="Colour" value="Grey" />
              <Info label="Seats" value="05" />
            </Row>
          </Section>

          {/* ================= OWNERSHIP & HISTORY ================= */}
          <Section title="Ownership & History">
            <Row twoCol>
              <Info label="Current Country of Reg" value="Ireland" />
              <Info label="Imported" value="Unknown Country" />
            </Row>
            <Row twoCol>
              <Info label="Total Owner" value="03" />
              <Info label="NCT Expiry" value="Sept 2025" />
            </Row>
          </Section>

          {/* ================= RUNNING COSTS ================= */}
          <Section title="Running Costs">
            <Row twoCol>
              <Info label="Road Tax" value="200" />
              <Info label="Comb Fuel" value="44L/100KM" />
            </Row>
            <Row twoCol>
              <Info label="Rural Fuel" value="39L/100KM" />
              <Info label="Urban Fuel" value="52L/100KM" />
            </Row>
          </Section>

          {/* ================= PERFORMANCE ================= */}
          <Section title="Performance">
            <Row twoCol>
              <Info label="Engine Size" value="2.0L" />
              <Info label="0-100 KM/HR" value="8.4 secs" />
            </Row>
            <Row twoCol>
              <Info label="Power" value="190 hp" />
              <Info label="Top Speed" value="232 KM/H" />
            </Row>
            <Row twoCol>
              <Info label="Torque" value="400 NM" />
            </Row>
          </Section>

          {/* ================= SAFETY ================= */}
          <Section title="Safety">
            <Row twoCol>
              <Info label="Euro NCAP Safety" value="5/5" />
              <Info label="Adult Protection" value="91%" />
            </Row>
            <Row twoCol>
              <Info label="Child Protection" value="83%" />
              <Info label="Pedestrian Protection" value="41%" />
            </Row>
            <Row twoCol>
              <Info label="Safety Assistance" value="86%" />
            </Row>
          </Section>

          {/* ================= BUTTONS ================= */}
          <Button
            mainStyle={{ marginTop: heightPixel(24) }}
            textStyle={{ color: colors.themeSecondary }}
            outline
          >
            Publish Ad
          </Button>

          <Button
            mainStyle={{ marginTop: heightPixel(16), marginBottom: 40 }}
            containerStyle={{ borderWidth: 1, borderColor: colors.green }}
            themeColor={colors.white}
            style={{ color: colors.green }}
            onPress={() => {
              // TODO: Open Camera
            }}
          >
            Scan Again
          </Button>
        </View>
      </ScrollView>
    </RootView>
  );
};

export default ScannerDetail;

/* ================= REUSABLE COMPONENTS ================= */

const Section = ({ title, children }) => (
  <>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.card}>{children}</View>
  </>
);

const Row = ({ children, twoCol }) => (
  <View style={[styles.row, twoCol && { justifyContent: 'space-between' }]}>
    {children}
  </View>
);

const Info = ({ label, value }) => (
  <View style={styles.infoBox}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPixel(20),
    paddingTop: heightPixel(20),
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: heightPixel(16),
    marginTop: heightPixel(24),
  },

  card: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    paddingVertical: heightPixel(20),
    paddingHorizontal: widthPixel(12),
    backgroundColor: '#FFFFFF',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: heightPixel(18),
  },

  infoBox: {
    width: '33%',
    paddingHorizontal: 6,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },

  value: {
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '400',
  },
});
