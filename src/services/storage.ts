import AsyncStorage from "@react-native-async-storage/async-storage";
import { Products } from"../types/Task"

/* 
Async Storage - Sistema de armazenamento (chave-valor) mentido localmente
no dispositivo do usuário. Ele armazena apenas STRINGS, então para salvar objetos
ou array TypeScripts, precisamos converte-los em string JSON.
*/

// Chave única como identificador do nosso recurso
const TASKS_KEY = 'todo_app:tasks'

export const saveProducts = async (products: Products[]): Promise<void> => {
    const jsonValue = JSON.stringify(products)
    await AsyncStorage.setItem(TASKS_KEY, jsonValue)
}


export const loadProducts= async (): Promise<Products[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(TASKS_KEY)

        // JSON.parse() -> Transforma uma STRING JSON em um objeto/valor real para a promoção
        return jsonValue !== null ? JSON.parse(jsonValue) : []
    } catch (error) {
       console.error('Erro ao carregar tarefas do AsyncStorage: ', error) 
       return []
    }
}