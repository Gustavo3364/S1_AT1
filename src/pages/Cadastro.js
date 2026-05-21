import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  View,
  Text,
  ImageBackground, TextInput, Button
} from "react-native";

export default function () {

     const [email, setEmail] = useState('');
     const[ password, setpassword] = useState('');

    const cadastro = () => {

    if (email && password){
    console.log("Cadastro Efetuado");
    alert("Cadastro efetuado");
  } else{
    console.log("Cadastro não efetuado")
    alert("Cadastro não efetuado")
  }
  }
  return (
    <View style={styles.container}>
        <Text>Cadastro</Text>

        <ImageBackground 
            source={{ uri: "https://static.vecteezy.com/ti/vetor-gratis/p1/4466301-ilustracao-fundo-azul-claro-design-branco-e-fundo-azul-design-limpo-e-moderno-design-vetor.jpg" }}
            style={{width: "100%", height: "100%" }}
            > 
            
        
             <View style={styles.form}>
              <Text style={styles.titulo}>Crie Sua Conta</Text>
        
              <TextInput
                  placeholder='Digite seu nome'
                  style={styles.Input}
                   />
        
                  
              <TextInput
            placeholder='Digite seu e-mail'
            keyboardType='email-address'
            style={styles.Input}
            onChangeText={setEmail}
            value={email} />
        
            <TextInput placeholder='Digite sua senha'
            secureTextEntry={true}
            placeholderTextColor={"Black"}
            style={styles.Input}
            onChangeText={setpassword}
            value={password} />
        
             <TextInput placeholder='Confirme sua senha'
            secureTextEntry={true}
            // Define que o texto digitado será oculto 
            placeholderTextColor={"Black"}
            style={styles.Input}
            onChangeText={setpassword}
            value={password} />
        
            <Button title="Cadastrar-se" onPress={cadastro} />
        
           </View>
        
            
          <StatusBar style="auto" />
               
          </ImageBackground>
           
    </View>
  );
}

const styles = StyleSheet.create({
 container: {
    flex: 1,
    backgroundColor: "#fff"
 },
  titulo: {
    fontSize: 28,
    color: '#3b5998',
    marginBottom: 30,
    textAlign: 'center'
  },

  Input:{
    width: '50%',
    alignItems:'center',
    justifyContent:'center',
    paddingTop: 10,
    boxSizing: 'border-box',
     borderRadius: 5,
    margin: 5,
    backgroundColor: '#77c1f9ff' 

},

  form:{
    flex: 1,
    alignItems: 'center',
    justifyContent:'center'
  },

    

  button:{
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing:'border-box'
  },

    ImageBackground: {
      display: "flex"
    }
});
