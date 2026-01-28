import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  ScrollView,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { theme } from '../../theme/theme';
import { Transformation } from './types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.82;
const CARD_SPACING = theme.spacing.md;
const IMAGE_HEIGHT = 280;
const STAR_COLOR = '#C9A962';

const transformations: Transformation[] = [
  {
    id: '1',
    name: 'Sarah K.',
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=85&auto=format&fit=crop',
    rating: 5,
    beforeAfter: '−24 kg · 7 months',
    duration: '7 Months',
    quote: 'Finally found a plan I could stick to. The app kept me accountable.',
  },
  {
    id: '2',
    name: 'Marcus T.',
    image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=85&auto=format&fit=crop',
    rating: 5,
    beforeAfter: '+12 kg lean · 5 months',
    duration: '5 Months',
    quote: 'Clear macros and simple logging. No guesswork, just results.',
  },
  {
    id: '3',
    name: 'Priya M.',
    image:
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800&q=85&auto=format&fit=crop',
    rating: 5,
    beforeAfter: '−18 kg · 6 months',
    duration: '6 Months',
    quote: 'Meal logging felt easy. My energy and confidence have never been better.',
  },
];

export const TransformationCardsSlide: React.FC = () => {
  const renderCard = ({ item }: { item: Transformation }) => (
    <View style={styles.card}>
      <View style={styles.imageWrap}>
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.beforeAfter}</Text>
        </View>
      </View>
      <View style={styles.body}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
          <View style={styles.ratingRow}>
            {[...Array(item.rating)].map((_, i) => (
              <Text key={i} style={styles.star}>
                ★
              </Text>
            ))}
            <Text style={styles.ratingNum}>{item.rating}.0</Text>
          </View>
        </View>
        <Text style={styles.quote}>"{item.quote}"</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Our Transformations</Text>
        <View style={styles.carouselWrap}>
          <FlatList
            data={transformations}
            renderItem={renderCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.flatListContent}
            snapToInterval={CARD_WIDTH + CARD_SPACING}
            decelerationRate="fast"
            snapToAlignment="center"
          />
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Text style={styles.footerQuote}>
          "Your body can do it. It's your mind you need to convince."
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width,
    flex: 1,
  },
  scroll: {
    flex: 1,
    minHeight: 200,
  },
  scrollContent: {
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: theme.colors.black,
    letterSpacing: -0.5,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  carouselWrap: {
    height: IMAGE_HEIGHT + 140,
  },
  flatListContent: {
    paddingHorizontal: (width - CARD_WIDTH) / 2,
  },
  card: {
    width: CARD_WIDTH,
    marginRight: CARD_SPACING,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  imageWrap: {
    width: '100%',
    height: IMAGE_HEIGHT,
    backgroundColor: theme.colors.gray.light,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    bottom: theme.spacing.sm,
    left: theme.spacing.md,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: theme.spacing.sm + 2,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.white,
    letterSpacing: 0.5,
  },
  body: {
    padding: theme.spacing.lg,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: theme.colors.black,
    letterSpacing: -0.3,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    fontSize: 14,
    color: STAR_COLOR,
    marginRight: 2,
  },
  ratingNum: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.gray.dark,
    marginLeft: theme.spacing.xs,
  },
  quote: {
    fontSize: 14,
    fontWeight: '400',
    color: theme.colors.gray.dark,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  footer: {
    paddingHorizontal: theme.spacing.lg + 8,
    paddingTop: 2,
    paddingBottom: theme.spacing.md,
  },
  footerQuote: {
    fontSize: 13,
    fontWeight: '400',
    color: theme.colors.gray.dark,
    textAlign: 'center',
    lineHeight: 20,
    fontStyle: 'italic',
  },
});
