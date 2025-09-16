import { useState } from "react";
import { View , Text,TextInput,Image,FlatList} from "react-native";
import {styles} from "../home/style";
import tasks from '../../components/product/index';

const myListEmpty = () => {
    return (
      <View style={{ alignItems: "center" }}>
      <Text style={styles.item}>Realizou todas as tarefas? Adicione tarefas a sua lista de pendências.</Text>
      </View>
    );
  };



export const Home =() => {
    return(
        <View style={styles.container}>
            <View style={styles.containertitle}>
                <Text style={styles.title}>Lista de tarefas</Text>
                <Text style={styles.text2}>Adicione suas atividades a lista de tarefas</Text>
            </View>
            <View style={styles.input}>
                <TextInput style={styles.textInput} placeholder="Descrição da tarefa"></TextInput>
                <Text style={styles.inputButton}>
                    <Image source={require('../../../assets/images/add.png')}>

                    </Image>
                </Text>
            </View>
            <View>
                <Text style={styles.subTitle}>Tarefas Pendentes</Text>
                
            </View>
            <FlatList
                data={tasks}
                renderItem={({ item }) => <Text style={styles.item}>{item.name}</Text>}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={myListEmpty}
                
                />
        </View>
        
    )
    
}





export default Home;