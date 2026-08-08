import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// -----------------------------------------------------------------------
// DATA
// Exercise, Study, Mobile App Development, Web Development and Push Ups
// come from the reference design. Everything else below (5 extra
// categories + 5 extra ongoing tasks) is original content added for
// this assignment, styled to match the cards already in the design.
// -----------------------------------------------------------------------

const CATEGORIES = [
  { id: "1", title: "Exercise", count: "6 Tasks", icon: "barbell-outline", bg: "#FFE8D6", tint: "#FF8A3D" },
  { id: "2", title: "Study", count: "4 Tasks", icon: "book-outline", bg: "#DCE7FF", tint: "#4E7CFF" },
  { id: "3", title: "Work", count: "8 Tasks", icon: "briefcase-outline", bg: "#E3DCFF", tint: "#7C5CFC" },
  { id: "4", title: "Reading", count: "3 Tasks", icon: "library-outline", bg: "#FFE0EC", tint: "#FF5C8A" },
  { id: "5", title: "Music", count: "5 Tasks", icon: "musical-notes-outline", bg: "#D9F7E8", tint: "#20C997" },
  { id: "6", title: "Cooking", count: "2 Tasks", icon: "restaurant-outline", bg: "#FFF3CD", tint: "#E8A83D" },
  { id: "7", title: "Meditation", count: "4 Tasks", icon: "leaf-outline", bg: "#D6F0FF", tint: "#2AA9E0" },
];

const TASKS = [
  {
    id: "1",
    title: "Mobile App Development",
    subtitle: "Study • Today, 10:00 AM",
    progress: 0.75,
    icon: "phone-portrait-outline",
    bg: "#DCE7FF",
    tint: "#4E7CFF",
  },
  {
    id: "2",
    title: "Web Development",
    subtitle: "Study • Today, 2:00 PM",
    progress: 0.4,
    icon: "code-slash-outline",
    bg: "#E3DCFF",
    tint: "#7C5CFC",
  },
  {
    id: "3",
    title: "Push Ups",
    subtitle: "Exercise • Today, 6:30 AM",
    progress: 0.9,
    icon: "barbell-outline",
    bg: "#FFE8D6",
    tint: "#FF8A3D",
  },
  {
    id: "4",
    title: "UI/UX Design Practice",
    subtitle: "Work • Tomorrow, 9:00 AM",
    progress: 0.2,
    icon: "color-palette-outline",
    bg: "#FFE0EC",
    tint: "#FF5C8A",
  },
  {
    id: "5",
    title: "Data Structures & Algorithms",
    subtitle: "Study • Today, 4:00 PM",
    progress: 0.55,
    icon: "git-network-outline",
    bg: "#D6F0FF",
    tint: "#2AA9E0",
  },
  {
    id: "6",
    title: "Yoga Session",
    subtitle: "Exercise • Today, 7:00 AM",
    progress: 0.6,
    icon: "leaf-outline",
    bg: "#D9F7E8",
    tint: "#20C997",
  },
  {
    id: "7",
    title: "Guitar Practice",
    subtitle: "Music • Today, 5:30 PM",
    progress: 0.3,
    icon: "musical-notes-outline",
    bg: "#FFF3CD",
    tint: "#E8A83D",
  },
  {
    id: "8",
    title: "Grocery Planning",
    subtitle: "Cooking • Tomorrow, 11:00 AM",
    progress: 0.1,
    icon: "cart-outline",
    bg: "#F1DCFF",
    tint: "#B15CFC",
  },
];

// -----------------------------------------------------------------------
// COMPONENTS
// -----------------------------------------------------------------------

function CategoryCard({ item }) {
  return (
    <TouchableOpacity activeOpacity={0.8} style={[styles.categoryCard, { backgroundColor: item.bg }]}>
      <View style={[styles.categoryIconWrap, { backgroundColor: "#FFFFFF" }]}>
        <Ionicons name={item.icon} size={22} color={item.tint} />
      </View>
      <Text style={styles.categoryTitle}>{item.title}</Text>
      <Text style={styles.categoryCount}>{item.count}</Text>
    </TouchableOpacity>
  );
}

function TaskCard({ item }) {
  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.taskCard}>
      <View style={[styles.taskIconWrap, { backgroundColor: item.bg }]}>
        <Ionicons name={item.icon} size={22} color={item.tint} />
      </View>

      <View style={styles.taskInfo}>
        <Text style={styles.taskTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.taskSubtitle}>{item.subtitle}</Text>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${Math.round(item.progress * 100)}%`, backgroundColor: item.tint },
            ]}
          />
        </View>
      </View>

      <View style={styles.taskPercentWrap}>
        <Text style={[styles.taskPercent, { color: item.tint }]}>
          {Math.round(item.progress * 100)}%
        </Text>
        <Ionicons name="chevron-forward" size={16} color="#B9BDD0" />
      </View>
    </TouchableOpacity>
  );
}

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greetingSmall}>Good Morning 👋</Text>
            <Text style={styles.greetingName}>Alex Johnson</Text>
          </View>
          <TouchableOpacity activeOpacity={0.8}>
            <Image
              source={{ uri: "https://i.pravatar.cc/100?img=12" }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={18} color="#9A9EB3" />
            <TextInput
              placeholder="Search your tasks..."
              placeholderTextColor="#9A9EB3"
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity activeOpacity={0.8} style={styles.filterButton}>
            <Ionicons name="options-outline" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryRow}
        >
          {CATEGORIES.map((item) => (
            <CategoryCard key={item.id} item={item} />
          ))}
        </ScrollView>

        {/* Ongoing Task */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Ongoing Task</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.taskList}>
          {TASKS.map((item) => (
            <TaskCard key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// -----------------------------------------------------------------------
// STYLES
// -----------------------------------------------------------------------

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F9FE",
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  greetingSmall: {
    fontSize: 14,
    color: "#9A9EB3",
    marginBottom: 4,
  },
  greetingName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1E1B2E",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  // Search
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
    marginRight: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#1E1B2E",
  },
  filterButton: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#6C5CE7",
    alignItems: "center",
    justifyContent: "center",
  },

  // Section header
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1E1B2E",
  },
  seeAll: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6C5CE7",
  },

  // Categories
  categoryRow: {
    paddingRight: 8,
    marginBottom: 28,
  },
  categoryCard: {
    width: 110,
    height: 130,
    borderRadius: 20,
    padding: 14,
    marginRight: 12,
    justifyContent: "space-between",
  },
  categoryIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1E1B2E",
  },
  categoryCount: {
    fontSize: 12,
    color: "#5B5E70",
  },

  // Tasks
  taskList: {
    marginBottom: 12,
  },
  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  taskIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  taskInfo: {
    flex: 1,
    marginRight: 8,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1E1B2E",
    marginBottom: 2,
  },
  taskSubtitle: {
    fontSize: 12,
    color: "#9A9EB3",
    marginBottom: 8,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F0F1F7",
    overflow: "hidden",
  },
  progressFill: {
    height: 6,
    borderRadius: 3,
  },
  taskPercentWrap: {
    alignItems: "center",
  },
  taskPercent: {
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6,
  },
});
