import React from 'react';

function Dia({ dia }) {
    // Formatear la fecha en español, ej: "lunes, 3 de agosto"
    const fechaFormateada = new Date(dia.fecha).toLocaleDateString('es-AR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
    });

    return (
        <div className="dia-card" style={{
            backgroundColor: 'var(--bg-principal)',
            border: '1px solid var(--borde)',
            borderRadius: '10px',
            padding: '16px',
            flex: '1',
            minWidth: '190px',
            boxSizing: 'border-box',
            textAlign: 'left',
            boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.2)'
        }}>
            <h4 style={{ 
                margin: '0 0 12px 0', 
                textTransform: 'capitalize', 
                color: 'var(--color-accento)',
                fontSize: '1rem',
                fontWeight: '600',
                borderBottom: '1px solid var(--borde)',
                paddingBottom: '6px'
            }}>
                {fechaFormateada}
            </h4>
            <div style={{ 
                fontSize: '0.9rem', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '6px',
                color: 'var(--texto-principal)' 
            }}>
                <div>
                    <strong style={{ color: 'var(--texto-secundario)' }}>Temp Max:</strong>{' '}
                    <span style={{ color: '#f75a68', fontWeight: 'bold' }}>{dia.temperatura_max}°C</span>
                </div>
                <div>
                    <strong style={{ color: 'var(--texto-secundario)' }}>Temp Min:</strong>{' '}
                    <span style={{ color: '#00b37e', fontWeight: 'bold' }}>{dia.temperatura_min}°C</span>
                </div>
                <div>
                    <strong style={{ color: 'var(--texto-secundario)' }}>Sensacion Max:</strong>{' '}
                    <span>{dia.sensacion_max}°C</span>
                </div>
                <div>
                    <strong style={{ color: 'var(--texto-secundario)' }}>Sensacion Min:</strong>{' '}
                    <span>{dia.sensacion_min}°C</span>
                </div>
                <div>
                    <strong style={{ color: 'var(--texto-secundario)' }}>Humedad Prom:</strong>{' '}
                    <span>{Number(dia.humedad_prom).toFixed(1)}%</span>
                </div>
            </div>
        </div>
    );
}

export default Dia;
