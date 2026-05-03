import React, { useState } from 'react';
import { useReactIndiaSuite } from 'react-india-suite';

const IFSCExample = () => {
    const { getBranchFromIFSC } = useReactIndiaSuite();
    const [ifsc, setIfsc] = useState('');
    const [bankData, setBankData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        const code = ifsc.trim().toUpperCase();

        if (code.length !== 11) {
            setError('IFSC code must be exactly 11 characters long.');
            setBankData(null);
            return;
        }

        setError('');
        setLoading(true);
        setBankData(null);

        try {
            const data = await getBranchFromIFSC(code);
            // The API returns the bank details if valid, or null if invalid
            if (data && data.bank) {
                setBankData(data);
            } else {
                setError('Invalid IFSC code or branch not found.');
            }
        } catch (err) {
            setError('An error occurred while fetching bank data.');
        } finally {
            setLoading(false);
        }
    };

    // Premium UI Styling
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
        title: {
            color: 'black',
            margin: '0 0 8px 0',
            fontSize: '24px',
            fontWeight: '700'
        },
        subtitle: {
            margin: '0',
            fontSize: '14px',
            color: '#666'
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
            transition: 'border-color 0.2s',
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
            fontWeight: '500'
        },
        card: {
            backgroundColor: '#f8f9fa',
            borderRadius: '12px',
            padding: '24px',
            border: '1px solid #eee'
        },
        bankName: {
            fontSize: '20px',
            color: '#0052cc',
            fontWeight: '700',
            marginBottom: '16px',
            borderBottom: '1px solid #eaeaea',
            paddingBottom: '12px'
        },
        dataRow: {
            display: 'flex',
            marginBottom: '12px'
        },
        dataLabel: {
            width: '90px',
            fontWeight: '600',
            color: '#666',
            fontSize: '13px',
            textTransform: 'uppercase',
            paddingTop: '2px'
        },
        dataValue: {
            flex: 1,
            color: '#222',
            fontSize: '15px',
            fontWeight: '500',
            lineHeight: '1.4'
        },
        tagsContainer: {
            display: 'flex',
            gap: '8px',
            marginTop: '20px',
            flexWrap: 'wrap',
            paddingTop: '16px',
            borderTop: '1px dashed #ddd'
        },
        tag: {
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600',
            backgroundColor: '#e3fcef',
            color: '#00875a'
        }
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={styles.title}>Bank Details Lookup</h1>
                <p style={styles.subtitle}>Find branch info securely via IFSC code</p>
            </header>

            <form onSubmit={handleSearch} style={styles.form}>
                <input
                    style={styles.input}
                    placeholder="e.g. PUNB0011710"
                    value={ifsc}
                    onChange={(e) => setIfsc(e.target.value)}
                    maxLength={11}
                />
                <button
                    type="submit"
                    style={{ ...styles.button, opacity: loading ? 0.7 : 1 }}
                    disabled={loading}
                >
                    {loading ? 'Searching...' : 'Search'}
                </button>
            </form>

            {error && <div style={styles.error}>{error}</div>}

            {bankData && (
                <div style={styles.card}>
                    <div style={styles.bankName}>
                        {bankData.bank}
                    </div>

                    <div style={styles.dataRow}>
                        <div style={styles.dataLabel}>Branch</div>
                        <div style={styles.dataValue}>{bankData.branch}</div>
                    </div>
                    <div style={styles.dataRow}>
                        <div style={styles.dataLabel}>Contact</div>
                        <div style={styles.dataValue}>{bankData.contact}</div>
                    </div>
                    <div style={styles.dataRow}>
                        <div style={styles.dataLabel}>Address</div>
                        <div style={styles.dataValue}>{bankData.address}</div>
                    </div>

                    <div style={styles.dataRow}>
                        <div style={styles.dataLabel}>Location</div>
                        <div style={styles.dataValue}>{bankData.city}, {bankData.state}</div>
                    </div>

                    <div style={styles.dataRow}>
                        <div style={styles.dataLabel}>IFSC</div>
                        <div style={styles.dataValue}>{bankData.ifsc}</div>
                    </div>

                    <div style={styles.tagsContainer}>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: '#666', marginRight: '4px' }}>Supported:</span>
                        {bankData.upi && <span style={styles.tag}>UPI</span>}
                        {bankData.imps && <span style={styles.tag}>IMPS</span>}
                        {bankData.neft && <span style={styles.tag}>NEFT</span>}
                        {bankData.rtgs && <span style={styles.tag}>RTGS</span>}
                    </div>
                </div>
            )}
        </div>
    );
};

export default IFSCExample;
