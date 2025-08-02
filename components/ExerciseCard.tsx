import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import AntDesign from '@expo/vector-icons/AntDesign';

// Variáveis de cores
const colors = {
  primary: '#3873F3',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  white: '#FFFFFF',
  clockColor: '#6B7280',
};

// Propriedades que o card vai receber
type ExerciseCardProps = {
    day: string;
    title: string;
    description: string; 
    duration: string;
    onPlayPress?: () => void;
    isPlaying: boolean;
    isActive: boolean;
    onDownloadPress?: () => void; 
}

export default function ExerciseCard({day, title, description, duration, onPlayPress, isPlaying, isActive, onDownloadPress}: ExerciseCardProps) {
    return (
 
        <View style={[styles.cardContainer, isActive && styles.activeCard]}>
            <View style={styles.topSection}>
                <View style={styles.titleContainer}>
                    <Text style={styles.dayText}>{day}</Text>
                    <Text style={styles.titleText}>{title}</Text>
                </View>
                <View style={styles.buttonsContainer}>
                    <TouchableOpacity style={styles.iconButton} onPress={onPlayPress}>
                        {/* ✅ 3. USE 'isPlaying' PARA TROCAR O ÍCONE */}
                        {isPlaying ? (
                            <FontAwesome5 name="pause" size={20} color={colors.white} />
                        ) : (
                            <FontAwesome5 name="play" size={20} color={colors.white} />
                        )}
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton} onPress={onDownloadPress}>
                        <FontAwesome5 name="arrow-down" size={20} color={colors.white} />
                    </TouchableOpacity>
                </View>
            </View>

            <Text style={styles.descriptionText}>{description}</Text>

            <View style={styles.durationContainer}>
                <AntDesign name="clockcircle" size={18} color={colors.clockColor} />
                <Text style={styles.durationText}>{duration}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: colors.white,
    borderRadius: 16,
    // Borda padrão
    borderWidth: 1, 
    borderColor: colors.primary, 
    padding: 20,
    marginBottom: 16,
  },
  // Estilo que será aplicado quando o card estiver ativo
  activeCard: {
    borderColor: colors.primary,
    borderWidth: 4, 
  },
  // ... resto dos seus estilos
  topSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
  },
  buttonsContainer: {
    flexDirection: 'row',
    marginLeft: 15,
  },
  dayText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  titleText: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 2,
  },
  iconButton: {
    backgroundColor: colors.primary,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  descriptionText: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: 16,
    fontWeight: 'bold',
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationText: {
    fontSize: 14,
    color: colors.clockColor,
    marginLeft: 6,
    fontWeight: '500',
  },
});