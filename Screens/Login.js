
import { useEffect, useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login() {

    const [nome, setNome] = useState('')
    const [senha, setSenha] = useState('')
  

    //Salvar nosso objeto
    const salvarPessoa = async () => {
        const pessoa = {
            nome: nome,
            senha: senha
        }
        try {
            const value = JSON.stringify(pessoa);
            await AsyncStorage.setItem('@pessoa', value)
            setNome('')
            setSenha('')
            alert('dados salvos')
        } catch (e) {
            console.log(e);
        }
    }

    

    const removePessoa = async () => {
        try{
            await AsyncStorage.removeItem('@pessoa')
            setNomeSalvo('')
        } catch(e) {
            console.log(e)
        }
    }

    

    return (
        <View style={styles.container}>
            <Text>TELA NOVA LOGIN</Text>
            <TextInput
                placeholder="Nome"
                value={nome}
                onChangeText={setNome}
            />
            <TextInput
                placeholder="Senha"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={true}
            />
            <Button title='Salvar dados' onPress={salvarPessoa} />
            
            <Button title='Remover dados' onPress={removePessoa}/>
            <Text>
                nome: {nomeSalvo?.nome}
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center'
    }
})