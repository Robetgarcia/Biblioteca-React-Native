import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert, Switch
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { carregarLivros, salvarLivros } from './LivrosStorage';

export default function ListagemScreen({ navigation }) {
  const [livros, setLivros] = useState([]);
  const [filtroDisponivel, setFiltroDisponivel] = useState(false);

  useFocusEffect(
    useCallback(() => {
      carregarLivros().then(setLivros);
    }, [])
  );

  const livrosFiltrados = filtroDisponivel
    ? livros.filter(l => l.disponivel)
    : livros;

  const removerLivro = (id) => {
    Alert.alert('Remover Livro', 'Deseja remover este livro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Remover',
        style: 'destructive',
        onPress: async () => {
          const novos = livros.filter(l => l.id !== id);
          setLivros(novos);
          await salvarLivros(novos);
        },
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Detalhes', { livro: item })}
    >
      <View style={styles.cardInfo}>
        <Text style={styles.titulo}>{item.titulo}</Text>
        <Text style={styles.autor}>{item.autor} · {item.anoPublicacao}</Text>
        <View style={[styles.badge, item.disponivel ? styles.badgeOk : styles.badgeNo]}>
          <Text style={styles.badgeText}>
            {item.disponivel ? 'Disponível' : 'Emprestado'}
          </Text>
        </View>
      </View>
      <TouchableOpacity onPress={() => removerLivro(item.id)} style={styles.btnRemover}>
        <Text style={styles.btnRemoverText}>✕</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.filtroRow}>
        <Text style={styles.filtroLabel}>Somente disponíveis</Text>
        <Switch value={filtroDisponivel} onValueChange={setFiltroDisponivel} />
      </View>

      <FlatList
        data={livrosFiltrados}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum livro cadastrado.</Text>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CadastroEdicao')}
      >
        <Text style={styles.fabText}>+ Novo Livro</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f8', padding: 12 },
  filtroRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff', borderRadius: 10,
    padding: 12, marginBottom: 10,
  },
  filtroLabel: { fontSize: 14, color: '#555' },
  card: {
    flexDirection: 'row', backgroundColor: '#fff',
    borderRadius: 12, padding: 14, marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.05,
    shadowRadius: 4, elevation: 2,
  },
  cardInfo: { flex: 1 },
  titulo: { fontSize: 16, fontWeight: 'bold', color: '#1a1a2e' },
  autor: { fontSize: 13, color: '#888', marginTop: 2 },
  badge: {
    alignSelf: 'flex-start', marginTop: 6,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20,
  },
  badgeOk: { backgroundColor: '#d4edda' },
  badgeNo: { backgroundColor: '#f8d7da' },
  badgeText: { fontSize: 11, fontWeight: '600', color: '#333' },
  btnRemover: { padding: 8 },
  btnRemoverText: { fontSize: 16, color: '#e74c3c' },
  vazio: { textAlign: 'center', color: '#aaa', marginTop: 40 },
  fab: {
    position: 'absolute', bottom: 20, right: 20, left: 20,
    backgroundColor: '#1a1a2e', borderRadius: 12,
    padding: 16, alignItems: 'center',
  },
  fabText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
