function Humedad({ humedad }) {
    return (
        <div className="sensor-card">
            <span className="sensor-title">Humedad</span>
            <div className="sensor-value-group">
                <span className="sensor-value">{humedad ?? 0}</span>
                <span className="sensor-unit">%</span>
            </div>
            <span className="sensor-status-badge active">Relativa</span>
        </div>
    );
}

export default Humedad;