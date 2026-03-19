import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  ActivityIndicator,
} from "react-native";

const formatINR = (amount) =>
  "₹" +
  amount.toLocaleString("en-IN", { maximumFractionDigits: 0 });

const formatTime = (date) =>
  date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

export default function MetalCard({ symbol, data, loading, error, onPress }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!loading && data) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 80,
          friction: 10,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [loading, data]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  const accentColor = data?.color || "#888";
  const isPositive = data?.change_pct >= 0;

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => data && onPress(data)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={loading || !!error}
      >
        <View style={[styles.card, { borderLeftColor: accentColor }]}>
          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator color={accentColor || "#F59E0B"} size="small" />
              <Text style={styles.loadingText}>Fetching {symbol}...</Text>
            </View>
          )}

          {error && !loading && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorIcon}>⚠</Text>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {!loading && !error && data && (
            <Animated.View
              style={{
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              }}
            >
              <View style={styles.topRow}>
                <View style={styles.nameRow}>
                  <Text style={[styles.icon, { color: accentColor }]}>
                    {data.icon}
                  </Text>
                  <View>
                    <Text style={styles.metalName}>{data.name}</Text>
                    <Text style={styles.unit}>{data.unit}</Text>
                  </View>
                </View>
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
                      styles.changeText,
                      { color: isPositive ? "#22C55E" : "#EF4444" },
                    ]}
                  >
                    {isPositive ? "▲" : "▼"}{" "}
                    {Math.abs(data.change_pct).toFixed(2)}%
                  </Text>
                </View>
              </View>

              <View style={styles.bottomRow}>
                <Text style={styles.price}>{formatINR(data.price)}</Text>
                <Text style={styles.timestamp}>
                  🕐 {formatTime(data.timestamp)}
                </Text>
              </View>
            </Animated.View>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#161B2E",
    borderRadius: 16,
    borderLeftWidth: 4,
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginBottom: 14,
    minHeight: 90,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  loadingText: {
    color: "#64748B",
    fontSize: 14,
    fontStyle: "italic",
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  errorIcon: {
    fontSize: 18,
    color: "#EF4444",
  },
  errorText: {
    color: "#EF4444",
    fontSize: 13,
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  icon: {
    fontSize: 22,
  },
  metalName: {
    color: "#F1F5F9",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  unit: {
    color: "#64748B",
    fontSize: 11,
    marginTop: 2,
    letterSpacing: 0.5,
  },
  changeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  changeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  price: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  timestamp: {
    color: "#475569",
    fontSize: 11,
  },
});
