import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from '../../components/Header';
import { StatusBar } from "react-native";
import { Feather } from '@expo/vector-icons'; // Ícone de seta
import { useRouter } from 'expo-router';

// Variáveis de cores
const colors = {
  text: '#4B5563', 
  primaryGreen: '#3873F3', 
  white: '#FFFFFF',
};

// Tela de Introdução
export default function HomeScreen() {
    
    const router = useRouter();

    const handleNavigate = () => {
      router.push('/lessons')
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['right', 'bottom', 'left']}>
            <StatusBar hidden={true} />

            {/* COMPONENTE HEADER */}
            <Header/>

            {/* TELA PRINCIPAL */}
            <View style={styles.content}>

              {/* TÍTULO E TEXTOS */}
              <View>
                    <Text style={styles.title}>Introduction</Text>
                    
                    <Text style={styles.paragraph}>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </Text>

                    <Text style={styles.paragraph}>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit veritatis dolorem voluptate quae dicta vel sint numquam perspiciatis quos repellat cumque eum maxime voluptatem mollitia accusantium, voluptas non aliquid sapiente!
                    </Text>

                    <Text style={styles.paragraph}>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Et minima modi architecto dolore. Similique autem delectus expedita ea asperiores quisquam. 
                    </Text>
              </View>
                
              {/* BOTÃO PARA PÓXIMA TELA*/}
              <TouchableOpacity style={styles.button} onPress={handleNavigate}>
                  <Text style={styles.buttonText}>PLAY AUDIOS</Text>
                  <Feather name="arrow-right" size={20} color={colors.white} />
              </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  content: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    padding: 40,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20, 
  },

  paragraph: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24, 
    marginBottom: 16, 
    textAlign: 'justify'
  },

  button: {
    backgroundColor: colors.primaryGreen,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 50, 
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    elevation: 5,
  },

  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },
});