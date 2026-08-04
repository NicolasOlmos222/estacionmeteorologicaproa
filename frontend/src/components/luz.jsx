import React from 'react';

// Importar todos los assets de reloj de manera estática y ansiosa (eager) con Vite
const clockImages = import.meta.glob('../assets/clock_*.png', { eager: true });

function Luz({ luz }) {
    // Validar y asegurar que luz sea un número válido
    const valorLux = typeof luz === 'number' && !isNaN(luz) ? luz : 0;
    
    // Convertir de Luxes de vuelta a la escala ADC (0-1023) usando la inversa matemática:
    // Lux = (50 * ADC) / (1023 - ADC)  =>  ADC = (1023 * Lux) / (Lux + 50)
    const adc = valorLux <= 0 ? 0 : (1023 * valorLux) / (valorLux + 50);

    // Calcular categoría dividiendo por 32 (de 0 a 31)
    const categoria = Math.min(31, Math.max(0, Math.floor(adc / 32)));
    
    // clock_00 es nivel de luz más alto (categoría 31), clock_31 es el más oscuro (categoría 0)
    const clockIndex = 31 - categoria;
    
    // Formatear a dos dígitos, ej: "00", "01", ..., "31"
    const formattedIndex = String(clockIndex).padStart(2, '0');
    
    // Obtener la URL de la imagen del glob importado
    const imagePath = `../assets/clock_${formattedIndex}.png`;
    const clockImage = clockImages[imagePath]?.default || '';

    return (
        <div className="sensor-card">
            <h1>Luz: {valorLux} Lux</h1>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '15px' }}>
                {clockImage && (
                    <img 
                        src={clockImage} 
                        alt={`Reloj nivel ${formattedIndex}`} 
                        style={{ 
                            height: '64px', 
                            width: '64px', 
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
