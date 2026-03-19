import React, { useState, useCallback, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Animated,
  RefreshControl,
} from "react-native";
import MetalCard from "../components/MetalCard";
import { fetchMetal, METAL_SYMBOLS } from "../services/api";

export default function HomeScreen({ navigation }) {
  // Per-metal state
  const [metalData, setMetalData] = useState({});
  const [metalLoading, setMetalLoading] = useState({});
  const [metalError, setMetalError] = useState({});
  const [refreshing, setRefreshing] = useState(false);

  const headerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 700,
      useNativeDriver: true,
    }).start();
    loadAllMetals();
  }, []);

  // Each metal is fetched independently with its own loader
  const loadMetal = useCallback(async (symbol) => {
    setMetalLoading((prev) => ({ ...prev, [symbol]: true }));
    setMetalError((prev) => ({ ...prev, [symbol]: null }));
    try {
      const data = await fetchMetal(symbol);
      setMetalData((prev) => ({ ...prev, [symbol]: data }));
    } catch (err) {
      setMetalError((prev) => ({
        ...prev,
        [symbol]: err.message || "Failed to load data.",
      }));
    } finally {
      setMetalLoading((prev) => ({ ...prev, [symbol]: false }));
    }
  }, []);

  const loadAllMetals = useCallback(() => {
    METAL_SYMBOLS.forEach((sym) => loadMetal(sym));
  }, [loadMetal]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.allSettled(METAL_SYMBOLS.map((sym) => loadMetal(sym)));
    setRefreshing(false);
  }, [loadMetal]);

  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B0F1E" />

      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: headerAnim,
            transform: [
              {
                translateY: headerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-20, 0],
                }),
              },
            ],
          },
        ]}
      >
        <View>
          <Text style={styles.headerTitle}>Metals Market</Text>
          <Text style={styles.headerDate}>{dateStr}</Text>
        </View>
        <TouchableOpacity style={styles.refreshBtn} onPress={onRefresh}>
          <Text style={styles.refreshIcon}>↻</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Subtitle band */}
      <View style={styles.subtitleBand}>
        <Text style={styles.subtitleText}>
          LIVE PRICES · INR · ALL QUANTITIES PER TROY OZ
        </Text>
        <View style={styles.liveDot} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#F59E0B"
            colors={["#F59E0B"]}
          />
        }
      >
        {METAL_SYMBOLS.map((symbol) => (
          <MetalCard
            key={symbol}
            symbol={symbol}
            data={metalData[symbol]}
            loading={!!metalLoading[symbol]}
            error={metalError[symbol]}
            onPress={(data) => navigation.navigate("Details", { metalData: data })}
          />
        ))}

        <Text style={styles.footer}>
          Pull down to refresh · Prices are indicative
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 16,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  headerDate: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 4,
    letterSpacing: 0.3,
  },
  refreshBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#161B2E",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2D3748",
  },
  refreshIcon: {
    color: "#F59E0B",
    fontSize: 20,
    fontWeight: "bold",
  },
  subtitleBand: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#0F1422",
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#1E2535",
  },
  subtitleText: {
    color: "#334155",
    fontSize: 10,
    letterSpacing: 1.2,
    fontWeight: "600",
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#22C55E",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  footer: {
    color: "#334155",
    fontSize: 11,
    textAlign: "center",
    marginTop: 10,
    letterSpacing: 0.5,
  },
});
