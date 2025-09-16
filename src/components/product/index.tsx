import { useState } from "react";
import { View , Text,TextInput,Image,FlatList} from "react-native";
import {styles} from "../product/styles";


const myListEmpty = () => {
    return (
      <View style={{ alignItems: "center" }}>
      <Text style={styles.item}>Realizou todas as tarefas? Adicione tarefas a sua lista de pendências.</Text>
      </View>
    );
  };

const tasks = [
    'teste'
]  

export default tasks;