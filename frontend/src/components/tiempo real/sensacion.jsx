function IndiceDeCalor({ indiceDeCalor }) {
    return (
        <div className="sensor-card">
            <span className="sensor-title">Sensación Térmica</span>
            <div className="sensor-value-group">
                <span className="sensor-value">{indiceDeCalor ?? 0}</span>
                <span className="sensor-unit">°C</span>
            </div>
            <span className="sensor-status-badge active">Índice de Calor</span>
        </div>
    );
}

export default IndiceDeCalor;