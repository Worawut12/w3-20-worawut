import { View, Text,Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {

    const router = useRouter()
    const [side, setSide] = useState(0)
    const [area, setarea] = useState(0)

    function CalSquare() {
        var result = side * side 
        setarea(result)
    }

  return (
    <SafeAreaView>
      <Text>คำณวนพื้นที่สี่เหลี่ยมจัตตุรัส</Text>
      <Text>ด้าน :{side}  , พื้นที่ : {area} </Text>
      <TextInput
      style={{borderWidth: 1}}
      placeholder='กรอกขนาดของด้าน'
      value={side.toString()}
      onChangeText={( e) => setSide(Number(e)) }
      />
      <Button title='คำณวน' onPress={( ) => CalSquare()} />
      <Button title='กลับ' onPress={() => router.navigate("/") } />
    </SafeAreaView>
  )
}