import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { carregarLivros, salvarLivros } from './LivrosStorage';

export default function DetalhesScreen({ route, navigation }) {
  const [livro, setLivro] = useState(route.params.livro);

  const toggleDisponibilidade = async () => {
    const livros = await carregarLivros();
    const atualizados = livros.map(l =>
      l.id === livro.id ? { ...l, disponivel: !l.disponivel } : l
    );
    await salvarLivros(atualizados);
    setLivro(prev => ({ ...prev, disponivel: !prev.disponivel }));
    Alert.alert('Atualizado!', `Livro marcado como ${!livro.disponivel ? 'Disponível' : 'Emprestado'}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>{livro.titulo}</Text>
        <Text style={styles.autor}>{livro.autor}</Text>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Ano de Publicação</Text>
          <Text style={styles.valor}>{livro.anoPublicacao}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Status</Text>
          <View style={[styles.badge, livro.disponivel ? styles.badgeOk : styles.badgeNo]}>
            <Text style={styles.badgeText}>{livro.disponivel ? 'Disponível' : 'Emprestado'}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.btnToggle} onPress={toggleDisponibilidade}>
        <Text style={styles.btnToggleText}>
          {livro.disponivel ? 'Marcar como Emprestado' : 'Marcar como Disponível'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.btnEditar}
        onPress={() => navigation.navigate('CadastroEdicao', { livro })}
      >
        <Text style={styles.btnEditarText}>Editar Livro</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f8', padding: 16 },
  card: {
    backgroundColor: '#fff', borderRadius: 16,
    padding: 20, marginBottom: 16,
    shadowColor: '#000', shadowOpacity: 0.05,
    shadowRadius: 6, elevation: 3,
  },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#1a1a2e' },
  autor: { fontSize: 16, color: '#888', marginTop: 4 },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  label: { fontSize: 14, color: '#888' },
  valor: { fontSize: 14, fontWeight: '600', color: '#333' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeOk: { backgroundColor: '#d4edda' },
  badgeNo: { backgroundColor: '#f8d7da' },
  badgeText: { fontSize: 12, fontWeight: '600' },
  btnToggle: {
    backgroundColor: '#1a1a2e', borderRadius: 12,
    padding: 16, alignItems: 'center', marginBottom: 10,
  },
  btnToggleText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  btnEditar: {
    borderWidth: 1.5, borderColor: '#1a1a2e', borderRadius: 12,
    padding: 16, alignItems: 'center',
  },
  btnEditarText: { color: '#1a1a2e', fontWeight: 'bold', fontSize: 15 },
});