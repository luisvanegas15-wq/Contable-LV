// Calculadoras · Contable LV (valores 2026)
var V26 = { uvt:52374, sm:1750905, aux:249095 };
var BLOQUEO_MESES = false; // poner en true para que cada mes se abra solo al terminar el anterior

var RETE = [ // concepto, base mínima (UVT), tarifa declarante, tarifa no declarante, nota
 ['Compras generales', 10, 0.025, 0.035, ''],
 ['Servicios generales', 2, 0.04, 0.06, ''],
 ['Arrendamiento de bienes inmuebles', 10, 0.035, 0.035, ''],
 ['Arrendamiento de bienes muebles', 0, 0.04, 0.04, ''],
 ['Honorarios a persona jurídica', 0, 0.11, 0.11, ''],
 ['Honorarios a persona natural', 0, 0.10, 0.10, '11 % si los contratos con esa persona superan 3.300 UVT en el año.'],
 ['Servicio de transporte de carga', 2, 0.01, 0.01, ''],
 ['Servicios de hoteles y restaurantes', 2, 0.035, 0.035, '']
];

function r0(x){ return Math.round(x); }
function dias360(a, b){ // días entre dos fechas con meses de 30 días (incluye ambos extremos)
  var d1 = Math.min(a.getDate(), 30), d2 = Math.min(b.getDate(), 30);
  return (b.getFullYear() - a.getFullYear()) * 360 + (b.getMonth() - a.getMonth()) * 30 + (d2 - d1) + 1;
}

var CALCS = [
 {id:'rete', n:'Retención en la fuente', ico:'✂️', d:'Calcula la retención según el concepto, la base mínima y si el tercero es declarante.',
  campos:[{id:'c', l:'Concepto', t:'sel', op:RETE.map(function(r){ return r[0]; })}, {id:'dec', l:'¿El tercero es declarante de renta?', t:'sel', op:['Sí','No']}, {id:'v', l:'Valor del pago (antes de IVA)', t:'num', v:3000000}],
  calc:function(x){
    var r = RETE.filter(function(k){ return k[0] === x.c; })[0] || RETE[0], base = r[1] * V26.uvt, t = x.dec === 'No' ? r[3] : r[2];
    var aplica = x.v >= base, ret = aplica ? r0(x.v * t) : 0;
    return [['Base mínima', r[1] ? r[1] + ' UVT = ' + pesos(base) : 'Sin base mínima'], ['Tarifa', (t*100).toLocaleString('es-CO') + ' %'], ['¿Se practica retención?', aplica ? 'Sí' : 'No, el pago es menor que la base'], ['Retención', pesos(ret), 1], ['Valor a pagar al tercero', pesos(x.v - ret), 1]].concat(r[4] ? [['Nota', r[4]]] : []);
  }, nota:'Bases vigentes desde el 1 de julio de 2026 (Decreto 572 de 2025). Las bases y tarifas cambian: verifica la tabla vigente.'},

 {id:'iva', n:'IVA', ico:'🧾', d:'Saca el IVA de un precio, o súmalo a un valor sin IVA.',
  campos:[{id:'m', l:'¿Qué valor tienes?', t:'sel', op:['Valor sin IVA','Valor con IVA incluido']}, {id:'t', l:'Tarifa', t:'sel', op:['19 %','5 %']}, {id:'v', l:'Valor', t:'num', v:119000}],
  calc:function(x){
    var t = x.t === '5 %' ? 0.05 : 0.19, base = x.m === 'Valor sin IVA' ? x.v : x.v / (1 + t), iva = base * t;
    return [['Base (sin IVA)', pesos(r0(base))], ['IVA', pesos(r0(iva)), 1], ['Total con IVA', pesos(r0(base + iva)), 1]];
  }},

 {id:'nom', n:'Nómina de un trabajador', ico:'👷', d:'Devengado, deducciones, neto, prestaciones y costo para la empresa.',
  campos:[{id:'s', l:'Salario mensual', t:'num', v:2000000}, {id:'d', l:'Días trabajados en el mes', t:'num', v:30}, {id:'ex', l:'¿Empresa exonerada (art. 114-1 E.T.)?', t:'sel', op:['Sí','No']}, {id:'arl', l:'Clase de riesgo ARL', t:'sel', op:['I (0,522 %)','II (1,044 %)','III (2,436 %)','IV (4,350 %)','V (6,960 %)']}],
  calc:function(x){
    var dias = Math.max(0, Math.min(30, x.d)), sal = x.s / 30 * dias, aux = x.s <= 2 * V26.sm ? V26.aux / 30 * dias : 0;
    var salud = sal * 0.04, pen = sal * 0.04, neto = sal + aux - salud - pen;
    var arlT = [0.00522, 0.01044, 0.02436, 0.0435, 0.0696][['I','II','III','IV','V'].indexOf(x.arl.split(' ')[0])];
    var exo = x.ex === 'Sí' && x.s < 10 * V26.sm;
    var sE = exo ? 0 : sal * 0.085, pE = sal * 0.12, arl = sal * arlT, caja = sal * 0.04, icbf = exo ? 0 : sal * 0.03, sena = exo ? 0 : sal * 0.02;
    var ces = (sal + aux) * 0.0833, int = ces * 0.12, prima = (sal + aux) * 0.0833, vac = sal * 0.0417;
    var costo = sal + aux + sE + pE + arl + caja + icbf + sena + ces + int + prima + vac;
    return [['Salario devengado', pesos(r0(sal))], ['Auxilio de transporte', pesos(r0(aux))], ['(−) Salud 4 %', pesos(r0(salud))], ['(−) Pensión 4 %', pesos(r0(pen))], ['Neto a pagar', pesos(r0(neto)), 1],
      ['Salud empleador 8,5 %', pesos(r0(sE))], ['Pensión empleador 12 %', pesos(r0(pE))], ['ARL', pesos(r0(arl))], ['Caja 4 %', pesos(r0(caja))], ['ICBF 3 %', pesos(r0(icbf))], ['SENA 2 %', pesos(r0(sena))],
      ['Cesantías', pesos(r0(ces))], ['Intereses sobre cesantías', pesos(r0(int))], ['Prima', pesos(r0(prima))], ['Vacaciones', pesos(r0(vac))], ['Costo total para la empresa', pesos(r0(costo)), 1]];
  }, nota:'Salario mínimo 2026 $1.750.905 y auxilio de transporte $249.095. El auxilio aplica hasta 2 salarios mínimos.'},

 {id:'liq', n:'Liquidación de contrato', ico:'📑', d:'Prestaciones proporcionales al terminar un contrato (sin indemnización).',
  campos:[{id:'s', l:'Salario mensual', t:'num', v:2000000}, {id:'i', l:'Fecha de inicio del periodo a liquidar', t:'date', v:'2026-01-01'}, {id:'f', l:'Fecha de retiro', t:'date', v:'2026-06-30'}, {id:'vt', l:'Días de vacaciones ya disfrutados en ese periodo', t:'num', v:0}],
  calc:function(x){
    var a = new Date(x.i + 'T00:00:00'), b = new Date(x.f + 'T00:00:00');
    if (isNaN(a) || isNaN(b) || b < a) return [['Revisa las fechas', 'La fecha de retiro debe ser posterior al inicio']];
    var dias = dias360(a, b), aux = x.s <= 2 * V26.sm ? V26.aux : 0, base = x.s + aux;
    var semIni = new Date(b.getFullYear(), b.getMonth() < 6 ? 0 : 6, 1), dSem = dias360(semIni > a ? semIni : a, b);
    var ces = base * dias / 360, int = ces * dias * 0.12 / 360, prima = base * dSem / 360;
    var dVac = Math.max(0, dias * 15 / 360 - x.vt), vac = x.s / 30 * dVac;
    return [['Días liquidados (año de 360)', dias + ' días'], ['Cesantías', pesos(r0(ces))], ['Intereses sobre cesantías', pesos(r0(int))], ['Prima (semestre actual: ' + dSem + ' días)', pesos(r0(prima))], ['Vacaciones (' + dVac.toFixed(2).replace('.', ',') + ' días)', pesos(r0(vac))], ['Total prestaciones', pesos(r0(ces + int + prima + vac)), 1]];
  }, nota:'Supone que el periodo está dentro de un mismo año y que no se han pagado cesantías ni prima de ese periodo. No incluye salarios pendientes ni indemnización.'},

 {id:'cre', n:'Crédito y tasas de interés', ico:'🏦', d:'Cuota fija mensual de un crédito y conversión de tasas.',
  campos:[{id:'p', l:'Valor del préstamo', t:'num', v:10000000}, {id:'ea', l:'Tasa efectiva anual (%)', t:'num', v:24}, {id:'n', l:'Plazo en meses', t:'num', v:24}],
  calc:function(x){
    var im = Math.pow(1 + x.ea / 100, 1 / 12) - 1, n = Math.max(1, x.n), cuota = im === 0 ? x.p / n : x.p * im / (1 - Math.pow(1 + im, -n));
    return [['Tasa mensual equivalente', (im * 100).toFixed(4).replace('.', ',') + ' %'], ['Tasa nominal anual mes vencido', (im * 1200).toFixed(2).replace('.', ',') + ' %'], ['Cuota fija mensual', pesos(r0(cuota)), 1], ['Total pagado', pesos(r0(cuota * n))], ['Total intereses', pesos(r0(cuota * n - x.p)), 1]];
  }},

 {id:'dep', n:'Depreciación en línea recta', ico:'🚚', d:'Depreciación anual, mensual y valor en libros.',
  campos:[{id:'c', l:'Costo del activo', t:'num', v:60000000}, {id:'r', l:'Valor residual', t:'num', v:10000000}, {id:'v', l:'Vida útil (años)', t:'num', v:5}, {id:'u', l:'Años ya usados', t:'num', v:2}],
  calc:function(x){
    var anual = x.v > 0 ? (x.c - x.r) / x.v : 0, usados = Math.min(Math.max(x.u, 0), x.v);
    return [['Depreciación anual', pesos(r0(anual)), 1], ['Depreciación mensual', pesos(r0(anual / 12))], ['Depreciación acumulada', pesos(r0(anual * usados))], ['Valor en libros', pesos(r0(x.c - anual * usados)), 1]];
  }},

 {id:'san', n:'Sanción por extemporaneidad', ico:'⏰', d:'Sanción por presentar una declaración después del plazo (art. 641 E.T.).',
  campos:[{id:'i', l:'Impuesto a cargo de la declaración', t:'num', v:4000000}, {id:'m', l:'Meses o fracción de retraso', t:'num', v:2}],
  calc:function(x){
    var s = Math.min(x.i * 0.05 * Math.max(0, x.m), x.i), min = 10 * V26.uvt, fin = Math.max(s, min);
    return [['5 % por mes o fracción', pesos(r0(s))], ['Sanción mínima (10 UVT)', pesos(min)], ['Sanción a pagar', pesos(Math.round(fin / 1000) * 1000), 1]];
  }, nota:'Antes de un emplazamiento. Cuando no hay impuesto a cargo se calcula sobre ingresos brutos. La sanción puede reducirse por gradualidad (art. 640). Valor aproximado al múltiplo de mil.'},

 {id:'uvt', n:'UVT ↔ pesos', ico:'🔁', d:'Convierte UVT a pesos y pesos a UVT con la UVT 2026.',
  campos:[{id:'m', l:'¿Qué quieres convertir?', t:'sel', op:['UVT a pesos','Pesos a UVT']}, {id:'v', l:'Valor', t:'num', v:1400}],
  calc:function(x){
    return x.m === 'UVT a pesos' ? [['UVT 2026', pesos(V26.uvt)], ['Resultado', pesos(r0(x.v * V26.uvt)), 1]] : [['UVT 2026', pesos(V26.uvt)], ['Resultado', (x.v / V26.uvt).toFixed(2).replace('.', ',') + ' UVT', 1]];
  }, nota:'Ejemplo: 1.400 UVT es el tope de ingresos para declarar renta.'}
];
