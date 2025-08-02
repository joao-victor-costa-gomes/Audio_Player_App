import { StyleSheet, FlatList, View, ActivityIndicator, Text, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from '../../components/Header';
import { StatusBar } from "expo-status-bar";
import ExerciseCard from "../../components/ExerciseCard";
import React, { useState, useEffect } from "react";
import { Audio } from 'expo-av';
import * as MediaLibrary from 'expo-media-library'; // Para pedir permissão ao usuário e salvar o arquivo na biblioteca de mídia do celular dele
import { Asset } from 'expo-asset'; // Para obter a localização exata do nosso arquivo de áudio que foi incluído com require()
import * as FileSystem from 'expo-file-system';

// Variáveis de exercícios
const weeklyExercises = [
  {
    id: '1',
    day: 'Song Name 1',
    title: 'Song Subtitle',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit!',
    duration: '5 min',
    audioSource: require('../../assets/audios/audio.mp3'),
  },
  {
    id: '2',
    day: 'Song Title 2',
    title: 'Song Subtitle',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit!',
    duration: '5 min',
    audioSource: require('../../assets/audios/audio.mp3'),
  },
  {
    id: '3',
    day: 'Song Title 3',
    title: 'Song Subtitle',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit!',
    duration: '5 min',
    audioSource: require('../../assets/audios/audio.mp3'),
  },
  {
    id: '4',
    day: 'Song Title 4',
    title: 'Song Subtitle',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit!',
    duration: '5 min',
    audioSource: require('../../assets/audios/audio.mp3'),
  },
  {
    id: '5',
    day: 'Song Title 5',
    title: 'Song Subtitle',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit!',
    duration: '5 min',
    audioSource: require('../../assets/audios/audio.mp3'),
  },
]

// Definindo um tipo para o nosso mapa de sons
type SoundsMap = {
  [key: string]: Audio.Sound;
};

export default function LessonsScreen() {
    // ESTADOS ATUALIZADOS
    const [soundsMap, setSoundsMap] = useState<SoundsMap>({});
    const [isPreloading, setIsPreloading] = useState(true); // Para o loading da tela inteira
    const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    // FUNÇÃO DE DOWNLOAD
    async function handleDownload(exercise: typeof weeklyExercises[0]) {
        console.log(`Starting download of: ${exercise.day}`);
        try {
            // Pedir permissão para acessar a biblioteca de mídia
            const { status } = await MediaLibrary.requestPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert(
                    'Permissão necessária',
                    'Precisamos de permissão para salvar o áudio no seu dispositivo.'
                );
                return;
            }
            // PObter o arquivo de áudio dos assets do app
            const asset = Asset.fromModule(exercise.audioSource);
            await asset.downloadAsync(); // Garante que o asset está pronto

            if (asset.localUri) {
                // Salvar o arquivo na biblioteca de mídia do usuário
                const createdAsset = await MediaLibrary.createAssetAsync(asset.localUri);
                console.log('Asset criado:', createdAsset);
                
                Alert.alert(
                    'Sucesso!',
                    `O áudio "${exercise.day}" foi salvo no seu dispositivo.`
                );
            }

        } catch (error) {
            console.error("Erro ao salvar o áudio:", error);
            Alert.alert(
                'Erro',
                'Não foi possível salvar o áudio. Tente novamente.'
            );
        }
    }

    // EFEITO PARA PRÉ-CARREGAR TODOS OS ÁUDIOS
    useEffect(() => {
        async function preloadAudios() {
            console.log('Pre-loading audio files...');
            const map: SoundsMap = {};
            for (const exercise of weeklyExercises) {
                try {
                    const { sound } = await Audio.Sound.createAsync(exercise.audioSource);
                    map[exercise.id] = sound;
                } catch (error) {
                    console.error(`Error pre-loading audio file ${exercise.id}`, error);
                }
            }
            setSoundsMap(map);
            setIsPreloading(false); // Finaliza o loading
            console.log('Pre-load finished.');
        }

        preloadAudios();

        // Descarrega todos os sons ao sair da tela
        return () => {
            console.log('Downloading all audios...');
            Object.values(soundsMap).forEach(sound => sound.unloadAsync());
        };
    }, []); // O array vazio [] garante que rode apenas uma vez

    // LÓGICA DE PLAYBACK
    async function handlePlayback(exercise: typeof weeklyExercises[0]) {
        const soundToPlay = soundsMap[exercise.id];
        if (!soundToPlay) return; // Segurança caso o som não tenha carregado

        // Se estiver tocando um som diferente, para ele primeiro
        if (currentPlayingId && currentPlayingId !== exercise.id) {
            const previousSound = soundsMap[currentPlayingId];
            await previousSound.stopAsync();
        }

        // Lógica de play/pause para o som atual
        if (isPlaying && currentPlayingId === exercise.id) {
            await soundToPlay.stopAsync();
            setIsPlaying(false);
            setCurrentPlayingId(null);
        } else {
            await soundToPlay.playFromPositionAsync(0); // Garante que toque desde o início
            setCurrentPlayingId(exercise.id);
            setIsPlaying(true);
        }
    }

    // RENDERIZAÇÃO CONDICIONAL (MOSTRAR LOADING OU A LISTA)
    if (isPreloading) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <StatusBar style="light" />
                <Header/>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#3873F3" />
                    <Text style={styles.loadingText}>Carregando áudios...</Text>
                </View>
            </SafeAreaView>
        );
    }



    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar style="light" />
            <Header/>
            <FlatList
                data={weeklyExercises}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ExerciseCard
                        day={item.day}
                        title={item.title}
                        description={item.description}
                        duration={item.duration}
                        onPlayPress={() => handlePlayback(item)}
                        isPlaying={item.id === currentPlayingId && isPlaying}
                        isActive={item.id === currentPlayingId}
                        onDownloadPress={() => handleDownload(item)}
                    />
                )}
                contentContainerStyle={styles.listContainer}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  listContainer: {
    padding: 20,
  },
  // Novos estilos para a tela de loading
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#3873F3',
  }
});