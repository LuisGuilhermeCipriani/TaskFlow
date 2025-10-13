import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import Checkbox from 'expo-checkbox';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import api from '../../services/api';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState('');
    const navigation = useNavigation();

    return (
        <LinearGradient colors={['#3f2b96', '#b300ffff']} style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatarCircle}>
                    <FontAwesome name="user" size={50} color="#7f00ff" />
                </View>
                <Text style={styles.headerText}>Login de Usuário</Text>
            </View>

            <View style={styles.loginBox}>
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

                <View style={styles.optionsRow}>
                    <View style={styles.checkboxContainer}>
                        <Checkbox
                            value={rememberMe}
                            onValueChange={setRememberMe}
                            color={rememberMe ? '#fff' : undefined}
                            style={styles.checkbox}
                        />
                        <Text style={styles.rememberText}>Lembre-me</Text>
                    </View>
                    <TouchableOpacity>
                        <Text style={styles.forgotText}>Esqueceu a senha?</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.loginButton}>
                    <Text style={styles.loginButtonText}>Login</Text>
                </TouchableOpacity>

                <Text style={styles.memberText}>Não está cadastrado?</Text>

                <TouchableOpacity style={styles.createAccountButton} onPress={() => navigation.navigate('CreateLogin')}>
                    <Text style={styles.createAccountText}>Criar uma conta</Text>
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
