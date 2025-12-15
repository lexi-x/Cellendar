import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';

type OnboardingScreenProps = {
  navigation: StackNavigationProp<any>;
};

export default function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  const [labCode, setLabCode] = useState('');
  const [isCreatingLab, setIsCreatingLab] = useState(false);
  const [labName, setLabName] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [loading, setLoading] = useState(false);

  const generateLabCode = () => {
    // Generate 6-character alphanumeric code
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const handleCreateLab = () => {
    setIsCreatingLab(true);
    setGeneratedCode(generateLabCode());
  };

  const handleConfirmCreateLab = async () => {
    if (!labName.trim()) {
      Alert.alert('Error', 'Please enter a lab name');
      return;
    }

    setLoading(true);
    try {
      // TODO: API call to create lab with labName and generatedCode
      // For now, just simulate success
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert(
        'Lab Created!',
        `Lab "${labName}" created with code: ${generatedCode}`,
        [{ text: 'OK', onPress: () => navigation.replace('Main') }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create lab');
    } finally {
      setLoading(false);
    }
  };

  const handleJoinLab = async () => {
    if (!labCode.trim()) {
      Alert.alert('Error', 'Please enter a lab code');
      return;
    }

    setLoading(true);
    try {
      // TODO: API call to join lab with labCode
      // For now, just simulate success
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      Alert.alert('Success', 'Joined lab successfully!', [
        { text: 'OK', onPress: () => navigation.replace('Main') },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Invalid lab code or failed to join');
    } finally {
      setLoading(false);
    }
  };

  if (isCreatingLab) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => setIsCreatingLab(false)}
              style={styles.backButton}
            >
              <Ionicons name="arrow-back" size={24} color="#007AFF" />
            </TouchableOpacity>
            <Ionicons name="flask" size={60} color="#007AFF" />
            <Text style={styles.title}>Create Your Lab</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Lab Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Smith Lab"
              value={labName}
              onChangeText={setLabName}
              autoCapitalize="words"
            />

            <View style={styles.codeContainer}>
              <Text style={styles.label}>Your Lab Code</Text>
              <View style={styles.codeBox}>
                <Text style={styles.codeText}>{generatedCode}</Text>
              </View>
              <Text style={styles.codeHint}>
                Share this code with your team members
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleConfirmCreateLab}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.buttonText}>Create Lab</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Ionicons name="flask" size={80} color="#007AFF" />
          <Text style={styles.title}>Welcome to Cellendar</Text>
          <Text style={styles.subtitle}>Set up or join a lab</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Join Existing Lab</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter lab code"
            value={labCode}
            onChangeText={text => setLabCode(text.toUpperCase())}
            autoCapitalize="characters"
            maxLength={6}
          />
          
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleJoinLab}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.buttonText}>Join Lab</Text>
            )}
          </TouchableOpacity>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleCreateLab}
          >
            <Ionicons name="add-circle-outline" size={20} color="#007AFF" />
            <Text style={styles.secondaryButtonText}>Create New Lab</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  backButton: {
    position: 'absolute',
    top: 0,
    left: 0,
    padding: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#DDD',
  },
  dividerText: {
    paddingHorizontal: 16,
    color: '#999',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  secondaryButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
  codeContainer: {
    marginTop: 24,
    marginBottom: 24,
  },
  codeBox: {
    backgroundColor: '#F0F0F0',
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  codeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    letterSpacing: 4,
  },
  codeHint: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});
