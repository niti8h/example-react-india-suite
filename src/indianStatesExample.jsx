import React, { useState } from 'react';
import { useReactIndiaSuite } from 'react-india-suite';

const IndianStatesExample = () => {
    const { indiaStates } = useReactIndiaSuite();
    const [selectedState, setSelectedState] = useState(null);
    const [districts, setDistricts] = useState([]);

    const handleStateChange = (e) => {
        const stateCode = e.target.value;
        if (!stateCode) {
            setSelectedState(null);
            setDistricts([]);
            return;
        }

        const found = indiaStates.findState(stateCode);
        setSelectedState(found);
        if (found) {
            setDistricts(indiaStates.findDistrict(found.name));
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
        select: {
            width: '100%',
            padding: '14px 16px',
            borderRadius: '8px',
            border: '1px solid #ddd',
            fontSize: '16px',
            outline: 'none',
            marginBottom: '20px',
            backgroundColor: '#fff',
            cursor: 'pointer',
            color: 'black'
        },
        stateCard: {
            backgroundColor: '#f8f9fa',
            borderRadius: '12px',
            padding: '20px',
            border: '1px solid #eee',
            marginBottom: '20px'
        },
        districtGrid: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
            maxHeight: '300px',
            overflowY: 'auto',
            paddingRight: '5px'
        },
        districtItem: {
            backgroundColor: '#fff',
            padding: '10px 14px',
            borderRadius: '8px',
            border: '1px solid #eaeaea',
            fontSize: '14px',
            color: '#333',
            boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
        },
        tag: {
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600',
            backgroundColor: '#e6f0ff',
            color: '#0052cc',
            marginLeft: '10px'
        }
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={{ margin: '0 0 8px', color: 'black', fontSize: '24px' }}>Indian States & Districts</h1>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>Select a State or UT to view its districts</p>
            </header>

            <select style={styles.select} onChange={handleStateChange} defaultValue="">
                <option value="" disabled>-- Select a State / Union Territory --</option>
                {indiaStates.states.map(s => (
                    <option key={s.code} value={s.code}>
                        {s.name}
                    </option>
                ))}
            </select>

            {selectedState && (
                <div style={styles.stateCard}>
                    <div style={{ fontSize: '20px', fontWeight: '700', color: '#1a1a1a', marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                        {selectedState.name}
                        <span style={styles.tag}>{selectedState.type}</span>
                    </div>
                    <div style={{ fontSize: '14px', color: '#666' }}>
                        <strong>Code:</strong> {selectedState.code} | <strong>Symbol:</strong> {selectedState.symbol}
                    </div>
                </div>
            )}

            {districts.length > 0 && (
                <div>
                    <h3 style={{ fontSize: '15px', color: '#444', marginBottom: '15px' }}>
                        Districts ({districts.length})
                    </h3>
                    <div style={styles.districtGrid}>
                        {districts.map((d, index) => (
                            <div key={index} style={styles.districtItem}>
                                {d}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default IndianStatesExample;
