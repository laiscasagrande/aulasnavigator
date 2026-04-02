import { View, Text, Button } from 'react-native'

export default function HomeScreen({ navigation }) {
      const [nomeSalvo, setNomeSalvo] = useState('')

    const buscarPessoa = async () => {
        try {
            const value = await AsyncStorage.getItem('@pessoa')
            if (value != null) {
                const pessoa = JSON.parse(value)
                setNomeSalvo(pessoa)
            }
        } catch (e) {
            console.log(e)
        }
    }

    useEffect(() => {
        buscarPessoa()
    }, [])
    return (
        <View>
            <Text>Estamos na Home</Text>
            <Button
                title='Ir para Detalhes'
                onPress={() => navigation.navigate("Detalhes")}
            />
            <Button title='Buscar dados' onPress={buscarPessoa} />
        </View>
    )
}