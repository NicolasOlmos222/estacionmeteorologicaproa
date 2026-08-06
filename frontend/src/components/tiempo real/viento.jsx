function Viento({ velocidadViento }) {
    return (
        <div className="sensor-card">
            <span className="sensor-title">Viento</span>
            <div className="sensor-value-group">
                <span className="sensor-value">{velocidadViento || 0}</span>
                <span className="sensor-unit">m/s</span>
            </div>
            <span className="sensor-status-badge active">Velocidad</span>
        </div>
    );
}

export default Viento;