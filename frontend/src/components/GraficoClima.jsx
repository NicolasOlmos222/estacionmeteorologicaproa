import React, { useEffect, useState } from 'react';

function GraficoClima() {
    const [historico, setHistorico] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const obtenerHistorial = () => {
            fetch('http://localhost:3000/api/clima/historial')
                .then(res => res.json())
                .then(data => {
                    if (Array.isArray(data)) {
                        // Tomar las últimas 30 lecturas y ordenarlas cronológicamente
                        const lecturasRecientes = data.slice(0, 30).reverse();
                        setHistorico(lecturasRecientes);
                    }
                    setCargando(false);
                })
                .catch(err => {
                    console.error("Error al obtener historial para graficos:", err);
                    setCargando(false);
                });
        };

        obtenerHistorial();
        const intervalo = setInterval(obtenerHistorial, 5000); // Actualizar cada 5s
        return () => clearInterval(intervalo);
    }, []);

    useEffect(() => {
        if (historico.length === 0 || !window.CanvasJS) return;

        const dataPointsTemp = historico.map(h => ({
            x: new Date(h.fecha),
            y: parseFloat(h.temperatura)
        }));

        const dataPointsHumedad = historico.map(h => ({
            x: new Date(h.fecha),
            y: parseFloat(h.humedad)
        }));

        const dataPointsLuz = historico.map(h => ({
            x: new Date(h.fecha),
            y: parseFloat(h.luz)
        }));

        const chart = new window.CanvasJS.Chart("chartContainer", {
            theme: "dark2",
            backgroundColor: "#202024", // Coincide con var(--bg-tarjeta)
            title: {
                text: "Evolucion de Variables Climaticas",
                fontFamily: "Segoe UI, sans-serif",
                fontSize: 18,
                fontColor: "#e1e1e6",
                fontWeight: "600",
                margin: 15
            },
            axisX: {
                valueFormatString: "HH:mm:ss",
                labelFontColor: "#7c7c8a",
                gridColor: "#29292e",
                lineColor: "#29292e",
                tickColor: "#29292e"
            },
            axisY: {
                title: "Temperatura (C) / Humedad (%)",
                labelFontColor: "#7c7c8a",
                titleFontColor: "#7c7c8a",
                gridColor: "#29292e",
                lineColor: "#29292e",
                tickColor: "#29292e"
            },
            axisY2: {
                title: "Luz (Lux)",
                labelFontColor: "#7c7c8a",
                titleFontColor: "#7c7c8a",
                gridColor: "#29292e",
                lineColor: "#29292e",
                tickColor: "#29292e"
            },
            toolTip: {
                shared: true
            },
            legend: {
                cursor: "pointer",
                fontColor: "#e1e1e6"
            },
            data: [
                {
                    type: "spline",
                    name: "Temperatura",
                    showInLegend: true,
                    yValueFormatString: "#,##0.## C",
                    dataPoints: dataPointsTemp,
                    color: "#f75a68"
                },
                {
                    type: "spline",
                    name: "Humedad",
                    showInLegend: true,
                    yValueFormatString: "#,##0.## '%'",
                    dataPoints: dataPointsHumedad,
                    color: "#00b37e"
                },
                {
                    type: "spline",
                    name: "Luz",
                    axisYType: "secondary",
                    showInLegend: true,
                    yValueFormatString: "#,##0.## Lux",
                    dataPoints: dataPointsLuz,
                    color: "#ffc107"
                }
            ]
        });

        chart.render();
    }, [historico]);

    return (
        <div style={{
            backgroundColor: '#202024',
            border: '1px solid #29292e',
            borderRadius: '12px',
            padding: '20px',
            marginTop: '25px',
            width: '100%',
            boxSizing: 'border-box'
        }}>
            {cargando ? (
                <p style={{ textAlign: 'center', color: 'var(--texto-secundario)' }}>Cargando graficos...</p>
            ) : (
                <div id="chartContainer" style={{ height: "350px", width: "100%" }}></div>
            )}
        </div>
    );
}

export default GraficoClima;
