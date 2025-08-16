// src/app/components/LoginForm.tsx
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLoginMutation } from '../../state/apiSlice'; // Adjust the path as necessary
import { useRouter } from 'next/navigation';

const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const [login] = useLoginMutation();
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await login({ email, password }).unwrap();
            dispatch({ type: 'auth/login', payload: response.user }); // Adjust based on your auth slice
            router.push('/dashboard'); // Redirect to the dashboard after login
        } catch (error) {
            console.error('Login failed:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit">Login</button>
        </form>
    );
};

export default LoginForm;