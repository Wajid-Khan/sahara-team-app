const theme = {
  colors: {
    primary: '#395fcf',
    secondary: 'gray',
    background: '#e9eaee',
    danger: '#dc3545',
    danger: '#FF9494',
    white: '#fff',
    black: '#000',
    semiBlack: '#333',
    blue: '#395fcf',
    schedule: '#3fa9f5',
    in_progress: '#d5bc30',
    completed: '#28a745',
    cancelled: '#ff4c4c',
    rescheduled: '#ffa500',
    warning: '#fd7e14',
    teal: '#20c997',
    cyan: '#0dcaf0',
  },
  fontSizes: {
    label: 18,
    input: 17,
    title: 25,
    subTitle: 16,
    error: 15,
    btnText: 18,
    para: 16,
  },
  fontFamily: {
    light: 'Sono-Light',
    extraLight: 'Sono-ExtraLight',
    medium: 'Sono-Medium',
    regular: 'Sono-Regular',
    semiBold: 'Sono-SemiBold',
    bold: 'Sono-Bold',
    extraBold: 'Sono-ExtraBold',
  },
  other: {
    letterSpacing: 0.72,
  },
};

const background = Platform.select({
  ios: '#e9eaee',
  android: '#e9eaee',
  default: '#e9eaee',
});

const purple = Platform.select({
  ios: '#7e57c2',
  android: '#7e57c2',
  default: '#7e57c2',
});

const greenBackground = Platform.select({
  ios: '#044236',
  android: '#044236',
  default: '#044236',
});

const grayBackground = Platform.select({
  ios: 'gray',
  android: 'gray',
  default: 'gray',
});

const transparentBackground = Platform.select({
  ios: 'transparent',
  android: 'transparent',
  default: 'transparent',
});

const whiteBackground = Platform.select({
  ios: '#fff',
  android: '#fff',
  default: '#fff',
});

const dangerBackground = Platform.select({
  ios: '#dc3545',
  android: '#dc3545',
  default: '#dc3545',
});

const headerHeight = Platform.select({
  ios: 18,
  android: 16,
  default: 16,
});

export {
  theme,
  background,
  greenBackground,
  grayBackground,
  transparentBackground,
  whiteBackground,
  dangerBackground,
  headerHeight,
  purple,
};
