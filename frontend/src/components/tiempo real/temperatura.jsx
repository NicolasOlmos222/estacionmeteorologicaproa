function Temperatura({ temperatura }) {
    return (
        <div className="sensor-card">
            <span className="sensor-title">Temperatura</span>
            <div className="sensor-value-group">
                <span className="sensor-value">{temperatura ?? 0}</span>
                <span className="sensor-unit">°C</span>
            </div>
            <span className="sensor-status-badge active">Ambiente</span>
        </div>
    );
}

export default Temperatura;