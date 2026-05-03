import React, { useState } from 'react';
import { useReactIndiaSuite } from 'react-india-suite';

const PostalCodeExample = () => {
    const { searchPostalCode } = useReactIndiaSuite();
    const [pincode, setPincode] = useState('');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        const code = pincode.trim();
        if (code.length !== 6) {
            setError('Pincode must be exactly 6 digits.');
            setData(null);
            return;
        }

        setLoading(true);
        setError('');
        setData(null);

        try {
            const res = await searchPostalCode(code);
            if (res && res.status === 'Success') {
                setData(res);
            } else {
                setError('Invalid pincode or no data found.');
            }
        } catch (err) {
            setError('Error fetching data.');
        } finally {
            setLoading(false);
        }
    };

    const styles = {
        container: {
            maxWidth: '520px',
            margin: '50px auto',
            padding: '30px',
            borderRadius: '16px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            backgroundColor: '#ffffff',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        },
        header: {
            textAlign: 'center',
            marginBottom: '30px',
            color: '#1a1a1a'
        },
        form: {
            display: 'flex',
            gap: '10px',
            marginBottom: '20px'
        },
        input: {
            flex: 1,
            padding: '14px 16px',
            borderRadius: '8px',
            border: '1px solid #ddd',
            fontSize: '16px',
            outline: 'none',
        },
        button: {
            padding: '14px 24px',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#1a1a1a',
            color: '#fff',
            fontWeight: '600',
            fontSize: '16px',
            cursor: 'pointer',
            transition: 'opacity 0.2s'
        },
        error: {
            color: '#dc3545',
            fontSize: '14px',
            marginBottom: '20px',
            textAlign: 'center',
            backgroundColor: '#f8d7da',
            padding: '12px',
            borderRadius: '8px',
        },
        card: {
            backgroundColor: '#f8f9fa',
            borderRadius: '12px',
            padding: '16px',
            border: '1px solid #eee',
            marginBottom: '10px'
        }
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={{ margin: '0 0 8px', color: 'black', fontSize: '24px' }}>Pincode Lookup</h1>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>Get Post Office Details for any 6-digit Pincode</p>
            </header>

            <form onSubmit={handleSearch} style={styles.form}>
                <input
                    style={styles.input}
                    placeholder="e.g. 110001"
                    type="number"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    maxLength={6}
                />
                <button type="submit" style={{ ...styles.button, opacity: loading ? 0.7 : 1 }} disabled={loading}>
                    {loading ? 'Searching...' : 'Search'}
                </button>
            </form>

            {error && <div style={styles.error}>{error}</div>}

            {data && data.posts && (
                <div>
                    <h3 style={{ fontSize: '15px', color: '#00875a', marginBottom: '15px' }}>{data.message}</h3>
                    <div style={{ maxHeight: '300px', overflowY: 'auto', paddingRight: '5px' }}>
                        {data.posts.map((post, idx) => (
                            <div key={idx} style={styles.card}>
                                <div style={{ fontSize: '16px', fontWeight: '700', color: '#0052cc', marginBottom: '8px' }}>
                                    {post.name} <span style={{ fontSize: '12px', color: '#666', fontWeight: '400' }}>({post.type})</span>
                                </div>
                                <div style={{ fontSize: '14px', color: '#333' }}>
                                    <strong>Division:</strong> {post.division}
                                </div>
                                <div style={{ fontSize: '14px', color: '#333' }}>
                                    <strong>District:</strong> {post.district}
                                </div>
                                <div style={{ fontSize: '14px', color: '#333' }}>
                                    <strong>State:</strong> {post.state}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default PostalCodeExample;
