import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Switch, Alert, ScrollView, KeyboardAvoidingView, Platform
} from 'react-native';
import { carregarLivros, salvarLivros } from './LivrosStorage';

export default function CadastroEdicaoScreen({ route, navigation }) {
  const livroExistente = route.params?.livro;

  const [titulo, setTitulo] = useState(livroExistente?.titulo || '');
  const [autor, setAutor] = useState(livroExistente?.autor || '');
  const [ano, setAno] = useState(livroExistente?.anoPublicacao?.toString() || '');
  const [disponivel, setDisponivel] = useState(livroExistente?.disponivel ?? true);

  const salvar = async () => {
    if (!titulo.trim() || !autor.trim() || !ano.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos!');
      return;
    }

    const livros = await carregarLivros();

    if (livroExistente) {
      const atualizados = livros.map(l =>
        l.id === livroExistente.id
          ? { ...l, titulo, autor, anoPublicacao: parseInt(ano), disponivel }
          : l
      );
      await salvarLivros(atualizados);
    } else {
      const novo = {
        id: Date.now().toString(),
        titulo,
        autor,
        anoPublicacao: parseInt(ano),
        disponivel,
      };
      await salvarLivros([...livros, novo]);
    }

    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.container}>
        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          value={titulo}
          onChangeText={setTitulo}
          placeholder="Ex: Dom Casmurro"
        />

        <Text style={styles.label}>Autor</Text>
        <TextInput
          style={styles.input}
          value={autor}
          onChangeText={setAutor}
          placeholder="Ex: Machado de Assis"
        />

        <Text style={styles.label}>Ano de Publicação</Text>
        <TextInput
          style={styles.input}
          value={ano}
          onChangeText={setAno}
          placeholder="Ex: 1899"
          keyboardType="numeric"
        />

        <View style={styles.switchRow}>
          <Text style={styles.label}>Disponível</Text>
          <Switch value={disponivel} onValueChange={setDisponivel} />
        </View>

        <TouchableOpacity style={styles.btnSalvar} onPress={salvar}>
          <Text style={styles.btnSalvarText}>
            {livroExistente ? 'Salvar Alterações' : 'Cadastrar Livro'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f8', padding: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#555', marginBottom: 6, marginTop: 14 },
  input: {
    backgroundColor: '#fff', borderRadius: 10,
    padding: 12, fontSize: 15,
    borderWidth: 1, borderColor: '#e0e0e0',
  },
  switchRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginTop: 14,
  },
  btnSalvar: {
    backgroundColor: '#1a1a2e', borderRadius: 12,
    padding: 16, alignItems: 'center', marginTop: 30, marginBottom: 40,
  },
  btnSalvarText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
