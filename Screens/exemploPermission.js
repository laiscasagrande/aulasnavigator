import { useEffect, useState } from "react";
import { Text } from "react-native";
import { View } from "react-native";
import { Camera } from "expo-camera";

export default function ExemploPermission() {
    const [permissao, setPermissao] = useState(null)

    useEffect(() => {
        pedirPermissao()
    }, [])

    const pedirPermissao = async () => {
        const {status} = await Camera.requestCameraPermissionsAsync()
        setPermissao(status == 'granted')
    }
    if (permissao == null) return <Text>pedindo permissão!</Text>
    if (permissao == false) return <Text>permissão negada!</Text>
    return (
        <View>
            <Text>Camera liberada!</Text>
        </View>
    )
}