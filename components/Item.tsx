import React from "react";
import {Text, View, StyleSheet} from 'react-native';

type ItemProps = {title: string}

export default function Item({title} : ItemProps) {

    return (
        <View style={styles.containerCard}>
            <Text style={styles.text}>{title}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    containerCard: {
        flex: 1,
        backgroundColor: '#0378A6',
        margin: 8,
        height: 150,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 12
    },
    text: {
        color: "white",
        fontSize: 20
    }
})
