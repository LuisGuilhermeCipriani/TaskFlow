import React, { useState } from 'react';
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

export default function LoginScreen() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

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
                    <FontAwesome name="user" size={20} color="#fff" style={styles.inputIcon} />
                    <TextInput
                        style={styles.input}
                        placeholder="E-mail"
                        placeholderTextColor="#fff"
                        value={username}
                        onChangeText={setUsername}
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

                <Text style={styles.memberText}>Não está registrado?</Text>

                <TouchableOpacity style={styles.createAccountButton}>
                    <Text style={styles.createAccountText}>Criar uma conta</Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    
});
