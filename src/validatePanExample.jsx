import React, { useState } from 'react';
import { useReactIndiaSuite } from 'react-india-suite';

const ValidatePanExample = () => {
    const { checkPanDetails } = useReactIndiaSuite();
    const [pan, setPan] = useState('');
    const [result, setResult] = useState(null);

    const handleValidate = (e) => {
        e.preventDefault();
        setResult(checkPanDetails(pan));
    };

    const styles = {
        container: {
            maxWidth: '480px',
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
            textTransform: 'uppercase',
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
        },
        resultCard: {
            backgroundColor: '#f8f9fa',
            borderRadius: '12px',
            padding: '24px',
            border: '1px solid #eee',
            marginTop: '20px'
        },
        tagSuccess: {
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600',
            backgroundColor: '#e3fcef',
            color: '#00875a'
        },
        tagError: {
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600',
            backgroundColor: '#ffebe6',
            color: '#de350b'
        }
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={{ margin: '0 0 8px', color: 'black', fontSize: '24px' }}>PAN Validator</h1>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>Validate syntax and get PAN Entity Type</p>
            </header>

            <form onSubmit={handleValidate} style={styles.form}>
                <input
                    style={styles.input}
                    placeholder="e.g. ABCDE1234F"
                    value={pan}
                    onChange={(e) => setPan(e.target.value)}
                    maxLength={10}
                />
                <button type="submit" style={styles.button}>Validate</button>
            </form>

            {result && (
                <div style={styles.resultCard}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #ddd' }}>
                        <span style={{ fontSize: '20px', fontWeight: '700', color: '#333' }}>
                            {result.panNumber || "N/A"}
                        </span>
                        {result.isValid ? (
                            <span style={styles.tagSuccess}>✓ Valid Format</span>
                        ) : (
                            <span style={styles.tagError}>❌ Invalid Format</span>
                        )}
                    </div>

                    <div style={{ display: 'flex' }}>
                        <span style={{ width: '100px', fontWeight: '600', color: '#666', fontSize: '13px', textTransform: 'uppercase' }}>Entity Type</span>
                        <span style={{ flex: 1, color: '#222', fontSize: '15px', fontWeight: '500' }}>{result.panType}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ValidatePanExample;
