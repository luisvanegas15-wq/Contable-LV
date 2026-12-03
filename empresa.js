// Empresa ficticia · Contable LV
// Café Montaña SAS: acompaña al estudiante durante la carrera. Cada mes es una práctica.
var CUENTAS = {
 '1105':'Caja', '1110':'Bancos', '1305':'Clientes', '1435':'Mercancías no fabricadas por la empresa',
 '1524':'Equipo de oficina', '1592':'Depreciación acumulada', '2205':'Proveedores nacionales',
 '2408':'IVA por pagar', '2505':'Salarios por pagar', '3105':'Capital suscrito y pagado',
 '1355':'Anticipo de impuestos (retenciones a favor)', '2365':'Retención en la fuente por pagar',
 '2370':'Retenciones y aportes de nómina', '2510':'Cesantías consolidadas', '2515':'Intereses sobre cesantías',
 '2520':'Prima de servicios', '2525':'Vacaciones consolidadas',
 '4135':'Comercio al por mayor y al por menor', '5105':'Gastos de personal', '5120':'Arrendamientos',
 '5135':'Servicios', '5160':'Depreciaciones', '6135':'Costo de ventas: comercio'
};
// Naturaleza por clase: 1, 5 y 6 débito; 2, 3 y 4 crédito (1592 es crédito aunque sea de clase 1)
function naturaleza(c){ return c === '1592' || '234'.indexOf(c[0]) > -1 ? 'C' : 'D'; }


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

 ]
};
