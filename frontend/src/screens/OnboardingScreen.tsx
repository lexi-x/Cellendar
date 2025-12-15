import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';

type OnboardingScreenProps = {
  navigation: StackNavigationProp<any>;
};

export default function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="flask" size={80} color="#007AFF" />
          <Text style={styles.title}>Welcome to Cellendar</Text>
          <Text style={styles.subtitle}>
            Manage your cell cultures and lab tasks
          </Text>
        </View>

        {/* Action Cards */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.card, styles.primaryCard]}
            onPress={() => navigation.navigate('CreateLab')}
            activeOpacity={0.8}
          >
            <View style={styles.iconContainer}>
              <Ionicons name="add-circle" size={48} color="#007AFF" />
            </View>
            <Text style={styles.cardTitle}>Create a Lab</Text>
            <Text style={styles.cardSubtitle}>
              Start your own lab and invite team members
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, styles.secondaryCard]}
            onPress={() => navigation.navigate('JoinLab')}
            activeOpacity={0.8}
          >
            <View style={styles.iconContainer}>
              <Ionicons name="people" size={48} color="#34C759" />
            </View>
            <Text style={styles.cardTitle}>Join a Lab</Text>
            <Text style={styles.cardSubtitle}>
              Enter a lab code to join an existing team
            </Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Already have an account?{' '}
            <Text
              style={styles.link}
              onPress={() => navigation.navigate('Login')}
            >
              Sign In
            </Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
    marginTop: 24,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  actions: {
    gap: 16,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  primaryCard: {
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  secondaryCard: {
    borderWidth: 2,
    borderColor: '#34C759',
  },
  iconContainer: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#666',
  },
  link: {
    color: '#007AFF',
    fontWeight: '600',
  },
});
