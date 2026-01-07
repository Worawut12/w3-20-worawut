import { View, Text,Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

export default function App() {
    
    const router = useRouter()


  return (
    <View>
      <Text>App</Text>
      <Button title='หน้าคำณวนพื้นที่สี่เหลี่ยมจัตตุรัส' onPress={() => router.navigate("/Cal") } />
      
    </View>
  )
}