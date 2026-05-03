import React, { useState } from 'react';
import { useReactIndiaSuite } from 'react-india-suite';

const FormatCurrencyExample = () => {
    const { formatIndianCurrency } = useReactIndiaSuite();
    const [amount, setAmount] = useState('');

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
        input: {
            width: '100%',
            boxSizing: 'border-box',
            padding: '14px 16px',
            borderRadius: '8px',
            border: '1px solid #ddd',
            fontSize: '16px',
            outline: 'none',
            marginBottom: '20px'
        },
        resultBox: {
            padding: '24px',
            borderRadius: '12px',
            textAlign: 'center',
            fontWeight: '700',
            fontSize: '28px',
            color: '#0052cc',
            backgroundColor: '#f8f9fa',
            border: '1px solid #eee'
        }
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={{ margin: '0 0 8px', color: 'black', fontSize: '24px' }}>Currency Formatter</h1>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>Format numbers to Lakhs/Crores Indian standard</p>
            </header>

            <input
                style={styles.input}
                placeholder="Enter an amount (e.g., 1500000)"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            {amount && (
                <div style={styles.resultBox}>
                    {formatIndianCurrency(Number(amount))}
                </div>
            )}
        </div>
    );
};

export default FormatCurrencyExample;
