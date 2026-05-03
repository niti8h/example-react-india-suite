import React, { useState } from 'react';
import { useReactIndiaSuite } from 'react-india-suite';

const ValidateAadhaarExample = () => {
    const { validateAadhaarSyntax } = useReactIndiaSuite();
    const [aadhaar, setAadhaar] = useState('');
    const [isValid, setIsValid] = useState(null);

    const handleValidate = (e) => {
        e.preventDefault();
        const value = aadhaar.replace(/\s+/g, ''); // strip spaces
        if (value.length !== 12) {
            setIsValid(false);
            return;
        }
        setIsValid(validateAadhaarSyntax(value));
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
        resultBox: {
            padding: '20px',
            borderRadius: '12px',
            textAlign: 'center',
            fontWeight: '600',
            fontSize: '18px',
            marginTop: '10px'
        }
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={{ margin: '0 0 8px', color: 'black', fontSize: '24px' }}>Aadhaar Validator</h1>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>Verify 12-digit Aadhaar via Verhoeff algorithm</p>
            </header>

            <form onSubmit={handleValidate} style={styles.form}>
                <input
                    style={styles.input}
                    placeholder="Enter 12-digit Aadhaar"
                    value={aadhaar}
                    onChange={(e) => setAadhaar(e.target.value)}
                    maxLength={14}
                />
                <button type="submit" style={styles.button}>Validate</button>
            </form>

            {isValid !== null && (
                <div style={{
                    ...styles.resultBox,
                    backgroundColor: isValid ? '#e3fcef' : '#ffebe6',
                    color: isValid ? '#00875a' : '#de350b',
                    border: `1px solid ${isValid ? '#00875a' : '#de350b'}`
                }}>
                    {isValid ? '✅ Valid Aadhaar Number' : '❌ Invalid Aadhaar Number'}
                </div>
            )}
        </div>
    );
};

export default ValidateAadhaarExample;
