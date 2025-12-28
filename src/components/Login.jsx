import { useState } from 'react';

function Login({ onSwitch, onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [savedEmails, setSavedEmails] = useState([]);

    const handleSubmit = () => {
        setError('');

        if (!email || !password) {
            setError('Zəhmət olmasa bütün xanaları doldurun');
            return;
        }

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            onLogin(user);
        } else {
            setError('Email və ya parol səhvdir');
        }
    };

    const handleEmailFocus = () => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        setSavedEmails(users.map(u => u.email));
    };


    return (
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Giriş</h2>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={handleEmailFocus}
                        onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                        list="saved-emails"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="email@example.com"
                    />
                    <datalist id="saved-emails">
                        {savedEmails.map((e, i) => (
                            <option key={i} value={e} />
                        ))}
                    </datalist>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Parol
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="••••••••"
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                    Daxil ol
                </button>
            </div>

            <p className="text-center text-gray-600 mt-6">
                Hesabınız yoxdur?{' '}
                <button
                    onClick={onSwitch}
                    className="text-blue-600 font-semibold hover:underline"
                >
                    Qeydiyyatdan keçin
                </button>
            </p>
        </div>
    );
}
export default Login;