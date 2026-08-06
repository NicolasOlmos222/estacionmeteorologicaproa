import React from 'react';

// Carga dinámica de imágenes con Vite import.meta.glob
const clockImages = import.meta.glob('../../assets/clock_*.png', { eager: true, import: 'default' });

function Luz({ luz }) {
    // Calcular categoría dividiendo por 32 (0 a 31)
    const valLuz = Number(luz) || 0;
    const categoria = Math.min(31, Math.max(0, Math.floor(valLuz / 32)));
    
    // clock_00 es nivel de luz más alto (categoría 31), clock_31 es el más oscuro (categoría 0)
    const clockIndex = 31 - categoria;
    const formattedIndex = String(clockIndex).padStart(2, '0');
    
    // Obtener la imagen empaquetada correctamente por Vite
    const clockImage = clockImages[`../../assets/clock_${formattedIndex}.png`];

    return (
        <div className="sensor-card">
            <span className="sensor-title">Luz Solar</span>
            <div className="sensor-value-group">
                <span className="sensor-value">{valLuz}</span>
                <span className="sensor-unit">lx</span>
            </div>
            <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'center' }}>
                {clockImage && (
                    <img 
                        src={clockImage} 
                        alt={`Nivel de luz ${formattedIndex}`} 
                        style={{ 
                            height: '48px', 
                            width: '48px', 
                            imageRendering: 'pixelated',
                            display: 'block'
                        }} 
                    />
                )}
            </div>
        </div>
    );
}

export default Luz;
