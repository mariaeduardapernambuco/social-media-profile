import { useState } from 'react';
import { View, TextInput, Image, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';

const FOTOS = [
  'https://picsum.photos/seed/perfil29/200/200',
  'https://picsum.photos/seed/perfil11/200/200',
  'https://picsum.photos/seed/perfil20/200/200',
  'https://picsum.photos/seed/perfil04/200/200'
];

export default function App() {
  const [nome, setNome] = useState('');
  const [index, setIndex] = useState(0);

  const confirmarSalvamento = () => {
    Alert.alert(
      "Sucesso!", 
      `O perfil de ${nome || 'Usuário'} foi salvo.`,
      [{ text: "OK", onPress: () => console.log('Salvo:', nome) }]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Editar Perfil</Text>
      
      <TouchableOpacity onPress={() => setIndex((index + 1) % FOTOS.length)}>
        <Image source={{ uri: FOTOS[index] }} style={styles.foto} />
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Digite seu nome..."
        value={nome}
        onChangeText={setNome}
      />

      <TouchableOpacity style={styles.botao} onPress={confirmarSalvamento}>
        <Text style={styles.textoBotao}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 20 
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#5C0029',
    fontFamily: 'serif'
  },
  foto: { 
    width: 150, 
    height: 150, 
    borderRadius: 75, 
    borderWidth: 3, 
    borderColor: '#5C0029' 
  },
  input: { 
    width: 250, 
    padding: 12, 
    borderWidth: 1, 
    borderColor: '#5C0029', 
    borderRadius: 8, 
    textAlign: 'center' 
  },
  botao: { 
    width: 250, 
    padding: 15, 
    backgroundColor: '#5C0029', 
    borderRadius: 8, 
    alignItems: 'center' 
  },
  textoBotao: { 
    color: 'white', 
    fontWeight: 'bold' 
  }
});