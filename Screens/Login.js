import {Text, View, StyleSheet, TextInput, Button} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

import { useState, useEffect } from 'react'

export default function Login({navigation}) {

    const [nome, setNome] = useState('')
    const [senha, setSenha] = useState('')
    

    //SALVAR NOSSO OBJETO 
    const salvarPessoa = async () => {
        const pessoa ={
            nome : nome,
            senha : senha
        }
        try {
         const value = JSON.stringify(pessoa);
         await AsyncStorage.setItem('@pessoa', value);
         setNome('')
         setSenha('')
         navigation.navigate('ExemploPermission')
        }
        catch(e) {
            console.log(e);
        }
    }
    

    return(
        <View style={styles.container}>
            <Text>TELA NOVA LOGIN</Text>
            <TextInput
            placeholder='Nome'
            value={nome}
            onChangeText={setNome}
            />
            <TextInput
            placeholder='Senha'
            value={senha}
            onChangeText={setSenha}
            secureTextEntry ={true}
            />
            <Button
            title='Salvar dados'
            onPress={salvarPessoa}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1, 
        justifyContent : 'center',
        alignItems: 'center'

    }
})