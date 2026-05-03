import React, { useState, useEffect } from 'react';
import { useReactIndiaSuite } from 'react-india-suite'; // Adjust path to your context file
import { QRCodeCanvas } from 'qrcode.react';

const PaymentPage = () => {
    const { upi } = useReactIndiaSuite();

    // State for payment details
    const [paymentData, setPaymentData] = useState({
        amount: '1.00',
        name: 'Naveen Nain',
        vpa: 'indiacoders585310.rzp@rxairtel'
    });

    // Configuration object for the UPI logic
    const config = {
        pa: paymentData.vpa,
        pn: paymentData.name,
        am: paymentData.amount,
        tn: "Testing India Suite",
        tr: "TXN" + Date.now() // Unique transaction reference
    };

    const inputStyle = {
        width: '100%',
        padding: '10px',
        margin: '8px 0 20px 0',
        borderRadius: '6px',
        border: '1px solid #ddd',
        fontSize: '16px'
    };

    const buttonStyle = (color) => ({
        width: '100%',
        padding: '14px',
        marginBottom: '10px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: color,
        color: '#fff',
        fontWeight: '600',
        fontSize: '16px',
        cursor: 'pointer',
        transition: 'opacity 0.2s'
    });

    return (
        <div style={{
            maxWidth: '420px',
            margin: '50px auto',
            padding: '30px',
            borderRadius: '16px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            backgroundColor: '#fff',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        }}>
            <header style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1 style={{ margin: '0', fontSize: '24px', color: '#1a1a1a' }}>Checkout</h1>
                <p style={{ color: '#666', fontSize: '14px' }}>Secure UPI Payment Gateway</p>
            </header>

            {/* Input Section */}
            <div>
                <label style={{ fontSize: '14px', fontWeight: '600', color: '#444' }}>Payee VPA</label>
                <input
                    style={inputStyle}
                    value={paymentData.vpa}
                    onChange={(e) => setPaymentData({ ...paymentData, vpa: e.target.value })}
                />

                <label style={{ fontSize: '14px', fontWeight: '600', color: '#444' }}>Amount (INR)</label>
                <input
                    style={inputStyle}
                    type="number"
                    value={paymentData.amount}
                    onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
                />
            </div>

            {/* Dynamic Rendering based on isMobile */}
            <div style={{ marginTop: '10px' }}>
                {upi.isMobile ? (
                    <div className="mobile-actions">
                        <p style={{ fontSize: '13px', color: '#888', textAlign: 'center', marginBottom: '15px' }}>
                            Choose your preferred UPI app:
                        </p>
                        <button
                            style={buttonStyle('#4285F4')}
                            onClick={() => upi.launch(config, 'google-pay')}
                        >
                            Google Pay
                        </button>
                        <button
                            style={buttonStyle('#5f259f')}
                            onClick={() => upi.launch(config, 'phonepe')}
                        >
                            PhonePe
                        </button>
                        <button
                            style={buttonStyle('#00baf2')}
                            onClick={() => upi.launch(config, 'paytm')}
                        >
                            Paytm
                        </button>
                        <button
                            style={buttonStyle('#000')}
                            onClick={() => upi.launch(config, 'any')}
                        >
                            Other UPI Apps
                        </button>
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', borderRadius: '12px' }}>
                        <QRCodeCanvas
                            value={upi.generateLink(config)}
                            size={180}
                            level="H"
                            includeMargin={true}
                        />
                        <div style={{ marginTop: '15px' }}>
                            <p style={{ margin: '0', fontSize: '15px', fontWeight: '600' }}>Scan to Pay</p>
                            <p style={{ margin: '5px 0 0', fontSize: '13px', color: '#666' }}>
                                Total: <strong>₹{paymentData.amount}</strong>
                            </p>
                        </div>
                    </div>
                )}
            </div>

            <footer style={{ marginTop: '30px', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#aaa' }}>
                        Integrated via React India Suite
                    </span>
                </div>
            </footer>
        </div>
    );
};

export default PaymentPage;