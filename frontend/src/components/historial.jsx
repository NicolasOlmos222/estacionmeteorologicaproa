import { useState, useEffect } from 'react';
import Semana from './semana';

function Historial() {
    const [semanas, setSemanas] = useState([]);
    const [pagina, setPagina] = useState(0);
    const [cargando, setCargando] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    
    // Estados para exportacion a Excel
    const [mesExportar, setMesExportar] = useState(() => {
        const hoy = new Date();
        const anio = hoy.getFullYear();
        const mes = String(hoy.getMonth() + 1).padStart(2, '0');
        return `${anio}-${mes}`;
    });
    const [exportando, setExportando] = useState(false);
    const [mensajeError, setMensajeError] = useState('');

    // Cargar la pagina especifica de semanas
    const cargarPagina = (numPagina) => {
        if (cargando) return;
        setCargando(true);

        fetch(`http://localhost:3000/api/clima/historial-semanas?page=${numPagina}`)
            .then(res => res.json())
            .then(data => {
                if (data.length === 0 && numPagina > 0) {
                    // Si intentamos ir a una pagina vacia, nos quedamos en la actual
                    setHasMore(false);
                    setCargando(false);
                    return;
                }

                setSemanas(data);
                setPagina(numPagina);
                
                // Si recibimos menos de 4 semanas, ya no hay mas en la BD
                if (data.length < 4) {
                    setHasMore(false);
                } else {
                    setHasMore(true);
                }
                setCargando(false);
            })
            .catch(err => {
                console.error("Error al cargar semanas:", err);
                setCargando(false);
            });
    };

    useEffect(() => {
        cargarPagina(0);
    }, []);

    const paginaAnterior = () => {
        if (pagina > 0) {
            cargarPagina(pagina - 1);
        }
    };

    const paginaSiguiente = () => {
        if (hasMore) {
            cargarPagina(pagina + 1);
        }
    };

    // Descargar reporte mensual en Excel
    const descargarExcel = async () => {
        setExportando(true);
        setMensajeError('');
        try {
            const respuesta = await fetch(`http://localhost:3000/api/clima/exportar?mes=${mesExportar}`);
            if (!respuesta.ok) {
                const data = await respuesta.json();
                throw new Error(data.error || 'Error al descargar el archivo.');
            }
            
            const blob = await respuesta.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `historial_clima_${mesExportar}.xlsx`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error al exportar Excel:", error);
            setMensajeError(error.message);
        } finally {
            setExportando(false);
        }
    };

    return (
        <div style={{ marginTop: '30px', fontFamily: 'inherit' }}>
            <h2 style={{ color: 'var(--texto-principal)', fontSize: '1.4rem', fontWeight: '600', marginBottom: '20px' }}>
                Historial de Clima por Semanas
            </h2>

            {/* Tarjeta de Descarga */}
            <div style={{
                backgroundColor: 'var(--bg-tarjeta)',
                border: '1px solid var(--borde)',
                borderRadius: '12px',
                padding: '24px',
                marginBottom: '20px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
                <h3 style={{ margin: '0 0 10px 0', color: 'var(--texto-principal)', fontSize: '1.15rem', fontWeight: 500 }}>
                    Descargar Reporte Mensual
                </h3>
                <p style={{ margin: '0 0 15px 0', color: 'var(--texto-secundario)', fontSize: '0.9rem' }}>
                    Seleccione un mes para exportar el historial de lecturas a un archivo Excel.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <input 
                        type="month" 
                        value={mesExportar}
                        onChange={(e) => setMesExportar(e.target.value)}
                        style={{
                            padding: '10px 14px',
                            borderRadius: '8px',
                            border: '1px solid var(--borde)',
                            fontSize: '0.95rem',
                            fontFamily: 'inherit',
                            backgroundColor: 'var(--bg-principal)',
                            color: 'var(--texto-principal)',
                            outline: 'none'
                        }}
                    />
                    <button 
                        onClick={descargarExcel}
                        disabled={exportando}
                        style={{
                            padding: '10px 18px',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            backgroundColor: exportando ? '#29292e' : 'var(--color-accento)',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: exportando ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s ease-in-out'
                        }}
                    >
                        {exportando ? 'Generando archivo...' : 'Descargar Excel'}
                    </button>
                </div>
                {mensajeError && (
                    <p style={{ margin: '12px 0 0 0', color: '#f75a68', fontSize: '0.9rem', fontWeight: '600' }}>
                        {mensajeError}
                    </p>
                )}
            </div>

            {/* Listado de Semanas */}
            <div style={{ marginTop: '20px' }}>
                {cargando && semanas.length === 0 ? (
                    <p style={{ color: 'var(--texto-secundario)', textAlign: 'center' }}>Cargando semanas...</p>
                ) : semanas.length === 0 ? (
                    <p style={{ color: 'var(--texto-secundario)', textAlign: 'center' }}>
                        No hay registros semanales consolidados todavia.
                    </p>
                ) : (
                    semanas.map((semana) => (
                        <Semana key={semana.id} _semana_id={semana.id} semana={semana} />
                    ))
                )}
            </div>

            {/* Controles de Paginacion */}
            {semanas.length > 0 && (
                <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    gap: '16px', 
                    marginTop: '25px', 
                    marginBottom: '40px' 
                }}>
                    <button 
                        onClick={paginaAnterior} 
                        disabled={pagina === 0 || cargando}
                        className="btn-control btn-off"
                        style={{ 
                            width: 'auto', 
                            padding: '8px 16px', 
                            margin: 0,
                            cursor: (pagina === 0 || cargando) ? 'not-allowed' : 'pointer' 
                        }}
                    >
                        Anterior
                    </button>
                    <span style={{ color: 'var(--texto-principal)', fontSize: '0.95rem' }}>
                        Pagina {pagina + 1}
                    </span>
                    <button 
                        onClick={paginaSiguiente} 
                        disabled={!hasMore || semanas.length < 4 || cargando}
                        className="btn-control btn-off"
                        style={{ 
                            width: 'auto', 
                            padding: '8px 16px', 
                            margin: 0,
                            cursor: (!hasMore || semanas.length < 4 || cargando) ? 'not-allowed' : 'pointer' 
                        }}
                    >
                        Siguiente
                    </button>
                </div>
            )}
        </div>
    );
}

export default Historial;