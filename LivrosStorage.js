import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = '@biblioteca_livros';

export const salvarLivros = async (livros) => {
  try {
    await AsyncStorage.setItem(CHAVE, JSON.stringify(livros));
  } catch (e) {
    console.error('Erro ao salvar livros:', e);
  }
};

export const carregarLivros = async () => {
  try {
    const dados = await AsyncStorage.getItem(CHAVE);
    return dados ? JSON.parse(dados) : [];
  } catch (e) {
    console.error('Erro ao carregar livros:', e);
    return [];
  }
};
