import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import ListagemScreen from './Listagemscreen';
import DetalhesScreen from './Detalhesscreen';
import CadastroEdicaoScreen from './Cadastroscreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Listagem"
        screenOptions={{
          headerStyle: { backgroundColor: '#1a1a2e' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="Listagem"
          component={ListagemScreen}
          options={{ title: '📚 Biblioteca' }}
        />
        <Stack.Screen
          name="Detalhes"
          component={DetalhesScreen}
          options={{ title: 'Detalhes do Livro' }}
        />
        <Stack.Screen
          name="CadastroEdicao"
          component={CadastroEdicaoScreen}
          options={({ route }) => ({
            title: route.params?.livro ? 'Editar Livro' : 'Novo Livro',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

