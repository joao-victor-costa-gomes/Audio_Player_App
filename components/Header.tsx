import React from "react";
import { View, Text, StyleSheet } from "react-native";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

// Variáveis de cores
const colors = {
    primaryGreen: '#3873F3',
    lightGreen: '#74B3FE',
    white: '#FFFFFF',
};

// Função para exibir header
export default function Header() {
    const insets = useSafeAreaInsets();

    return (
        <LinearGradient
        colors={[colors.primaryGreen, colors.lightGreen]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
        >
            <View style={styles.iconContainer}>
                <MaterialIcons name="volume-up" size={45} color={colors.white}/>
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.title}>AudioPlayer</Text>
                <Text style={styles.subtitle}>Play/Download Audios</Text>
            </View>    
        </LinearGradient>
    )
}

// Estilo dos objetos do header 
const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.primaryGreen,
        flexDirection: 'row', // Para os itens ficarem lado a lado
        alignItems: 'center', // Para centralizar os itens verticalmente 
        paddingVertical: 15,
        justifyContent: 'center'
    },

    iconContainer: {
        backgroundColor: 'rgba(52, 107, 241, 0.6)',
        marginRight: 10,
        width: 60,          // Largura fixa
        height: 60,         // Altura fixa
        borderRadius: 30,   // Metade da largura/altura para um círculo perfeito
        justifyContent: 'center',
        alignItems: 'center',
    },

    textContainer: {
        flexDirection: 'column', // Para empilhar os dois textos verticamente
    },

    title: {
        color: colors.white,
        fontSize: 22,
        fontWeight: 'bold', 
    },

    subtitle: {
        color: colors.white,
        fontSize: 15,
        fontWeight: '400',
    },    
})