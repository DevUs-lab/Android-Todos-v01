import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

export default function Home() {
    return (
        <View style={style.flexContainer}>
            <Text style={style.h1}>Home</Text>
        </View>
    )
}

const style = StyleSheet.create({
    flexContainer: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
        flex: 1
    },
    h1: {
        fontSize: 48,
        fontWeight: "bold",
        textAlign: "center"
    }

})