// Maquetas de los paneles privados de clientes: muestran la forma del producto con datos inventados,
// sin exponer los datos reales de cada cliente.

const precios = [12990, 12990, 12990, 12490, 12490, 12490, 12490, 11990, 11990, 11990, 11490, 11490];

function LineaEscalonada({ valores, alto = 96 }: { valores: number[]; alto?: number }) {
  const ancho = 320;
  const min = Math.min(...valores) - 400;
  const max = Math.max(...valores) + 400;
  const x = (i: number) => (i / (valores.length - 1)) * ancho;
  const y = (v: number) => alto - ((v - min) / (max - min)) * alto;
  let d = `M0 ${y(valores[0])}`;
  valores.forEach((v, i) => { if (i) d += ` H${x(i)} V${y(v)}`; });
  return (
    <svg className="mq-linea" viewBox={`0 0 ${ancho} ${alto}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={`${d} V${alto} H0 Z`} className="mq-linea-area" />
      <path d={d} className="mq-linea-trazo" />
    </svg>
  );
}

export function MaquetaMonitor() {
  const regiones: [string, number][] = [["Metropolitana", 42], ["Biobío", 18], ["Valparaíso", 15], ["Los Lagos", 7]];
  return (
    <div className="mq" aria-hidden="true">
      <div className="mq-barra">
        <b><span className="mq-logo mq-verde" />Monitor de precios</b>
        <span className="mq-pestanas"><span className="activa">Precios</span><span>Stock</span><span>Venta</span><span>Comparar</span></span>
        <span className="mq-tenue">Hoy, 06:00</span>
      </div>
      <div className="mq-cuerpo">
        <div className="mq-indicadores">
          <div><span>Precio típico · placa 15 mm</span><b>$11.490</b><em className="mq-baja">▼ 11,5 % vs. hace 30 días</em></div>
          <div><span>Tiendas con stock</span><b>38<small> de 45</small></b><em>✓ 2 más que ayer</em></div>
        </div>
        <div className="mq-tarjeta">
          <span className="mq-tenue">Precio en los últimos 90 días</span>
          <LineaEscalonada valores={precios} />
        </div>
        <div className="mq-tarjeta mq-filas">
          {regiones.map(([r, n]) => (
            <div key={r}><span>{r}</span><span className="mq-pista"><i style={{ width: `${(n / 42) * 100}%` }} /></span><b>{n}</b></div>
          ))}
        </div>
      </div>
      <span className="mq-sello">Datos de ejemplo</span>
    </div>
  );
}

export function MaquetaPlanta() {
  const meses: [string, number, number, number][] = [
    ["Jul", 52, 22, 14], ["Ago", 58, 20, 16], ["Sep", 55, 25, 17], ["Oct", 63, 24, 19], ["Nov", 68, 27, 21],
  ];
  return (
    <div className="mq" aria-hidden="true">
      <div className="mq-barra">
        <b><span className="mq-logo mq-petroleo" />Gestión de planta</b>
        <span className="mq-pestanas"><span className="activa">Resumen</span><span>Pesajes</span><span>Clientes</span><span>Retiros</span></span>
        <span className="mq-tenue">Talcahuano</span>
      </div>
      <div className="mq-cuerpo">
        <div className="mq-indicadores mq-tres">
          <div><span>Recibido en noviembre</span><b>116<small> t</small></b><em>▲ 7 % vs. octubre</em></div>
          <div><span>Pesajes</span><b>1.284</b><em>✓ sin errores</em></div>
          <div><span>Retiros en locales</span><b>96</b><em>12 cadenas</em></div>
        </div>
        <div className="mq-tarjeta">
          <span className="mq-tenue">Toneladas por material</span>
          <div className="mq-barras">
            {meses.map(([m, c, p, pl]) => (
              <div key={m}>
                <span className="mq-apilada" style={{ height: `${(c + p + pl) * 0.9}px` }}>
                  <i className="mq-pl" style={{ flex: pl }} /><i className="mq-pa" style={{ flex: p }} /><i className="mq-ca" style={{ flex: c }} />
                </span>
                <small>{m}</small>
              </div>
            ))}
          </div>
          <div className="mq-leyenda"><span><i className="mq-ca" />Cartón</span><span><i className="mq-pa" />Papel</span><span><i className="mq-pl" />Plástico</span></div>
        </div>
      </div>
      <span className="mq-sello">Datos de ejemplo</span>
    </div>
  );
}
