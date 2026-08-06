function Lluvia({ lluviaBool, lluviaMm }) {
    return (
        <div className="sensor-card">
            <span className="sensor-title">Precipitación</span>
            <div className="sensor-value-group">
                <span className="sensor-value">{lluviaMm ?? 0}</span>
                <span className="sensor-unit">mm</span>
            </div>
            <span className={`sensor-status-badge ${lluviaBool ? 'active' : ''}`}>
                {lluviaBool ? 'Lluvia Detectada' : 'Sin Lluvia'}
            </span>
        </div>
    );
}

export default Lluvia;