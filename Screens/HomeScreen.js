import {View, Text, Button} from 'react-native'
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen ({navigation}){

    const [nomeSalvo, setNomeSalvo] = useState(null)

    // busca a pessoa salva
        const buscarPessoa = async () => {
            try {
                const value = await AsyncStorage.getItem('@pessoa');
    
                if (value != null){
                    const pessoa = JSON.parse(value)
                    setNomeSalvo(pessoa)
                }
            }
            catch(e) {
                console.log(e)
            }
        }
    
        useEffect(() => {
            buscarPessoa();
        }, [])

    return(
        <View>
            <Text>Olá, seja bem vindo {nomeSalvo?.nome}</Text>
        
            <Button
            title='Ir para Detalhes'
            onPress={() => navigation.navigate("Detalhes")}
            />
        </View>
    )
}