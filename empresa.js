// Empresa ficticia · Contable LV
// Café Montaña SAS: acompaña al estudiante durante la carrera. Cada mes es una práctica.
var CUENTAS = {
 '1105':'Caja', '1110':'Bancos', '1305':'Clientes', '1435':'Mercancías no fabricadas por la empresa',
 '1524':'Equipo de oficina', '1592':'Depreciación acumulada', '2205':'Proveedores nacionales',
 '2408':'IVA por pagar', '2505':'Salarios por pagar', '3105':'Capital suscrito y pagado',
 '1355':'Anticipo de impuestos (retenciones a favor)', '2365':'Retención en la fuente por pagar',
 '2370':'Retenciones y aportes de nómina', '2510':'Cesantías consolidadas', '2515':'Intereses sobre cesantías',
 '2520':'Prima de servicios', '2525':'Vacaciones consolidadas',
 '1520':'Maquinaria y equipo', '1705':'Gastos pagados por anticipado', '2105':'Obligaciones financieras (bancos)',
 '5115':'Impuestos (GMF, ICA y otros)', '5130':'Seguros', '5305':'Gastos financieros',
 '1405':'Materias primas', '1410':'Productos en proceso', '1430':'Productos terminados',
 '4120':'Industrias manufactureras (ventas)', '5315':'Gastos extraordinarios (multas y sanciones)',
 '1540':'Flota y equipo de transporte', '2125':'Obligaciones por arrendamiento financiero (leasing)',
 '1399':'Deterioro de cuentas por cobrar', '5199':'Gasto por deterioro de cartera',
 '1365':'Cuentas por cobrar a trabajadores', '5195':'Gastos diversos (caja menor)',
 '3205':'Prima en colocación de acciones', '5140':'Gastos legales',
 '1225':'Inversiones en CDT', '4210':'Ingresos financieros', '5110':'Honorarios',
 '1345':'Intereses por cobrar', '2404':'Impuesto de renta por pagar', '5405':'Impuesto de renta (gasto)', '1950':'Activo por impuesto diferido', '6120':'Costo de ventas: industria manufacturera',
 '4135':'Comercio al por mayor y al por menor', '5105':'Gastos de personal', '5120':'Arrendamientos',
 '5135':'Servicios', '5160':'Depreciaciones', '6135':'Costo de ventas: comercio'
};
// Naturaleza por clase: 1, 5 y 6 débito; 2, 3 y 4 crédito (1592 es crédito aunque sea de clase 1)
function esContra(c){ return c === '1592' || c === '1399'; }
function naturaleza(c){ return esContra(c) || '234'.indexOf(c[0]) > -1 ? 'C' : 'D'; }


// ---------- Nómina de febrero (valores 2026) ----------
var NOMINA = { sm:1750905, aux:249095, arl:0.00522, dias:30,
 emp:[{n:'Camilo Torres · vendedor', s:2000000}, {n:'Laura Gil · administradora', s:3000000}] };
(function(){
  var r = Math.round, S = 0, A = 0, D = 0;
  NOMINA.emp.forEach(function(e){
    e.aux = e.s <= 2*NOMINA.sm ? NOMINA.aux : 0;
    e.salud = r(e.s*0.04); e.pension = r(e.s*0.04);
    e.neto = e.s + e.aux - e.salud - e.pension;
    S += e.s; A += e.aux; D += e.salud + e.pension;
  });
  var T = NOMINA.t = { sal:S, aux:A, dev:S+A, ded:D, neto:S+A-D };
  T.pensE = r(S*0.12); T.saludE = 0; T.arl = r(S*NOMINA.arl); T.caja = r(S*0.04); T.icbf = 0; T.sena = 0;
  T.ces = r((S+A)*0.0833); T.int = r(T.ces*0.12); T.prima = r((S+A)*0.0833); T.vac = r(S*0.0417);
  T.aportes = T.pensE + T.saludE + T.arl + T.caja + T.icbf + T.sena;
  T.gasto = T.dev + T.aportes + T.ces + T.int + T.prima + T.vac;
})();
var NT = NOMINA.t;

var EMPRESA = {
 nombre:'Café Montaña SAS',
 historia:'Valentina y Andrés crearon Café Montaña SAS para vender café empacado y accesorios en su tienda. Tú eres su contador. Cada mes registras las operaciones de la empresa y ves cómo cambian sus estados financieros.',
 meses:[
  {id:'m1', n:'Mes 1 · Enero 2026', t:'Nace la empresa', sem:'Semestres 1 y 2', nota:'En este mes no se incluyen IVA ni retenciones: llegan en el mes 2.',
   ops:[
    {d:'Los socios aportan $30.000.000 que consignan en la cuenta bancaria de la empresa.', l:[['D','1110',30000000],['C','3105',30000000]], h:'Entra dinero al banco (activo) y nace el capital de los socios (patrimonio).'},
    {d:'Se compra de contado equipo de oficina (computador y muebles) por $6.000.000, pagados desde el banco.', l:[['D','1524',6000000],['C','1110',6000000]], h:'Aumenta un activo fijo y disminuye el banco.'},
    {d:'Se compra mercancía a crédito al proveedor por $10.000.000.', l:[['D','1435',10000000],['C','2205',10000000]], h:'Aumenta el inventario y nace una deuda con el proveedor.'},
    {d:'Se vende mercancía de contado por $8.000.000 y el dinero entra al banco.', l:[['D','1110',8000000],['C','4135',8000000]], h:'Entra dinero al banco y se reconoce un ingreso por ventas.'},
    {d:'La mercancía vendida en la operación anterior costó $5.000.000.', l:[['D','6135',5000000],['C','1435',5000000]], h:'Se reconoce el costo de ventas y sale mercancía del inventario.'},
    {d:'Se vende mercancía a crédito a un cliente por $4.000.000.', l:[['D','1305',4000000],['C','4135',4000000]], h:'Nace una cuenta por cobrar y se reconoce un ingreso.'},
    {d:'La mercancía de la venta a crédito costó $2.500.000.', l:[['D','6135',2500000],['C','1435',2500000]], h:'Igual que antes: costo de ventas contra inventario.'},
    {d:'Se paga el arriendo del local de enero: $1.200.000 desde el banco.', l:[['D','5120',1200000],['C','1110',1200000]], h:'Es un gasto del mes que se paga con el banco.'},
    {d:'Se pagan servicios públicos (energía, agua e internet) por $300.000 desde el banco.', l:[['D','5135',300000],['C','1110',300000]], h:'Gasto por servicios pagado con el banco.'},
    {d:'Se abona $6.000.000 al proveedor por transferencia bancaria.', l:[['D','2205',6000000],['C','1110',6000000]], h:'Disminuye la deuda con el proveedor y disminuye el banco.'},
    {d:'El cliente paga $2.000.000 de lo que debía, consignados en el banco.', l:[['D','1110',2000000],['C','1305',2000000]], h:'Entra dinero al banco y disminuye la cuenta por cobrar.'},
    {d:'Se registra la depreciación de enero del equipo de oficina: costo $6.000.000, vida útil 5 años, sin valor residual.', l:[['D','5160',100000],['C','1592',100000]], h:'6.000.000 ÷ 5 años ÷ 12 meses = $100.000. Gasto por depreciación contra depreciación acumulada.'}
   ]}
  ,
  {id:'m2', n:'Mes 2 · Febrero 2026', t:'IVA, retenciones y primera nómina', sem:'Semestres 4 a 6', nota:'Café Montaña es responsable de IVA (19 %) y agente de retención. Usa tarifas de declarantes: compras 2,5 % y arriendo 3,5 %.',
   ops:[
    {d:'Se compra mercancía a crédito por $8.000.000 más IVA del 19 % ($1.520.000). Como agente de retención, Café Montaña le practica al proveedor retención por compras del 2,5 % ($200.000).', l:[['D','1435',8000000],['D','2408',1520000],['C','2365',200000],['C','2205',9320000]], h:'Inventario e IVA descontable al débito. Al crédito, la retención que le debes a la DIAN y lo que le debes al proveedor: 9.520.000 − 200.000.'},
    {d:'Se vende mercancía por $15.000.000 más IVA del 19 % ($2.850.000). El cliente, una empresa, practica retención del 2,5 % ($375.000) y consigna el resto en el banco.', l:[['D','1110',17475000],['D','1355',375000],['C','4135',15000000],['C','2408',2850000]], h:'Al banco entra 17.850.000 − 375.000. La retención que te practicaron es un anticipo de impuestos a tu favor. Al crédito, el ingreso y el IVA generado.'},
    {d:'La mercancía vendida costó $9.000.000.', l:[['D','6135',9000000],['C','1435',9000000]], h:'Costo de ventas contra inventario, como en el mes 1.'},
    {d:'Se paga el arriendo de febrero por $1.200.000. El arrendador es persona natural declarante y no responsable de IVA: se le retiene el 3,5 % ($42.000) y se le transfiere el resto.', l:[['D','5120',1200000],['C','2365',42000],['C','1110',1158000]], h:'El gasto es el valor completo. Al crédito, la retención por pagar a la DIAN y lo que sale del banco.'},
    {d:'Se pagan servicios públicos por $350.000 desde el banco.', l:[['D','5135',350000],['C','1110',350000]], h:'Gasto por servicios contra bancos.'},
    {d:'El cliente del mes 1 paga los $2.000.000 que debía.', l:[['D','1110',2000000],['C','1305',2000000]], h:'Entra dinero al banco y se cancela la cuenta por cobrar.'},
    {d:'Se paga al proveedor el saldo de $4.000.000 que quedó del mes 1.', l:[['D','2205',4000000],['C','1110',4000000]], h:'Disminuye la deuda con el proveedor y el banco.'},
    {tipo:'nomina', d:'Se contrata a Camilo (salario $2.000.000) y a Laura (salario $3.000.000), ambos los 30 días. Liquida la nómina de febrero. La empresa está exonerada de salud del empleador, ICBF y SENA (art. 114-1 E.T.).', h:'Salud y pensión del trabajador: 4 % del salario cada uno. Auxilio de transporte si gana hasta 2 salarios mínimos. Cesantías y prima: 8,33 % de salario más auxilio. Intereses: 12 % de las cesantías. Vacaciones: 4,17 % del salario. Pensión del empleador: 12 %; ARL riesgo I: 0,522 %; caja: 4 %.'},
    {d:'Registra la nómina de febrero con los valores de tu liquidación: el gasto de personal total, lo que se debe a los trabajadores, las retenciones y aportes de nómina, y las prestaciones.', l:[['D','5105',NT.gasto],['C','2505',NT.neto],['C','2370',NT.ded+NT.aportes],['C','2510',NT.ces],['C','2515',NT.int],['C','2520',NT.prima],['C','2525',NT.vac]], h:'Gasto de personal = devengado + aportes del empleador + prestaciones. En 2370 van las deducciones de los trabajadores más los aportes del empleador. En 2505, el neto a pagar.'},
    {d:'Se paga la nómina neta a los trabajadores por transferencia.', l:[['D','2505',NT.neto],['C','1110',NT.neto]], h:'Se cancela el salario por pagar con el banco.'},
    {d:'Se paga la planilla PILA: deducciones de los trabajadores más aportes del empleador.', l:[['D','2370',NT.ded+NT.aportes],['C','1110',NT.ded+NT.aportes]], h:'Se cancela la cuenta 2370 con el banco.'},
    {d:'Se registra la depreciación de febrero del equipo de oficina.', l:[['D','5160',100000],['C','1592',100000]], h:'Igual que en enero: $100.000.'}
   ]}
  ,
  {id:'m3', n:'Mes 3 · Marzo 2026', t:'Bancos, préstamos y ajustes', sem:'Semestres 2 a 4', nota:'Repasa los asientos de nómina del mes 2: la nómina de marzo tiene los mismos valores.',
   ops:[
    {d:'Se presenta y se paga la declaración de retención en la fuente de febrero (formulario 350) por $242.000.', l:[['D','2365',242000],['C','1110',242000]], h:'Se cancela la retención por pagar con el banco. Recuerda: si no se paga, la declaración no produce efecto.'},
    {d:'El banco le presta a la empresa $20.000.000, que consigna en su cuenta.', l:[['D','1110',20000000],['C','2105',20000000]], h:'Entra dinero al banco y nace una obligación financiera.'},
    {d:'Se compra a una empresa una máquina de café por $12.000.000. Se le practica retención por compras del 2,5 % ($300.000) y se le transfiere el resto.', l:[['D','1520',12000000],['C','2365',300000],['C','1110',11700000]], h:'La máquina es propiedad, planta y equipo. Al crédito, la retención por pagar y lo que sale del banco.'},
    {d:'Se paga una póliza de seguro por todo el año (marzo de 2026 a febrero de 2027): $2.400.000 desde el banco.', l:[['D','1705',2400000],['C','1110',2400000]], h:'Es un gasto pagado por anticipado: un activo que se irá llevando al gasto mes a mes.'},
    {d:'Se reconoce el gasto de seguro de marzo: la doceava parte de la póliza.', l:[['D','5130',200000],['C','1705',200000]], h:'2.400.000 ÷ 12 = $200.000 de gasto del mes; disminuye el gasto pagado por anticipado.'},
    {d:'Se vende a crédito mercancía por $10.000.000 más IVA ($1.900.000). El cliente practica retención del 2,5 % ($250.000) y queda debiendo el resto.', l:[['D','1305',11650000],['D','1355',250000],['C','4135',10000000],['C','2408',1900000]], h:'La cuenta por cobrar es 11.900.000 − 250.000. La retención que te practicaron es un anticipo de impuestos.'},
    {d:'La mercancía vendida a crédito costó $6.000.000.', l:[['D','6135',6000000],['C','1435',6000000]], h:'Costo de ventas contra inventario.'},
    {d:'Se compra mercancía a crédito por $8.000.000 más IVA ($1.520.000), con retención del 2,5 % ($200.000).', l:[['D','1435',8000000],['D','2408',1520000],['C','2365',200000],['C','2205',9320000]], h:'Igual que la compra del mes 2.'},
    {d:'Se paga el arriendo de marzo: $1.200.000 con retención del 3,5 % ($42.000).', l:[['D','5120',1200000],['C','2365',42000],['C','1110',1158000]], h:'Igual que en febrero.'},
    {d:'Se causa la nómina de marzo (mismos valores de febrero).', l:[['D','5105',NT.gasto],['C','2505',NT.neto],['C','2370',NT.ded+NT.aportes],['C','2510',NT.ces],['C','2515',NT.int],['C','2520',NT.prima],['C','2525',NT.vac]], h:'Copia la estructura del asiento de nómina del mes 2.'},
    {d:'Se paga la nómina neta y la planilla PILA de marzo desde el banco.', l:[['D','2505',NT.neto],['D','2370',NT.ded+NT.aportes],['C','1110',NT.neto+NT.ded+NT.aportes]], h:'Se cancelan los salarios por pagar y la cuenta 2370; sale del banco la suma de los dos.'},
    {d:'Se paga la primera cuota del préstamo: $400.000 de intereses y $600.000 de abono a capital.', l:[['D','5305',400000],['D','2105',600000],['C','1110',1000000]], h:'Los intereses son gasto financiero; el abono a capital disminuye la deuda.'},
    {d:'El extracto bancario de marzo muestra un GMF (4 por mil) de $95.000 y comisiones bancarias de $15.000 que aún no estaban registradas.', l:[['D','5115',95000],['D','5305',15000],['C','1110',110000]], h:'Son partidas que se descubren al conciliar: el GMF es un impuesto y las comisiones un gasto financiero.'},
    {d:'Se registra la depreciación de marzo: $100.000 del equipo de oficina y $100.000 de la máquina (12.000.000 ÷ 10 años ÷ 12 meses).', l:[['D','5160',200000],['C','1592',200000]], h:'La depreciación de los dos activos suma $200.000.'}
   ]}
  ,
  {id:'m4', n:'Mes 4 · Abril 2026', t:'Producción propia: costos por órdenes', sem:'Semestres 3 y 4', nota:'Café Montaña empieza a tostar y empacar su propio café. Orden de producción OP-01: 500 bolsas de 500 g. Para concentrarse en costos, la compra de materia prima no lleva IVA ni retención en este ejercicio.',
   ops:[
    {d:'Se compra café verde (materia prima) a crédito por $5.000.000.', l:[['D','1405',5000000],['C','2205',5000000]], h:'La materia prima es un inventario: aumenta 1405 y nace la deuda con el proveedor.'},
    {d:'Se envían a producción $4.000.000 de café verde para la orden OP-01.', l:[['D','1410',4000000],['C','1405',4000000]], h:'La materia prima pasa a productos en proceso.'},
    {d:'El costo del tostador asignado a la orden OP-01 es $1.500.000 (mano de obra directa), que queda por pagar.', l:[['D','1410',1500000],['C','2505',1500000]], h:'La mano de obra directa también se acumula en productos en proceso.'},
    {d:'Costos indirectos de fabricación de la orden: energía de la tostadora $350.000 y empaques $150.000 pagados por el banco, y depreciación de la máquina de abril $100.000.', l:[['D','1410',600000],['C','1110',500000],['C','1592',100000]], h:'Los CIF se suman a la producción en proceso. Desde este mes la depreciación de la máquina es costo de producción, no gasto.'},
    {tipo:'form', d:'Llena la hoja de costos de la orden OP-01 (500 bolsas).', h:'Costo total = MP + MOD + CIF. Costo unitario = costo total ÷ unidades producidas.',
     campos:[['Materia prima',4000000],['Mano de obra directa',1500000],['Costos indirectos de fabricación',600000],['Costo total de la orden',6100000],['Unidades producidas',500],['Costo unitario por bolsa',12200]]},
    {d:'Se termina la orden OP-01 y las 500 bolsas pasan a la bodega de producto terminado.', l:[['D','1430',6100000],['C','1410',6100000]], h:'El costo total de la orden pasa de productos en proceso a productos terminados.'},
    {d:'Se venden de contado 400 bolsas a $25.000 cada una, más IVA del 5 % ($500.000). El comprador es persona natural y no practica retención.', l:[['D','1110',10500000],['C','4120',10000000],['C','2408',500000]], h:'400 × 25.000 = 10.000.000 de ingreso por producción propia; el café tostado lleva IVA del 5 %.'},
    {d:'Se registra el costo de las 400 bolsas vendidas.', l:[['D','6120',4880000],['C','1430',4880000]], h:'400 bolsas × $12.200 de costo unitario = $4.880.000.'},
    {d:'El cliente del mes 3 paga su deuda de $11.650.000.', l:[['D','1110',11650000],['C','1305',11650000]], h:'Entra dinero al banco y se cancela la cuenta por cobrar.'},
    {d:'Se paga al proveedor de mercancía el saldo de $9.320.000 del mes 3.', l:[['D','2205',9320000],['C','1110',9320000]], h:'Disminuye la deuda con el proveedor.'},
    {d:'Se paga el arriendo de abril: $1.200.000 con retención del 3,5 % ($42.000).', l:[['D','5120',1200000],['C','2365',42000],['C','1110',1158000]], h:'Igual que en los meses anteriores.'},
    {d:'Se causa y se paga en el mismo día la nómina administrativa de abril (Camilo y Laura), con los mismos valores de febrero. Las prestaciones quedan por pagar.', l:[['D','5105',NT.gasto],['C','1110',NT.neto+NT.ded+NT.aportes],['C','2510',NT.ces],['C','2515',NT.int],['C','2520',NT.prima],['C','2525',NT.vac]], h:'Igual al asiento del mes 2, pero el neto y la PILA salen de una vez del banco.'},
    {d:'Gasto de seguro de abril y depreciación del equipo de oficina de abril.', l:[['D','5130',200000],['D','5160',100000],['C','1705',200000],['C','1592',100000]], h:'Seguro: 200.000 contra gastos pagados por anticipado. Depreciación de oficina: 100.000 (la de la máquina ya fue a producción).'}
   ]}
  ,
  {id:'m5', n:'Mes 5 · Mayo 2026', t:'Declaraciones de IVA, sanciones e ICA', sem:'Semestres 4 a 8', nota:'Café Montaña es responsable de IVA cuatrimestral. En el mes 1 no se registró IVA (simplificación), por eso la declaración solo incluye febrero a abril.',
   ops:[
    {tipo:'form', d:'Prepara la declaración de IVA del cuatrimestre enero – abril (formulario 300). Ventas gravadas al 19 %: febrero $15.000.000 y marzo $10.000.000. Ventas al 5 %: abril $10.000.000. Compras gravadas al 19 %: febrero $8.000.000 y marzo $8.000.000.', h:'IVA generado = ventas × tarifa. IVA descontable = compras × 19 %. Saldo a pagar = IVA generado − IVA descontable.',
     campos:[['Ventas gravadas al 19 %',25000000],['Ventas gravadas al 5 %',10000000],['IVA generado al 19 %',4750000],['IVA generado al 5 %',500000],['Total IVA generado',5250000],['Compras gravadas al 19 %',16000000],['IVA descontable',3040000],['Saldo a pagar',2210000]]},
    {d:'Se paga la declaración de IVA del cuatrimestre por $2.210.000.', l:[['D','2408',2210000],['C','1110',2210000]], h:'Se cancela el IVA por pagar con el banco.'},
    {tipo:'form', d:'¡Ojo! La retención de marzo ($542.000) debía declararse en abril y no se hizo. Calcula la sanción por extemporaneidad: 5 % por cada mes o fracción de retraso (1 mes), con mínimo de 10 UVT (UVT 2026: $52.374), aproximada al múltiplo de mil.', h:'5 % × 542.000 × 1 mes = 27.100. Como es menor que 10 UVT ($523.740), se paga la mínima, aproximada a $524.000.',
     campos:[['Retención por declarar',542000],['Sanción al 5 % por 1 mes',27100],['Sanción mínima (10 UVT)',523740],['Sanción a pagar (aproximada)',524000]]},
    {d:'Se presenta y paga la retención de marzo con la sanción de $524.000.', l:[['D','2365',542000],['D','5315',524000],['C','1110',1066000]], h:'Se cancela la retención por pagar y la sanción es un gasto extraordinario (no es deducible en renta).'},
    {d:'Se declara a tiempo y se paga la retención de abril: $42.000.', l:[['D','2365',42000],['C','1110',42000]], h:'Esta vez a tiempo: sin sanción.'},
    {tipo:'form', d:'El municipio cobra ICA bimestral. Calcula el ICA de marzo – abril: ingresos de $20.000.000 con tarifa de 9,66 por mil, más avisos y tableros del 15 % del ICA.', h:'ICA = 20.000.000 × 9,66 ÷ 1.000. Avisos y tableros = 15 % del ICA.',
     campos:[['Ingresos del bimestre',20000000],['ICA (9,66 por mil)',193200],['Avisos y tableros (15 %)',28980],['Total a pagar',222180]]},
    {d:'Se paga el ICA y avisos y tableros del bimestre: $222.180.', l:[['D','5115',222180],['C','1110',222180]], h:'El ICA es un gasto por impuestos.'},
    {d:'Se le paga al tostador lo que se le debía de abril: $1.500.000.', l:[['D','2505',1500000],['C','1110',1500000]], h:'Se cancela la cuenta por pagar.'},
    {d:'Se venden de contado las 100 bolsas de café que quedaban, a $25.000 más IVA del 5 %.', l:[['D','1110',2625000],['C','4120',2500000],['C','2408',125000]], h:'100 × 25.000 = 2.500.000 de ingreso y 125.000 de IVA.'},
    {d:'Costo de las 100 bolsas vendidas (costo unitario $12.200).', l:[['D','6120',1220000],['C','1430',1220000]], h:'100 × 12.200.'},
    {d:'Una empresa compra a crédito accesorios de café por $7.000.000 más IVA del 19 % ($1.330.000) y practica retención del 2,5 % ($175.000).', l:[['D','1305',8155000],['D','1355',175000],['C','4135',7000000],['C','2408',1330000]], h:'Igual que la venta a crédito del mes 3.'},
    {d:'Los accesorios vendidos costaron $3.500.000.', l:[['D','6135',3500000],['C','1435',3500000]], h:'Costo de ventas de mercancía.'},
    {d:'Se paga el arriendo de mayo: $1.200.000 con retención del 3,5 %.', l:[['D','5120',1200000],['C','2365',42000],['C','1110',1158000]], h:'Igual que los meses anteriores.'},
    {d:'Se causa y se paga la nómina administrativa de mayo (mismos valores).', l:[['D','5105',NT.gasto],['C','1110',NT.neto+NT.ded+NT.aportes],['C','2510',NT.ces],['C','2515',NT.int],['C','2520',NT.prima],['C','2525',NT.vac]], h:'Igual que en abril.'},
    {d:'Gasto de seguro de mayo y depreciación del mes. En mayo no hubo producción, así que la depreciación de la máquina va al gasto.', l:[['D','5130',200000],['D','5160',200000],['C','1705',200000],['C','1592',200000]], h:'Seguro 200.000; depreciación de oficina 100.000 y de la máquina 100.000.'}
   ]}
  ,
  {id:'m6', n:'Mes 6 · Junio 2026', t:'Gran contrato, prima y análisis del semestre', sem:'Semestres 3 a 5', nota:'Café Montaña firma un contrato con un supermercado. Igual que en abril, la materia prima se compra sin IVA ni retención para concentrarse en los costos.',
   ops:[
    {d:'Para cumplir el contrato se compra café verde a crédito por $24.000.000.', l:[['D','1405',24000000],['C','2205',24000000]], h:'Aumenta la materia prima y la deuda con el proveedor.'},
    {d:'Se envía a producción toda la materia prima disponible para la orden OP-02: $25.000.000 (los $1.000.000 que quedaban de abril más la compra).', l:[['D','1410',25000000],['C','1405',25000000]], h:'Materia prima a productos en proceso.'},
    {d:'El costo de los tostadores temporales de la orden OP-02 es $4.500.000, que queda por pagar.', l:[['D','1410',4500000],['C','2505',4500000]], h:'Mano de obra directa a productos en proceso.'},
    {d:'CIF de la orden OP-02: energía y empaques por $2.400.000 pagados por el banco, y depreciación de la máquina de junio $100.000.', l:[['D','1410',2500000],['C','1110',2400000],['C','1592',100000]], h:'Los CIF se acumulan en productos en proceso.'},
    {tipo:'form', d:'Llena la hoja de costos de la orden OP-02: se produjeron 3.200 bolsas.', h:'Costo total = MP + MOD + CIF. Costo unitario = costo total ÷ 3.200.',
     campos:[['Materia prima',25000000],['Mano de obra directa',4500000],['Costos indirectos de fabricación',2500000],['Costo total de la orden',32000000],['Unidades producidas',3200],['Costo unitario por bolsa',10000]]},
    {d:'Se termina la orden OP-02: las 3.200 bolsas pasan a producto terminado.', l:[['D','1430',32000000],['C','1410',32000000]], h:'De productos en proceso a productos terminados.'},
    {d:'Se entregan al supermercado 3.000 bolsas a $22.000 cada una ($66.000.000) más IVA del 5 % ($3.300.000), a crédito. El supermercado practica retención del 2,5 % ($1.650.000).', l:[['D','1305',67650000],['D','1355',1650000],['C','4120',66000000],['C','2408',3300000]], h:'Cuenta por cobrar = 69.300.000 − 1.650.000. La retención es un anticipo de impuestos a favor.'},
    {d:'Costo de las 3.000 bolsas vendidas.', l:[['D','6120',30000000],['C','1430',30000000]], h:'3.000 × $10.000 de costo unitario.'},
    {d:'El supermercado paga la factura completa: $67.650.000.', l:[['D','1110',67650000],['C','1305',67650000]], h:'Entra dinero al banco y se cancela la cuenta por cobrar.'},
    {d:'El cliente de los accesorios del mes 5 paga $8.155.000.', l:[['D','1110',8155000],['C','1305',8155000]], h:'Se cancela la cuenta por cobrar.'},
    {d:'Se paga a los proveedores de café verde todo lo que se les debe: $29.000.000 ($5.000.000 de abril y $24.000.000 de junio).', l:[['D','2205',29000000],['C','1110',29000000]], h:'Disminuyen los proveedores y el banco.'},
    {d:'Se paga a los tostadores temporales: $4.500.000.', l:[['D','2505',4500000],['C','1110',4500000]], h:'Se cancela la cuenta por pagar.'},
    {d:'Se declara y paga a tiempo la retención de mayo: $42.000.', l:[['D','2365',42000],['C','1110',42000]], h:'Sin sanción.'},
    {d:'Se paga el arriendo de junio: $1.200.000 con retención del 3,5 %.', l:[['D','5120',1200000],['C','2365',42000],['C','1110',1158000]], h:'Igual que los meses anteriores.'},
    {d:'Se causa y se paga la nómina administrativa de junio.', l:[['D','5105',NT.gasto],['C','1110',NT.neto+NT.ded+NT.aportes],['C','2510',NT.ces],['C','2515',NT.int],['C','2520',NT.prima],['C','2525',NT.vac]], h:'Igual que en mayo.'},
    {d:'El 30 de junio se paga la prima del primer semestre a Camilo y Laura: lo acumulado de febrero a junio, $'+(5*NT.prima).toLocaleString('es-CO')+'.', l:[['D','2520',5*NT.prima],['C','1110',5*NT.prima]], h:'Se cancela lo provisionado en 2520 (cinco meses de prima). En la práctica, la pequeña diferencia frente al cálculo exacto por días se ajusta al gasto.'},
    {d:'Gasto de seguro de junio y depreciación del equipo de oficina (la de la máquina ya fue a producción).', l:[['D','5130',200000],['D','5160',100000],['C','1705',200000],['C','1592',100000]], h:'Seguro 200.000 y depreciación de oficina 100.000.'},
    {tipo:'form', d:'Análisis financiero del primer semestre. Abre «📊 Ver cómo van los libros» (abajo) y con los estados acumulados a junio calcula los indicadores. Para este ejercicio, todo el pasivo se considera de corto plazo. Escribe los porcentajes como número entero.', h:'Utilidad bruta = ingresos − costo de ventas. Margen bruto = utilidad bruta ÷ ingresos. Margen neto = utilidad ÷ ingresos. Capital de trabajo = activo corriente − pasivo corriente. Endeudamiento = pasivo ÷ activo.',
     campos:[['Ingresos del semestre',122500000],['Costo de ventas',62100000],['Utilidad bruta',60400000],['Gastos del semestre',48224920],['Utilidad del semestre',12175080],['Margen bruto (%)',49,1],['Margen neto (%)',10,1],['Activo corriente',62299375],['Capital de trabajo',25175080],['Endeudamiento (%)',47,1]]}
   ]}
  ,
  {id:'m7', n:'Mes 7 · Julio 2026', t:'Leasing, deterioro de cartera y presupuesto', sem:'Semestres 5 a 7', nota:'Café Montaña aplica NIIF para Pymes (Grupo 2). Para simplificar, el leasing no lleva IVA.',
   ops:[
    {d:'Café Montaña toma en leasing financiero un vehículo de reparto. El valor presente de los cánones es igual a su valor razonable: $60.000.000. Plazo 48 meses, tasa 1,5 % mensual, con opción de compra al final.', l:[['D','1540',60000000],['C','2125',60000000]], h:'En un arrendamiento financiero se reconocen el activo y el pasivo por el valor presente de los pagos (sección 20 de NIIF para Pymes).'},
    {tipo:'form', d:'Calcula la primera fila de la tabla de amortización del leasing: cuota fija = 60.000.000 × 0,015 ÷ (1 − 1,015⁻⁴⁸).', h:'Interés = saldo × 1,5 %. Abono a capital = cuota − interés. Saldo nuevo = saldo − abono.',
     campos:[['Cuota fija mensual',1762500],['Interés del mes 1',900000],['Abono a capital',862500],['Saldo después de la cuota',59137500]]},
    {d:'Se paga el primer canon del leasing por $1.762.500.', l:[['D','5305',900000],['D','2125',862500],['C','1110',1762500]], h:'El interés es gasto financiero y el abono disminuye la obligación por leasing.'},
    {d:'Depreciación de julio del vehículo: se espera ejercer la opción de compra, así que se deprecia en su vida útil de 5 años.', l:[['D','5160',1000000],['C','1592',1000000]], h:'60.000.000 ÷ 5 años ÷ 12 meses = $1.000.000.'},
    {d:'Se venden a crédito a la Tienda La Esquina las 200 bolsas que quedaban, a $25.000 más IVA del 5 %. Es persona natural y no practica retención.', l:[['D','1305',5250000],['C','4120',5000000],['C','2408',250000]], h:'200 × 25.000 = 5.000.000 más 250.000 de IVA.'},
    {d:'Costo de las 200 bolsas vendidas.', l:[['D','6120',2000000],['C','1430',2000000]], h:'200 × $10.000.'},
    {d:'A fin de mes se sabe que la Tienda La Esquina entró en proceso de reorganización. Se estima que solo se recuperará la mitad de lo que debe: se reconoce un deterioro del 50 % ($2.625.000).', l:[['D','5199',2625000],['C','1399',2625000]], h:'El deterioro es un gasto y se registra en una cuenta que resta a las cuentas por cobrar, sin borrar la deuda del cliente.'},
    {d:'Se declara y paga a tiempo la retención de junio: $42.000.', l:[['D','2365',42000],['C','1110',42000]], h:'Sin sanción.'},
    {d:'Se paga el arriendo de julio: $1.200.000 con retención del 3,5 %.', l:[['D','5120',1200000],['C','2365',42000],['C','1110',1158000]], h:'Igual que los meses anteriores.'},
    {d:'Se causa y se paga la nómina administrativa de julio.', l:[['D','5105',NT.gasto],['C','1110',NT.neto+NT.ded+NT.aportes],['C','2510',NT.ces],['C','2515',NT.int],['C','2520',NT.prima],['C','2525',NT.vac]], h:'Igual que en junio.'},
    {d:'Gasto de seguro de julio y depreciación del equipo de oficina y de la máquina (en julio no hubo producción).', l:[['D','5130',200000],['D','5160',200000],['C','1705',200000],['C','1592',200000]], h:'Seguro 200.000 y depreciación 100.000 + 100.000.'},
    {tipo:'form', d:'Presupuesto del segundo semestre: el supermercado renovó el contrato. Se esperan ventas de 15.000 bolsas a $22.000, se quiere terminar con 1.000 bolsas en inventario y hoy no queda ninguna. El costo estándar es $10.000 por bolsa.', h:'Unidades a producir = ventas + inventario final deseado − inventario inicial. Ingresos = unidades vendidas × precio. Costo de ventas = unidades vendidas × costo estándar.',
     campos:[['Ventas presupuestadas (unidades)',15000],['Inventario final deseado (unidades)',1000],['Inventario inicial (unidades)',0],['Unidades a producir',16000],['Ingresos presupuestados',330000000],['Costo de producción presupuestado',160000000],['Costo de ventas presupuestado',150000000],['Utilidad bruta presupuestada',180000000]]}
   ]}
  ,
  {id:'m8', n:'Mes 8 · Agosto 2026', t:'Control interno y auditoría', sem:'Semestres 6 a 8', nota:'Además de la producción del mes, el contador hace pruebas de control interno: arqueo de caja menor, revisión del libro diario y conciliación bancaria.',
   ops:[
    {d:'Se compra café verde a crédito por $22.500.000 para la orden OP-03 (3.000 bolsas).', l:[['D','1405',22500000],['C','2205',22500000]], h:'Materia prima a crédito.'},
    {d:'Se envía toda la materia prima a producción.', l:[['D','1410',22500000],['C','1405',22500000]], h:'Materia prima a productos en proceso.'},
    {d:'Mano de obra directa de la orden OP-03: $4.200.000 por pagar.', l:[['D','1410',4200000],['C','2505',4200000]], h:'MOD a productos en proceso.'},
    {d:'CIF de la orden OP-03: energía y empaques por $3.200.000 pagados por el banco y depreciación de la máquina $100.000.', l:[['D','1410',3300000],['C','1110',3200000],['C','1592',100000]], h:'CIF a productos en proceso. Costo total: 22.500.000 + 4.200.000 + 3.300.000 = 30.000.000 → $10.000 por bolsa.'},
    {d:'Se terminan las 3.000 bolsas de la orden OP-03.', l:[['D','1430',30000000],['C','1410',30000000]], h:'De productos en proceso a productos terminados.'},
    {d:'Se entregan al supermercado 2.500 bolsas a $22.000 más IVA del 5 %, con retención del 2,5 %.', l:[['D','1305',56375000],['D','1355',1375000],['C','4120',55000000],['C','2408',2750000]], h:'Ingreso 55.000.000; IVA 2.750.000; retención 1.375.000; por cobrar 56.375.000.'},
    {d:'Costo de las 2.500 bolsas vendidas.', l:[['D','6120',25000000],['C','1430',25000000]], h:'2.500 × $10.000.'},
    {d:'El supermercado paga la factura: $56.375.000.', l:[['D','1110',56375000],['C','1305',56375000]], h:'Se cancela la cuenta por cobrar.'},
    {d:'Se paga al proveedor de café verde ($22.500.000) y a los tostadores ($4.200.000).', l:[['D','2205',22500000],['D','2505',4200000],['C','1110',26700000]], h:'Dos deudas se cancelan con un solo pago del banco.'},
    {d:'Se crea una caja menor de $500.000 para gastos pequeños, con un retiro del banco.', l:[['D','1105',500000],['C','1110',500000]], h:'El dinero pasa del banco a la caja.'},
    {tipo:'form', d:'Arqueo sorpresa de la caja menor: el fondo es de $500.000, hay recibos de gastos (taxis y papelería) por $180.000 y el contador cuenta $300.000 en efectivo.', h:'Efectivo que debería haber = fondo − gastos soportados. Faltante = lo que debería haber − lo contado.',
     campos:[['Fondo de caja menor',500000],['Gastos con soporte',180000],['Efectivo que debería haber',320000],['Efectivo contado',300000],['Faltante',20000]]},
    {d:'Se reembolsa la caja menor desde el banco. Los gastos van al gasto y el faltante se le cobra a la persona responsable de la caja.', l:[['D','5195',180000],['D','1365',20000],['C','1110',200000]], h:'Gastos diversos 180.000; cuenta por cobrar al trabajador 20.000; sale del banco 200.000 para reponer el fondo.'},
    {d:'Se pagan los servicios públicos de agosto: $280.000 desde el banco.', l:[['D','5135',280000],['C','1110',280000]], h:'Gasto por servicios contra bancos.'},
    {auto:true, d:'(Registrado por el auxiliar contable) Por error, el auxiliar volvió a registrar el mismo pago de servicios públicos de $280.000.', l:[['D','5135',280000],['C','1110',280000]], h:''},
    {d:'Hallazgo de la revisión del libro diario: el pago de servicios públicos de $280.000 quedó registrado dos veces. Registra el asiento de corrección.', l:[['D','1110',280000],['C','5135',280000]], h:'Se reversa el registro duplicado: lo contrario del asiento erróneo.'},
    {d:'Se declara y paga a tiempo la retención de julio: $42.000.', l:[['D','2365',42000],['C','1110',42000]], h:'Sin sanción.'},
    {d:'Se paga el segundo canon del leasing: $1.762.500. Interés: 1,5 % del saldo de $59.137.500.', l:[['D','5305',887063],['D','2125',875437],['C','1110',1762500]], h:'Interés = 59.137.500 × 1,5 % = 887.063 (redondeado). Abono = 1.762.500 − 887.063.'},
    {d:'Se paga el arriendo de agosto: $1.200.000 con retención del 3,5 %.', l:[['D','5120',1200000],['C','2365',42000],['C','1110',1158000]], h:'Igual que los meses anteriores.'},
    {d:'Se causa y se paga la nómina administrativa de agosto.', l:[['D','5105',NT.gasto],['C','1110',NT.neto+NT.ded+NT.aportes],['C','2510',NT.ces],['C','2515',NT.int],['C','2520',NT.prima],['C','2525',NT.vac]], h:'Igual que en julio.'},
    {d:'Gasto de seguro de agosto y depreciación del equipo de oficina y del vehículo (la de la máquina ya fue a producción).', l:[['D','5130',200000],['D','5160',1100000],['C','1705',200000],['C','1592',1100000]], h:'Seguro 200.000; depreciación 100.000 de oficina + 1.000.000 del vehículo.'},
    {tipo:'form', d:'Conciliación bancaria de agosto: el saldo de bancos en libros es $63.170.795 y el extracto muestra $62.935.795. La diferencia se debe a un GMF de $210.000 y comisiones de $25.000 que el banco cobró y aún no están en libros.', h:'Saldo en libros ajustado = saldo en libros − GMF − comisiones. Debe ser igual al saldo del extracto.', campos:[['Saldo en libros',63170795],['(−) GMF no registrado',210000],['(−) Comisiones no registradas',25000],['Saldo en libros ajustado',62935795],['Saldo según extracto',62935795],['Diferencia',0]]},
    {d:'Se registran el GMF ($210.000) y las comisiones ($25.000) que aparecieron en el extracto de agosto.', l:[['D','5115',210000],['D','5305',25000],['C','1110',235000]], h:'Igual que en el mes 3: GMF como impuesto y comisiones como gasto financiero.'}
   ]}
  ,
  {id:'m9', n:'Mes 9 · Septiembre 2026', t:'Nueva socia, reforma e IVA del segundo cuatrimestre', sem:'Semestres 2, 4 y 6', nota:'El capital de Café Montaña SAS está dividido en 3.000 acciones de valor nominal $10.000.',
   ops:[
    {tipo:'form', d:'Prepara la declaración de IVA del cuatrimestre mayo – agosto. Ventas gravadas al 5 %: mayo $2.500.000, junio $66.000.000, julio $5.000.000 y agosto $55.000.000. Ventas gravadas al 19 %: mayo $7.000.000. En el periodo no hubo compras con IVA.', h:'IVA generado = ventas × tarifa. Sin compras con IVA, no hay IVA descontable.',
     campos:[['Ventas gravadas al 5 %',128500000],['Ventas gravadas al 19 %',7000000],['IVA generado al 5 %',6425000],['IVA generado al 19 %',1330000],['Total IVA generado',7755000],['IVA descontable',0],['Saldo a pagar',7755000]]},
    {d:'Se paga la declaración de IVA de mayo – agosto: $7.755.000.', l:[['D','2408',7755000],['C','1110',7755000]], h:'Se cancela el IVA por pagar.'},
    {d:'Se declara y paga a tiempo la retención de agosto: $42.000.', l:[['D','2365',42000],['C','1110',42000]], h:'Sin sanción.'},
    {tipo:'form', d:'Sofía entra como nueva accionista: suscribe y paga 1.000 acciones de valor nominal $10.000 a un precio de $15.000 cada una. Calcula el aporte y su participación.', h:'Capital = acciones × valor nominal. Prima = acciones × (precio − valor nominal). Participación = acciones de Sofía ÷ total de acciones.',
     campos:[['Acciones suscritas (unidades)',1000],['Aumento del capital',10000000],['Prima en colocación de acciones',5000000],['Total pagado por Sofía',15000000],['Total de acciones después (unidades)',4000],['Participación de Sofía (%)',25,0]]},
    {d:'Sofía consigna $15.000.000 por sus acciones.', l:[['D','1110',15000000],['C','3105',10000000],['C','3205',5000000]], h:'El valor nominal va al capital y lo que paga por encima va a la prima en colocación de acciones, que también es patrimonio.'},
    {d:'La asamblea aprueba la reforma de los estatutos. Se pagan $120.000 por impuesto de registro y derechos de inscripción en la Cámara de Comercio.', l:[['D','5140',120000],['C','1110',120000]], h:'La reforma no cambia el capital por sí sola; el registro es un gasto legal.'},
    {d:'Se compra café verde a crédito por $18.750.000 para la orden OP-04 (2.500 bolsas).', l:[['D','1405',18750000],['C','2205',18750000]], h:'Materia prima a crédito.'},
    {d:'Se envía la materia prima a producción.', l:[['D','1410',18750000],['C','1405',18750000]], h:'Materia prima a productos en proceso.'},
    {d:'Mano de obra directa de la orden OP-04: $3.500.000 por pagar.', l:[['D','1410',3500000],['C','2505',3500000]], h:'MOD a productos en proceso.'},
    {d:'CIF de la orden OP-04: $2.650.000 pagados por el banco y depreciación de la máquina $100.000.', l:[['D','1410',2750000],['C','1110',2650000],['C','1592',100000]], h:'Costo total: 18.750.000 + 3.500.000 + 2.750.000 = 25.000.000 → $10.000 por bolsa.'},
    {d:'Se terminan las 2.500 bolsas de la orden OP-04.', l:[['D','1430',25000000],['C','1410',25000000]], h:'A productos terminados.'},
    {d:'Se entregan al supermercado 3.000 bolsas (500 de agosto y 2.500 de septiembre) a $22.000 más IVA del 5 %, con retención del 2,5 %.', l:[['D','1305',67650000],['D','1355',1650000],['C','4120',66000000],['C','2408',3300000]], h:'Igual que la venta de junio.'},
    {d:'Costo de las 3.000 bolsas vendidas.', l:[['D','6120',30000000],['C','1430',30000000]], h:'Todas cuestan $10.000: 3.000 × 10.000.'},
    {d:'El supermercado paga la factura: $67.650.000.', l:[['D','1110',67650000],['C','1305',67650000]], h:'Se cancela la cuenta por cobrar.'},
    {d:'Se paga al proveedor ($18.750.000) y a los tostadores ($3.500.000).', l:[['D','2205',18750000],['D','2505',3500000],['C','1110',22250000]], h:'Un solo pago para las dos deudas.'},
    {d:'Se paga el tercer canon del leasing: $1.762.500. Saldo de la deuda: $58.262.063.', l:[['D','5305',873931],['D','2125',888569],['C','1110',1762500]], h:'Interés = 58.262.063 × 1,5 % = 873.931. Abono = 1.762.500 − 873.931.'},
    {d:'Se paga el arriendo de septiembre: $1.200.000 con retención del 3,5 %.', l:[['D','5120',1200000],['C','2365',42000],['C','1110',1158000]], h:'Igual que los meses anteriores.'},
    {d:'Se causa y se paga la nómina administrativa de septiembre.', l:[['D','5105',NT.gasto],['C','1110',NT.neto+NT.ded+NT.aportes],['C','2510',NT.ces],['C','2515',NT.int],['C','2520',NT.prima],['C','2525',NT.vac]], h:'Igual que en agosto.'},
    {d:'Gasto de seguro de septiembre y depreciación del equipo de oficina y del vehículo.', l:[['D','5130',200000],['D','5160',1100000],['C','1705',200000],['C','1592',1100000]], h:'Igual que en agosto.'}
   ]}
  ,
  {id:'m10', n:'Mes 10 · Octubre 2026', t:'¿Abrir una segunda tienda? VPN y TIR', sem:'Semestres 2, 6 y 9', nota:'Los socios piden al contador evaluar el proyecto antes de invertir.',
   ops:[
    {tipo:'form', d:'Evalúa el proyecto de la segunda tienda: inversión inicial de $40.000.000 y flujos de caja de $12, $14, $16, $18 y $20 millones en los años 1 a 5. La tasa de oportunidad de los socios es 15 % anual. Usa la calculadora o la plantilla de Excel si la necesitas. Escribe la TIR como número entero.', h:'Valor presente = suma de cada flujo ÷ (1,15)^año. VPN = valor presente − inversión. La TIR es la tasa que hace el VPN igual a cero. Periodo de recuperación: con los flujos acumulados, la inversión se recupera en el año 3 (12 + 14 = 26; faltan 14 de los 16 del año 3).',
     campos:[['Valor presente de los flujos',51776147,1000],['VPN',11776147,1000],['TIR (%)',26,1],['Periodo de recuperación en años (unidades, entero)',3,0]]},
    {d:'Como el VPN es positivo y la TIR (25,75 %) supera la tasa de oportunidad (15 %), los socios aprueban el proyecto. Se compran de contado equipos y muebles para la nueva tienda por $25.000.000, con retención por compras del 2,5 %.', l:[['D','1524',25000000],['C','2365',625000],['C','1110',24375000]], h:'Aumenta la propiedad, planta y equipo; al crédito, la retención por pagar y lo que sale del banco.'},
    {d:'Mientras se adecúa el local, se invierten $30.000.000 en un CDT a 90 días.', l:[['D','1225',30000000],['C','1110',30000000]], h:'El dinero pasa del banco a una inversión de corto plazo.'},
    {d:'Se compra café verde a crédito por $18.750.000 para la orden OP-05 (2.500 bolsas).', l:[['D','1405',18750000],['C','2205',18750000]], h:'Materia prima a crédito.'},
    {d:'Se envía la materia prima a producción, con mano de obra directa de $3.500.000 por pagar y CIF de $2.650.000 pagados por el banco más $100.000 de depreciación de la máquina.', l:[['D','1410',25000000],['C','1405',18750000],['C','2505',3500000],['C','1110',2650000],['C','1592',100000]], h:'Todo se acumula en productos en proceso: 18.750.000 + 3.500.000 + 2.750.000 = 25.000.000.'},
    {d:'Se terminan las 2.500 bolsas de la orden OP-05.', l:[['D','1430',25000000],['C','1410',25000000]], h:'A productos terminados, a $10.000 por bolsa.'},
    {d:'Se entregan al supermercado las 2.500 bolsas a $22.000 más IVA del 5 %, con retención del 2,5 %.', l:[['D','1305',56375000],['D','1355',1375000],['C','4120',55000000],['C','2408',2750000]], h:'Igual que la venta de agosto.'},
    {d:'Costo de las 2.500 bolsas vendidas.', l:[['D','6120',25000000],['C','1430',25000000]], h:'2.500 × $10.000.'},
    {d:'El supermercado paga y la empresa le paga al proveedor y a los tostadores.', l:[['D','1110',56375000],['D','2205',18750000],['D','2505',3500000],['C','1305',56375000],['C','1110',22250000]], h:'Entra el cobro del supermercado y salen los pagos. Puedes registrar el banco en dos líneas: una al débito y otra al crédito.'},
    {d:'Se declara y paga a tiempo la retención de septiembre: $42.000.', l:[['D','2365',42000],['C','1110',42000]], h:'Sin sanción.'},
    {d:'Se paga el cuarto canon del leasing: $1.762.500. Saldo de la deuda: $57.373.494.', l:[['D','5305',860602],['D','2125',901898],['C','1110',1762500]], h:'Interés = 57.373.494 × 1,5 % = 860.602. Abono = 1.762.500 − 860.602.'},
    {d:'Se paga el arriendo de octubre: $1.200.000 con retención del 3,5 %.', l:[['D','5120',1200000],['C','2365',42000],['C','1110',1158000]], h:'Igual que los meses anteriores.'},
    {d:'Se causa y se paga la nómina administrativa de octubre.', l:[['D','5105',NT.gasto],['C','1110',NT.neto+NT.ded+NT.aportes],['C','2510',NT.ces],['C','2515',NT.int],['C','2520',NT.prima],['C','2525',NT.vac]], h:'Igual que en septiembre.'},
    {d:'Gasto de seguro de octubre y depreciación del mes: oficina $100.000, vehículo $1.000.000 y equipos de la nueva tienda $208.333 (25.000.000 ÷ 10 años ÷ 12).', l:[['D','5130',200000],['D','5160',1308333],['C','1705',200000],['C','1592',1308333]], h:'Depreciación total del mes: 100.000 + 1.000.000 + 208.333.'}
   ]}
  ,
  {id:'m11', n:'Mes 11 · Noviembre 2026', t:'Requerimiento de la DIAN y revisoría fiscal', sem:'Semestres 8 y 9', nota:'Abre la segunda tienda. La DIAN cruza la información exógena y encuentra una inconsistencia.',
   ops:[
    {tipo:'form', d:'La DIAN envía un emplazamiento para corregir: las ventas de enero ($12.000.000) eran gravadas al 19 % y no se declaró su IVA. Café Montaña corrige la declaración. Como corrige después del emplazamiento, la sanción es el 20 % del mayor valor a pagar (art. 644), con mínimo de 10 UVT aproximado a $524.000. Los intereses de mora calculados son $190.000.', h:'Mayor valor = 12.000.000 × 19 %. Sanción = 20 % del mayor valor; si da menos de la mínima, se paga la mínima. Total = impuesto + sanción + intereses.',
     campos:[['Mayor valor del impuesto',2280000],['Sanción del 20 %',456000],['Sanción mínima aproximada',524000],['Sanción a pagar',524000],['Intereses de mora',190000],['Total a pagar',2994000]]},
    {d:'Se paga la corrección. Como el IVA ya no se le puede cobrar a los clientes de enero, la empresa lo asume como gasto. La sanción y los intereses de mora son gastos extraordinarios.', l:[['D','5115',2280000],['D','5315',714000],['C','1110',2994000]], h:'IVA asumido como gasto por impuestos (2.280.000) y sanción más intereses como gasto extraordinario (524.000 + 190.000). Ninguno de estos gastos es deducible en renta.'},
    {tipo:'form', d:'Los socios preguntan si Café Montaña está obligada a tener revisor fiscal. Una sociedad está obligada si al cierre del año anterior tuvo activos brutos de 5.000 salarios mínimos o más, o ingresos brutos de 3.000 salarios mínimos o más (Ley 43 de 1990, art. 13). Calcula los topes con el salario mínimo 2026 ($1.750.905).', h:'Tope de activos = 5.000 × 1.750.905. Tope de ingresos = 3.000 × 1.750.905. Café Montaña tiene activos de unos $209 millones: está muy lejos de los topes y no está obligada. Aun así, los socios deciden contratar una auditoría externa.',
     campos:[['Tope de activos brutos (5.000 SMMLV)',8754525000],['Tope de ingresos brutos (3.000 SMMLV)',5252715000]]},
    {d:'Se pagan los honorarios de la auditoría externa: $3.000.000 a un contador público independiente, persona natural declarante y no responsable de IVA. Se le retiene el 10 %.', l:[['D','5110',3000000],['C','2365',300000],['C','1110',2700000]], h:'Honorarios a persona natural: retención del 10 %. El gasto es el valor completo.'},
    {d:'Se declara y paga a tiempo la retención de octubre: $667.000 ($625.000 de la compra de equipos y $42.000 del arriendo).', l:[['D','2365',667000],['C','1110',667000]], h:'Sin sanción.'},
    {d:'Se compra café verde a crédito por $22.500.000 para la orden OP-06 (3.000 bolsas).', l:[['D','1405',22500000],['C','2205',22500000]], h:'Materia prima a crédito.'},
    {d:'Se envía la materia prima a producción, con mano de obra directa de $4.200.000 por pagar y CIF de $3.200.000 pagados por el banco más $100.000 de depreciación de la máquina.', l:[['D','1410',30000000],['C','1405',22500000],['C','2505',4200000],['C','1110',3200000],['C','1592',100000]], h:'22.500.000 + 4.200.000 + 3.300.000 = 30.000.000.'},
    {d:'Se terminan las 3.000 bolsas de la orden OP-06.', l:[['D','1430',30000000],['C','1410',30000000]], h:'A productos terminados, a $10.000 por bolsa.'},
    {d:'Se entregan al supermercado 2.500 bolsas a $22.000 más IVA del 5 %, con retención del 2,5 %.', l:[['D','1305',56375000],['D','1355',1375000],['C','4120',55000000],['C','2408',2750000]], h:'Igual que la venta de octubre.'},
    {d:'En la nueva tienda se venden de contado 500 bolsas a $25.000 más IVA del 5 % a personas naturales.', l:[['D','1110',13125000],['C','4120',12500000],['C','2408',625000]], h:'500 × 25.000 = 12.500.000 más 625.000 de IVA.'},
    {d:'Costo de las 3.000 bolsas vendidas en el mes.', l:[['D','6120',30000000],['C','1430',30000000]], h:'3.000 × $10.000.'},
    {d:'El supermercado paga y la empresa le paga al proveedor y a los tostadores.', l:[['D','1110',56375000],['D','2205',22500000],['D','2505',4200000],['C','1305',56375000],['C','1110',26700000]], h:'Igual que en octubre.'},
    {d:'Se paga el quinto canon del leasing: $1.762.500. Saldo de la deuda: $56.471.596.', l:[['D','5305',847074],['D','2125',915426],['C','1110',1762500]], h:'Interés = 56.471.596 × 1,5 % = 847.074.'},
    {d:'Se pagan los arriendos de noviembre: el local original ($1.200.000) y el de la nueva tienda ($2.000.000), con retención del 3,5 % sobre cada uno.', l:[['D','5120',3200000],['C','2365',112000],['C','1110',3088000]], h:'Retención = 3,5 % × 3.200.000 = 112.000.'},
    {d:'Se causa y se paga la nómina administrativa de noviembre.', l:[['D','5105',NT.gasto],['C','1110',NT.neto+NT.ded+NT.aportes],['C','2510',NT.ces],['C','2515',NT.int],['C','2520',NT.prima],['C','2525',NT.vac]], h:'Igual que en octubre.'},
    {d:'Gasto de seguro de noviembre y depreciación del mes (oficina, vehículo y equipos de la nueva tienda).', l:[['D','5130',200000],['D','5160',1308333],['C','1705',200000],['C','1592',1308333]], h:'Igual que en octubre.'}
   ]}
  ,
  {id:'m12', n:'Mes 12 · Diciembre 2026', t:'Cierre del año e impuesto de renta', sem:'Semestres 5 a 9', nota:'Último mes del año: además de la operación normal, se hacen los ajustes de cierre, se calcula el impuesto de renta y se prepara el formulario 110.',
   ops:[
    {d:'Temporada de Navidad: se compra café verde a crédito por $30.000.000 para la orden OP-07 (4.000 bolsas).', l:[['D','1405',30000000],['C','2205',30000000]], h:'Materia prima a crédito.'},
    {d:'Se envía la materia prima a producción, con mano de obra directa de $5.600.000 por pagar y CIF de $4.300.000 pagados por el banco más $100.000 de depreciación de la máquina.', l:[['D','1410',40000000],['C','1405',30000000],['C','2505',5600000],['C','1110',4300000],['C','1592',100000]], h:'30.000.000 + 5.600.000 + 4.400.000 = 40.000.000 → $10.000 por bolsa.'},
    {d:'Se terminan las 4.000 bolsas de la orden OP-07.', l:[['D','1430',40000000],['C','1410',40000000]], h:'A productos terminados.'},
    {d:'Se entregan al supermercado 3.000 bolsas a $22.000 más IVA del 5 %, con retención del 2,5 %.', l:[['D','1305',67650000],['D','1355',1650000],['C','4120',66000000],['C','2408',3300000]], h:'Igual que la venta de septiembre.'},
    {d:'En las dos tiendas se venden de contado 1.000 bolsas a $25.000 más IVA del 5 %.', l:[['D','1110',26250000],['C','4120',25000000],['C','2408',1250000]], h:'1.000 × 25.000 = 25.000.000 más 1.250.000 de IVA.'},
    {d:'Costo de las 4.000 bolsas vendidas.', l:[['D','6120',40000000],['C','1430',40000000]], h:'4.000 × $10.000.'},
    {d:'El supermercado paga y la empresa le paga al proveedor y a los tostadores.', l:[['D','1110',67650000],['D','2205',30000000],['D','2505',5600000],['C','1305',67650000],['C','1110',35600000]], h:'Igual que en noviembre.'},
    {d:'Se declara y paga a tiempo la retención de noviembre: $412.000 ($300.000 de honorarios y $112.000 de arriendos).', l:[['D','2365',412000],['C','1110',412000]], h:'Sin sanción.'},
    {d:'Se paga el sexto canon del leasing: $1.762.500. Saldo de la deuda: $55.556.170.', l:[['D','5305',833343],['D','2125',929157],['C','1110',1762500]], h:'Interés = 55.556.170 × 1,5 % = 833.343.'},
    {d:'Se pagan los arriendos de diciembre de los dos locales: $3.200.000 con retención del 3,5 %.', l:[['D','5120',3200000],['C','2365',112000],['C','1110',3088000]], h:'Igual que en noviembre.'},
    {d:'Se causa y se paga la nómina administrativa de diciembre.', l:[['D','5105',NT.gasto],['C','1110',NT.neto+NT.ded+NT.aportes],['C','2510',NT.ces],['C','2515',NT.int],['C','2520',NT.prima],['C','2525',NT.vac]], h:'Igual que en noviembre.'},
    {d:'Antes del 20 de diciembre se paga la prima del segundo semestre: lo acumulado de julio a diciembre, $'+(6*NT.prima).toLocaleString('es-CO')+'.', l:[['D','2520',6*NT.prima],['C','1110',6*NT.prima]], h:'Seis meses de prima provisionada.'},
    {d:'Gasto de seguro de diciembre y depreciación del mes (oficina, vehículo y equipos de la nueva tienda).', l:[['D','5130',200000],['D','5160',1308333],['C','1705',200000],['C','1592',1308333]], h:'Igual que en noviembre.'},
    {d:'Ajuste de cierre: el CDT vence en enero, pero a diciembre ya se ganaron $440.000 de intereses. Se reconocen por devengo.', l:[['D','1345',440000],['C','4210',440000]], h:'Por devengo, el ingreso se reconoce cuando se gana, aunque se cobre después.'},
    {tipo:'form', d:'Calcula el impuesto de renta del año. La utilidad contable antes de impuestos es $120.731.580. Para llegar a la renta líquida gravable se suman los gastos que la ley no deja restar: sanciones e intereses de mora ($1.238.000), el IVA asumido ($2.280.000), el 50 % del GMF ($305.000 × 50 %) y el deterioro de cartera ($2.625.000), que fiscalmente solo se resta cuando se cumplen requisitos (diferencia temporaria). Tarifa: 35 %, aproximando el impuesto al múltiplo de mil.', h:'Renta líquida = utilidad contable + gastos no deducibles. Impuesto = renta líquida × 35 %. Impuesto diferido = diferencia temporaria × 35 %. Utilidad neta = utilidad antes de impuestos − (impuesto corriente − impuesto diferido).',
     campos:[['Utilidad antes de impuestos',120731580],['Sanciones e intereses de mora',1238000],['IVA asumido',2280000],['50 % del GMF',152500],['Deterioro de cartera (temporario)',2625000],['Renta líquida gravable',127027080,1000],['Impuesto de renta (35 %)',44459000,1000],['Activo por impuesto diferido',918750],['Utilidad neta del año',77191330,1000]]},
    {d:'Se reconoce el impuesto de renta corriente del año: $44.459.000.', l:[['D','5405',44459000],['C','2404',44459000]], h:'Gasto por impuesto de renta contra el impuesto por pagar.'},
    {d:'Se reconoce el activo por impuesto diferido del deterioro de cartera: $918.750 (2.625.000 × 35 %).', l:[['D','1950',918750],['C','5405',918750]], h:'En el futuro ese deterioro será deducible y bajará el impuesto: por eso es un activo, y reduce el gasto por impuesto de este año.'},
    {d:'Se cruzan con el impuesto por pagar las retenciones que le practicaron a Café Montaña durante el año: $9.875.000.', l:[['D','2404',9875000],['C','1355',9875000]], h:'Las retenciones son pagos adelantados del impuesto: se restan de lo que se debe.'},
    {tipo:'form', d:'Prepara los renglones principales del formulario 110 del año gravable 2026 (se presenta en 2027). Usa valores fiscales: el patrimonio bruto fiscal no incluye el impuesto diferido y no resta el deterioro de cartera. Como es el primer año que declara, el anticipo para 2027 es el 25 % del impuesto menos las retenciones. Aproxima al múltiplo de mil.', h:'Patrimonio líquido = patrimonio bruto − deudas. Renta líquida = ingresos − costos − deducciones. Anticipo = 25 % × 44.459.000 − 9.875.000. Saldo a pagar = impuesto − retenciones + anticipo.',
     campos:[['Patrimonio bruto',263852000,1000],['Deudas',139954000,1000],['Patrimonio líquido',123898000,1000],['Ingresos brutos',462440000,1000],['Costos',214100000,1000],['Deducciones',121313000,1000],['Renta líquida gravable',127027000,1000],['Impuesto sobre la renta',44459000,1000],['Retenciones del año',9875000,1000],['Anticipo para el año siguiente',1240000,1000],['Saldo a pagar',35824000,1000]]}
   ]}











 ]
};
