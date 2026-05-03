import React, { useState } from 'react';
import { useReactIndiaSuite } from 'react-india-suite';

const AadhaarExample = () => {
    const { getAadharQRData } = useReactIndiaSuite();
    const [qrData, setQrData] = useState('');
    const [aadhaarData, setAadhaarData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleParse = async (e) => {
        e.preventDefault();
        const hash = qrData.trim();

        if (!hash) {
            setError('Please enter the scanned Aadhaar QR code data (big integer string).');
            setAadhaarData(null);
            return;
        }

        setError('');
        setLoading(true);
        setAadhaarData(null);

        try {
            const data = await getAadharQRData(hash);

            // Checking if the data was parsed successfully
            if (data && data.name) {
                setAadhaarData(data);
            } else {
                setError('Invalid Aadhaar QR data. Could not parse details.');
            }
        } catch (err) {
            setError('An error occurred while parsing the QR data.');
        } finally {
            setLoading(false);
        }
    };

    // Premium UI Styling (Matching your app's consistent design)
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
            flexDirection: 'column',
            gap: '12px',
            marginBottom: '20px'
        },
        textarea: {
            width: '100%',
            padding: '14px 16px',
            borderRadius: '8px',
            border: '1px solid #ddd',
            fontSize: '14px',
            outline: 'none',
            resize: 'vertical',
            minHeight: '80px',
            transition: 'border-color 0.2s',
            boxSizing: 'border-box'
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
        profileHeader: {
            fontSize: '20px',
            color: '#0052cc',
            fontWeight: '700',
            marginBottom: '16px',
            borderBottom: '1px solid #eaeaea',
            paddingBottom: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        dataRow: {
            display: 'flex',
            marginBottom: '12px'
        },
        dataLabel: {
            width: '110px',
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
                <h1 style={styles.title}>Aadhaar QR Decoder</h1>
                <p style={styles.subtitle}>Parse and verify secure Aadhaar QR Code data</p>
            </header>

            <form onSubmit={handleParse} style={styles.form}>
                <textarea
                    style={styles.textarea}
                    placeholder="Paste the scanned big integer string from Aadhaar QR Code..."
                    value={qrData}
                    onChange={(e) => setQrData(e.target.value)}
                />
                <button
                    type="submit"
                    style={{ ...styles.button, opacity: loading ? 0.7 : 1 }}
                    disabled={loading}
                >
                    {loading ? 'Decoding...' : 'Decode QR Data'}
                </button>
            </form>

            {error && <div style={styles.error}>{error}</div>}

            {aadhaarData && (
                <div style={styles.card}>
                    <div style={styles.profileHeader}>
                        <span>{aadhaarData.name}</span>
                        {aadhaarData.signatureStatus ? (
                            <span style={styles.tagSuccess}>✓ Signature Verified</span>
                        ) : (
                            <span style={styles.tagError}>⚠ Invalid Signature</span>
                        )}
                    </div>

                    <div style={styles.dataRow}>
                        <div style={styles.dataLabel}>Gender</div>
                        <div style={styles.dataValue}>
                            {aadhaarData.gender === 'M' ? 'Male' : aadhaarData.gender === 'F' ? 'Female' : aadhaarData.gender}
                        </div>
                    </div>

                    <div style={styles.dataRow}>
                        <div style={styles.dataLabel}>D.O.B</div>
                        <div style={styles.dataValue}>{aadhaarData.dob}</div>
                    </div>

                    <div style={styles.dataRow}>
                        <div style={styles.dataLabel}>Care Of</div>
                        <div style={styles.dataValue}>{aadhaarData.careOf}</div>
                    </div>

                    <div style={styles.dataRow}>
                        <div style={styles.dataLabel}>Masked Mobile</div>
                        <div style={styles.dataValue}>{aadhaarData.maskedMobile}</div>
                    </div>

                    <div style={styles.dataRow}>
                        <div style={styles.dataLabel}>Address</div>
                        <div style={styles.dataValue}>{aadhaarData.fullAddress}</div>
                    </div>

                    <div style={styles.dataRow}>
                        <div style={styles.dataLabel}>Ref ID</div>
                        <div style={{ ...styles.dataValue, fontSize: '13px', color: '#555' }}>
                            {aadhaarData.referenceId}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AadhaarExample;
