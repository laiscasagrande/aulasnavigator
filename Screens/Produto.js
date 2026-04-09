import { Button, Text, TextInput, View } from "react-native";
import openDB from "../database/db";
import { useEffect, useState } from "react";

const db = openDB();

export default function Produtos() {
    const [nome, setNome] = useState('')
    const [valor, setValor] = useState('')
    const [produtos, setProdutos] = useState([])

    const adicionarProdutos = async () => {
        try {
            await db.runAsync(
                'INSERT INTO produtos (name, valor) VALUES (? , ?)', [nome, parseFloat(valor)]
            )
            alert('adicionado!')
            setNome('')
            setValor('')
            carregarProduto()
        } catch (e) {
            console.log(e)
        }
    }

    const carregarProduto = async () => {
        try {
            const rows = await db.getAllAsync('SELECT * from produtos')
            setProdutos(rows)
            console.log(rows)

        } catch (e) {
            console.log(e)
        }
    }

    const deletarProdutos = async (id) => {
        try {
            await db.runAsync(
                'DELETE from produtos where id = ?', [id]
            )
            carregarProduto()
        } catch (e) {
            console.log(e)
        }
    }

    useEffect(() => {
        carregarProduto()
    }, [])

    return (
        <View>
            <Text>Produtos</Text>
            <TextInput placeholder='Nome do produto' value={nome} onChangeText={setNome} />
            <TextInput placeholder='Valor' value={valor} onChangeText={setValor} />
            <Button title='Adicionar' onPress={adicionarProdutos}></Button>
            {produtos.map((a) => (
                <View key={a.id}>
                    <Text>{a.name}</Text>
                    <Text>{a.valor}</Text>
                    <Button title='Deletar' onPress={() => deletarProdutos(a.id)}></Button>
                </View>
            ))}
        </View>
    )
}