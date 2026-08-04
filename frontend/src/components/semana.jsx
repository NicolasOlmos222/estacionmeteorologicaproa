import React, { useState } from 'react';
import Dia from './dia';

function Semana({ semana }) {
    const [expandida, setExpandida] = useState(false);

    const fechaInicioStr = new Date(semana.fecha_inicio).toLocaleDateString('es-AR');
    const fechaFinStr = new Date(semana.fecha_fin).toLocaleDateString('es-AR');

    return (
        <div className="semana-card" style={{
            backgroundColor: 'var(--bg-tarjeta)',
            border: '1px solid var(--borde)',
            borderRadius: '12px',
            marginBottom: '20px',
            padding: '20px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer'
            }} onClick={() => setExpandida(!expandida)}>
                <h3 style={{ 
                    margin: 0, 
                    color: 'var(--texto-principal)', 
                    fontSize: '1.1rem',
                    fontWeight: '600'
                }}>
                    Semana: {fechaInicioStr} al {fechaFinStr}
                </h3>
                <button 
                    className="btn-control btn-off" 
                    style={{ 
                        width: 'auto', 
                        padding: '6px 12px', 
                        fontSize: '0.85rem',
                        margin: 0
                    }}
                >
                    {expandida ? 'Colapsar' : 'Mostrar Dias'}
                </button>
            </div>

            {expandida && (
                <div style={{ 
                    marginTop: '16px', 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: '12px',
                    justifyContent: 'flex-start'
                }}>
                    {semana.dias && semana.dias.length > 0 ? (
                        semana.dias.map((dia) => (
                            <Dia key={dia.id} dia={dia} />
                        ))
                    ) : (
                        <p style={{ color: 'var(--texto-secundario)', width: '100%', margin: 0 }}>
                            No hay dias registrados para esta semana.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}

export default Semana;
