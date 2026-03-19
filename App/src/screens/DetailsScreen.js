import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  TouchableOpacity,
  StatusBar,
} from "react-native";

const formatINR = (amount) =>
  "₹" + amount.toLocaleString("en-IN", { maximumFractionDigits: 0 });

const formatFullDate = (date) =>
  date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const formatFullTime = (date) =>
  date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

function StatRow({ label, value, highlight, color }) {
  return (
    <View style={[styles.statRow, highlight && styles.statRowHighlight]}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, color ? { color } : null]}>{value}</Text>
    </View>
  );
}

export default function DetailsScreen({ route, navigation }) {
  const { metalData } = route.params;
  const accentColor = metalData.color || "#F59E0B";
  const isPositive = metalData.change_pct >= 0;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleHero = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 70,
        friction: 11,
        useNativeDriver: true,
      }),
      Animated.spring(scaleHero, {
        toValue: 1,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const changeAmt = metalData.price - metalData.prev_close;
  const changeAmtStr =
    (changeAmt >= 0 ? "+" : "") + formatINR(Math.abs(changeAmt));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0F1E" />

      {/* Custom back header */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backArrow}>←</Text>
          <Text style={styles.backText}>Markets</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero card */}
        <Animated.View
          style={[
            styles.heroCard,
            { borderColor: accentColor + "33" },
            { opacity: fadeAnim, transform: [{ scale: scaleHero }] },
          ]}
        >
          <View style={styles.heroTop}>
            <Text style={[styles.heroIcon, { color: accentColor }]}>
              {metalData.icon}
            </Text>
            <View>
              <Text style={styles.heroName}>{metalData.name}</Text>
              <Text style={styles.heroUnit}>{metalData.unit}</Text>
            </View>
          </View>

          <Text style={[styles.heroPrice, { color: accentColor }]}>
            {formatINR(metalData.price)}
          </Text>

          <View style={styles.heroChangeRow}>
            <View
              style={[
                styles.changeBadge,
                {
                  backgroundColor: isPositive
                    ? "rgba(34,197,94,0.15)"
                    : "rgba(239,68,68,0.15)",
                },
              ]}
            >
              <Text
                style={[
                  styles.changePct,
                  { color: isPositive ? "#22C55E" : "#EF4444" },
                ]}
              >
                {isPositive ? "▲" : "▼"} {Math.abs(metalData.change_pct).toFixed(2)}%
              </Text>
            </View>
            <Text
              style={[
                styles.changeAmt,
                { color: isPositive ? "#22C55E" : "#EF4444" },
              ]}
            >
              {changeAmtStr} today
            </Text>
          </View>
        </Animated.View>

        {/* Price stats */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>PRICE DETAILS</Text>
          <View style={styles.statsCard}>
            <StatRow
              label="Current Price"
              value={formatINR(metalData.price)}
              highlight
              color={accentColor}
            />
            <StatRow
              label="Prev. Open"
              value={formatINR(metalData.prev_open)}
            />
            <StatRow
              label="Prev. Close"
              value={formatINR(metalData.prev_close)}
            />
            <StatRow
              label="24h High"
              value={formatINR(metalData.high_24h)}
              color="#22C55E"
            />
            <StatRow
              label="24h Low"
              value={formatINR(metalData.low_24h)}
              color="#EF4444"
            />
          </View>
        </Animated.View>

        {/* Timestamp */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>LAST UPDATED</Text>
          <View style={styles.statsCard}>
            <StatRow
              label="Date"
              value={formatFullDate(metalData.timestamp)}
            />
            <StatRow
              label="Time"
              value={formatFullTime(metalData.timestamp)}
            />
          </View>
        </Animated.View>

        <Text style={styles.disclaimer}>
          Prices are indicative and for educational purposes only.
          Not financial advice.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0F1E",
  },
  topBar: {
    paddingTop: 52,
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  backArrow: {
    color: "#F59E0B",
    fontSize: 20,
  },
  backText: {
    color: "#F59E0B",
    fontSize: 15,
    fontWeight: "600",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 50,
  },
  heroCard: {
    backgroundColor: "#161B2E",
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
  },
  heroTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 16,
  },
  heroIcon: {
    fontSize: 30,
  },
  heroName: {
    color: "#F1F5F9",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  heroUnit: {
    color: "#475569",
    fontSize: 12,
    marginTop: 2,
    letterSpacing: 0.5,
  },
  heroPrice: {
    fontSize: 38,
    fontWeight: "800",
    letterSpacing: -1,
    marginBottom: 12,
  },
  heroChangeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  changeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  changePct: {
    fontSize: 13,
    fontWeight: "700",
  },
  changeAmt: {
    fontSize: 13,
    fontWeight: "500",
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    color: "#334155",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 10,
    marginLeft: 4,
  },
  statsCard: {
    backgroundColor: "#161B2E",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1E2535",
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#1E2535",
  },
  statRowHighlight: {
    backgroundColor: "#1A2040",
  },
  statLabel: {
    color: "#64748B",
    fontSize: 13,
    fontWeight: "500",
  },
  statValue: {
    color: "#F1F5F9",
    fontSize: 14,
    fontWeight: "700",
  },
  disclaimer: {
    color: "#2D3748",
    fontSize: 10,
    textAlign: "center",
    marginTop: 16,
    lineHeight: 16,
  },
});
