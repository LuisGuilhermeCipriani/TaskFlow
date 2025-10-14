import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import api from '../../services/api';

export default function CreateLogin() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigation = useNavigation();

    async function registraUsuario(name, email, password) {
        try {
            const response = await api.post('auth/register', {
                name,
                email,
                password
            });

            console.log('Usuário registrado com sucesso:', response.data);
            Toast.show({
                type: 'success',
                text1: 'Cadastrado com sucesso!',
            });
        } catch (error) {
            console.log(error)
            if (error.response) {
                console.error('Erro ao registrar usuário:', error.response.data.message);
            } else {
                console.error('Erro de rede ou requisição:', error.message);
            }
        }
    }

    return (
        <LinearGradient colors={['#3f2b96', '#b300ffff']} style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatarCircle}>
                    <FontAwesome name="user" size={50} color="#7f00ff" />
                </View>
                <Text style={styles.headerText}>Cadastro de Usuário</Text>
            </View>

            <View style={styles.loginBox}>

                <View style={styles.inputContainer}>
                    <FontAwesome name="user" size={20} color="#fff" style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Nome"
                        placeholderTextColor="#fff"
                        value={name}
                        onChangeText={setName}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <FontAwesome name="envelope" size={20} color="#fff" style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="E-mail"
                        placeholderTextColor="#fff"
                        value={email}
                        onChangeText={setEmail}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <FontAwesome name="lock" size={20} color="#fff" style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Senha"
                        placeholderTextColor="#fff"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />
                </View>

                <TouchableOpacity style={styles.loginButton} onPress={() => registraUsuario(name, email, password)}>
                    <Text style={styles.loginButtonText}>Cadastrar</Text>
                </TouchableOpacity>

                <Text style={styles.memberText}>Já possui cadastro?</Text>

                <TouchableOpacity style={styles.createAccountButton} onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.createAccountText}>Fazer login</Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%'
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    avatarCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderColor: '#7f00ff',
        borderWidth: 2,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerText: {
        marginTop: 15,
        fontSize: 22,
        fontWeight: '600',
        color: '#fff',
    },
    loginBox: {
        width: '85%',
        padding: 25,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#fff',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: '#fff',
        borderWidth: 1,
        borderRadius: 30,
        marginVertical: 10,
        paddingHorizontal: 15,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        color: '#fff',
        height: 45,
    },
    optionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 15,
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#fff',
        backgroundColor: 'transparent',
    },
    rememberText: {
        color: '#fff',
        marginLeft: 5,
    },
    forgotText: {
        color: '#fff',
        textDecorationLine: 'underline',
    },
    loginButton: {
        backgroundColor: '#fff',
        borderRadius: 30,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 10,
    },
    loginButtonText: {
        color: '#7f00ff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    memberText: {
        textAlign: 'center',
        color: '#fff',
        marginTop: 20,
    },
    createAccountButton: {
        borderColor: '#fff',
        borderWidth: 1,
        borderRadius: 30,
        paddingVertical: 8,
        paddingHorizontal: 20,
        alignSelf: 'center',
        marginTop: 10,
    },
    createAccountText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
