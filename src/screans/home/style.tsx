import React from "react"
import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container:{
        padding:24,
        backgroundColor:"#7A4A9E",
        flex:1
    },
    containertitle:{
        marginTop:50,
    },
    title:{
        fontSize:24,
        color:'#F2F2F2',
        fontWeight:700
    },
    text2:{
        fontSize:16,
        color:'#F2F2F2'
    },
    input:{
        flexDirection:'row',
        marginTop:30,
        marginRight:50
    },
    textInput:{
        borderColor:"#808080",
        borderRadius:5,
        borderWidth:1,
        padding:16,
        backgroundColor:'#F2F2F2',
        width:'100%'
    },
    inputButton:{
        width:51,
        height:51,
        backgroundColor:'#31C667',
        borderTopRightRadius:5,
        borderBottomRightRadius:5,
        color:'#F2F2F2',
        textAlign:'center',
        alignItems:'center'
    },
    subTitle:{
        fontSize:24,
        color:'#F2F2F2',
        fontWeight:700,
        marginTop:50
    },
    item: {
      padding: 20,
      marginTop: 5,
      fontSize: 15,
    },
})

export default styles;



