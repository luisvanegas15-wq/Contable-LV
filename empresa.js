// Empresa ficticia · Contable LV
// Café Montaña SAS: acompaña al estudiante durante la carrera. Cada mes es una práctica.
var CUENTAS = {
 '1105':'Caja', '1110':'Bancos', '1305':'Clientes', '1435':'Mercancías no fabricadas por la empresa',
 '1524':'Equipo de oficina', '1592':'Depreciación acumulada', '2205':'Proveedores nacionales',
 '2408':'IVA por pagar', '2505':'Salarios por pagar', '3105':'Capital suscrito y pagado',
 '4135':'Comercio al por mayor y al por menor', '5105':'Gastos de personal', '5120':'Arrendamientos',
 '5135':'Servicios', '5160':'Depreciaciones', '6135':'Costo de ventas: comercio'
};
// Naturaleza por clase: 1, 5 y 6 débito; 2, 3 y 4 crédito (1592 es crédito aunque sea de clase 1)
function naturaleza(c){ return c === '1592' || '234'.indexOf(c[0]) > -1 ? 'C' : 'D'; }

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
 ]
};
