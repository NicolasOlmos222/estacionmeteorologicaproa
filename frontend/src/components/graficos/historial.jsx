import { useState, useEffect } from 'react';
import './historial.css';

function Historial() {
    const [semanas, setSemanas] = useState([]);
    const [semanaIndex, setSemanaIndex] = useState(0);
    const [paginaBackend, setPaginaBackend] = useState(0);
    const [cargando, setCargando] = useState(true);
    const [hasMore, setHasMore] = useState(true);

    // Estados para exportación a Excel
    const [mesExportar, setMesExportar] = useState(() => {
        const hoy = new Date();
        const anio = hoy.getFullYear();
        const mes = String(hoy.getMonth() + 1).padStart(2, '0');
        return `${anio}-${mes}`;
    });
    const [exportando, setExportando] = useState(false);
    const [mensajeError, setMensajeError] = useState('');

    // Cargar bloque inicial de semanas
    useEffect(() => {
        let isMounted = true;
        setCargando(true);

        fetch(`http://localhost:3000/api/clima/historial-semanas?page=0`)
            .then(res => res.json())
            .then(data => {
                if (!isMounted) return;
                if (data.length < 4) {
                    setHasMore(false);
                }
                setSemanas(data);
                setSemanaIndex(0);
                setPaginaBackend(0);
                setCargando(false);
            })
            .catch(err => {
                if (!isMounted) return;
                console.error("Error al cargar historial por semanas:", err);
                setCargando(false);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    // Cargar más semanas del backend si es necesario
    const cargarMasSemanasDelBackend = async (siguientePagina) => {
        setCargando(true);
        try {
            const res = await fetch(`http://localhost:3000/api/clima/historial-semanas?page=${siguientePagina}`);
            const data = await res.json();
            if (data.length < 4) {
                setHasMore(false);
            }
            if (data.length > 0) {
                setSemanas(prev => [...prev, ...data]);
                setPaginaBackend(siguientePagina);
                setSemanaIndex(prev => prev + 1);
            }
        } catch (err) {
            console.error("Error al cargar más semanas:", err);
        } finally {
            setCargando(false);
        }
    };

    // Navegar a la semana anterior (más antigua)
    const irAAnterior = () => {
        const siguienteIndex = semanaIndex + 1;
        if (siguienteIndex < semanas.length) {
            setSemanaIndex(siguienteIndex);
        } else if (hasMore) {
            cargarMasSemanasDelBackend(paginaBackend + 1);
        }
    };

    // Navegar a la semana siguiente (más reciente)
    const irASiguiente = () => {
        if (semanaIndex > 0) {
            setSemanaIndex(semanaIndex - 1);
        }
    };

    // Función para descargar reporte mensual en Excel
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

    const semanaActual = semanas[semanaIndex];

    return (
        <div className="historial-container">
            <h2 className="historial-header-title">
                Historial de Clima por Semanas
            </h2>

            {/* Tarjeta de Exportación a Excel */}
            <div className="export-card">
                <h3 className="export-card-title">Descargar Reporte Mensual</h3>
                <p className="export-card-desc">
                    Seleccione un mes para exportar el historial de lecturas climáticas a un archivo Excel.
                </p>
                <div className="export-form">
                    <input
                        type="month"
                        value={mesExportar}
                        onChange={(e) => setMesExportar(e.target.value)}
                        className="export-input"
                    />
                    <button
                        onClick={descargarExcel}
                        disabled={exportando}
                        className="export-button"
                    >
                        {exportando ? 'Generando archivo...' : 'Descargar Excel'}
                    </button>
                </div>
                {mensajeError && (
                    <p className="export-error">{mensajeError}</p>
                )}
            </div>

            {/* Contenedor de la Semana Unica Actual */}
            {cargando && semanas.length === 0 ? (
                <div className="historial-loading">Cargando registros climáticos...</div>
            ) : !semanaActual ? (
                <div className="historial-empty">No hay registros semanales consolidados.</div>
            ) : (
                <div className="semana-vista-unica">
                    <div className="semana-header-info">
                        <h3 className="semana-titulo-actual">
                            {semanaIndex === 0 ? 'Última Semana Reciente' : `Semana Anterior (ID: ${semanaActual.id})`}
                        </h3>
                        <span className="semana-fechas-rango">
                            {new Date(semanaActual.fecha_inicio).toLocaleDateString()} al {new Date(semanaActual.fecha_fin).toLocaleDateString()}
                        </span>
                    </div>

                    {/* Rejilla de 7 Columnas Verticales de Días (Boceto del Usuario) */}
                    <div className="semana-dias-grid">
                        {semanaActual.dias.map((dia, idx) => (
                            <div key={dia.id || idx} className="dia-card-columna">
                                <div className="dia-card-header">
                                    <span className="dia-etiqueta">Día {idx + 1}</span>
                                    <span className="dia-fecha">{new Date(dia.fecha).toLocaleDateString()}</span>
                                </div>

                                <div className="dia-metricas">
                                    <div className="metrica-bloque">
                                        <span className="metrica-label">Temp Máx</span>
                                        <span className="metrica-val val-temp-max">{dia.temperatura_max}°C</span>
                                    </div>
                                    <div className="metrica-bloque">
                                        <span className="metrica-label">Temp Mín</span>
                                        <span className="metrica-val val-temp-min">{dia.temperatura_min}°C</span>
                                    </div>
                                    <div className="metrica-bloque">
                                        <span className="metrica-label">Sens Máx</span>
                                        <span className="metrica-val val-sens-max">{dia.sensacion_max}°C</span>
                                    </div>
                                    <div className="metrica-bloque">
                                        <span className="metrica-label">Sens Mín</span>
                                        <span className="metrica-val val-sens-min">{dia.sensacion_min}°C</span>
                                    </div>
                                    <div className="metrica-bloque">
                                        <span className="metrica-label">Humedad Prom</span>
                                        <span className="metrica-val val-humedad">{Number(dia.humedad_prom).toFixed(1)}%</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Botonera Inferior (Anterior e Izquierda / Siguiente a la Derecha segun Boceto) */}
                    <div className="historial-bottom-nav">
                        <button
                            onClick={irAAnterior}
                            disabled={!hasMore && semanaIndex >= semanas.length - 1}
                            className="historial-btn-nav btn-anterior"
                        >
                            Anterior
                        </button>

                        <button
                            onClick={irASiguiente}
                            disabled={semanaIndex === 0}
                            className="historial-btn-nav btn-siguiente"
                        >
                            Siguiente
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Historial;