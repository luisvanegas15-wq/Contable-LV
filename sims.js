// Simuladores de diligenciamiento · Contable LV
// Formatos de práctica: la numeración de renglones es propia de la app, no la oficial de la DIAN.
// Tipos: in (el estudiante escribe un valor), calc (se calcula solo), sel (elige una opción), chk (marca o no).

var UVT_2025 = 49799;
function redMil(x){ return Math.round(x / 1000) * 1000; }
function tabla241(rlg, uvt){ // impuesto de renta personas naturales, art. 241 E.T. (en pesos)
  var u = rlg / uvt, t = 0;
  if (u > 31000) t = (u - 31000) * 0.39 + 10352;
  else if (u > 18970) t = (u - 18970) * 0.37 + 5901;
  else if (u > 8670) t = (u - 8670) * 0.35 + 2296;
  else if (u > 4100) t = (u - 4100) * 0.33 + 788;
  else if (u > 1700) t = (u - 1700) * 0.28 + 116;
  else if (u > 1090) t = (u - 1090) * 0.19;
  return redMil(t * uvt);
}

var SIMS = {
 rut: {
  titulo:'Formulario RUT · práctica',
  caso:'Camila Ríos es diseñadora gráfica independiente. Va a empezar a trabajar por su cuenta, debe declarar renta, no es responsable de IVA y sus clientes le piden factura electrónica. Llena su RUT.',
  sec:[
   {t:'Identificación', c:[
    {r:'1', l:'Tipo de contribuyente', t:'sel', op:['Persona natural','Persona jurídica'], v:'Persona natural', h:'Camila es una persona, no una empresa.'},
    {r:'2', l:'Nombres', t:'txt', v:'Camila', h:'Escribe el nombre tal como aparece en el enunciado.'},
    {r:'3', l:'Primer apellido', t:'txt', v:'Ríos', h:'Escribe el apellido del enunciado.'}
   ]},
   {t:'Clasificación', c:[
    {r:'4', l:'Actividad económica principal (CIIU)', t:'sel', op:['4711 · Comercio al por menor en tiendas','6201 · Desarrollo de software','7410 · Actividades especializadas de diseño'], v:'7410 · Actividades especializadas de diseño', h:'Busca la actividad que corresponde al diseño gráfico.'}
   ]},
   {t:'Responsabilidades', c:[
    {r:'5', l:'05 · Impuesto de renta régimen ordinario', t:'chk', v:true, h:'Debe declarar renta.'},
    {r:'6', l:'07 · Agente de retención a título de renta', t:'chk', v:false, h:'Una independiente que empieza normalmente no es agente de retención.'},
    {r:'7', l:'42 · Obligado a llevar contabilidad', t:'chk', v:false, h:'Una profesional independiente no comerciante no está obligada.'},
    {r:'8', l:'48 · Responsable de IVA', t:'chk', v:false, h:'El enunciado dice que no es responsable de IVA.'},
    {r:'9', l:'49 · No responsable de IVA', t:'chk', v:true, h:'Es la responsabilidad que corresponde cuando no se es responsable de IVA.'},
    {r:'10', l:'52 · Facturador electrónico', t:'chk', v:true, h:'Sus clientes le piden factura electrónica.'}
   ]}
  ]
 },

 '210': {
  titulo:'Formulario 210 · práctica',
  caso:'Laura es empleada. En el año gravable 2025 (UVT $49.799) recibió pagos laborales por $90.000.000 y le descontaron $7.200.000 de aportes obligatorios a salud y pensión. Usa solo la renta exenta del 25 %. Al 31 de diciembre tenía $15.000.000 en el banco y una moto de $8.000.000, sin deudas. Su empresa le retuvo $1.300.000. Llena su declaración (valores aproximados al múltiplo de mil).',
  sec:[
   {t:'Patrimonio', c:[
    {r:'1', l:'Patrimonio bruto', t:'in', v:23000000, h:'Suma el dinero en el banco y el valor de la moto.'},
    {r:'2', l:'Deudas', t:'in', v:0, h:'Laura no tiene deudas.'},
    {r:'3', l:'Patrimonio líquido', t:'calc', f:function(x){ return Math.max(x['1'] - x['2'], 0); }}
   ]},
   {t:'Cédula general · rentas de trabajo', c:[
    {r:'4', l:'Ingresos brutos por rentas de trabajo', t:'in', v:90000000, h:'Son todos los pagos laborales del año.'},
    {r:'5', l:'Ingresos no constitutivos de renta', t:'in', v:7200000, h:'Los aportes obligatorios a salud y pensión.'},
    {r:'6', l:'Renta líquida', t:'calc', f:function(x){ return Math.max(x['4'] - x['5'], 0); }},
    {r:'7', l:'Rentas exentas y deducciones imputables', t:'in', v:20700000, h:'Calcula el 25 % de la renta líquida (renglón 6).'},
    {r:'8', l:'Renta líquida gravable', t:'calc', f:function(x){ return Math.max(x['6'] - x['7'], 0); }}
   ]},
   {t:'Liquidación privada', c:[
    {r:'9', l:'Impuesto sobre la renta (tabla art. 241)', t:'calc', f:function(x){ return tabla241(x['8'], UVT_2025); }},
    {r:'10', l:'Retenciones del año', t:'in', v:1300000, h:'Lo que la empresa le retuvo durante el año.'},
    {r:'11', l:'Saldo a pagar', t:'calc', f:function(x){ return Math.max(x['9'] - x['10'], 0); }},
    {r:'12', l:'Saldo a favor', t:'calc', f:function(x){ return Math.max(x['10'] - x['9'], 0); }}
   ]}
  ],
  nota:'Práctica simplificada: no incluye anticipo, dependientes ni otras deducciones.'
 },

 '110': {
  titulo:'Formulario 110 · práctica',
  caso:'Soluciones Andinas SAS tuvo en el año ingresos por $1.000.000.000, costos de venta por $600.000.000 y gastos deducibles por $200.000.000. Al cierre tenía activos fiscales por $500.000.000 y pasivos por $200.000.000. Le practicaron retenciones y autorretenciones por $25.000.000 y el año anterior pagó un anticipo de $10.000.000. El anticipo para el año siguiente es $8.000.000. Llena su declaración.',
  sec:[
   {t:'Patrimonio', c:[
    {r:'1', l:'Total patrimonio bruto (activos)', t:'in', v:500000000, h:'Es el total de activos fiscales.'},
    {r:'2', l:'Deudas (pasivos)', t:'in', v:200000000, h:'Es el total de pasivos.'},
    {r:'3', l:'Total patrimonio líquido', t:'calc', f:function(x){ return Math.max(x['1'] - x['2'], 0); }}
   ]},
   {t:'Ingresos, costos y renta', c:[
    {r:'4', l:'Ingresos netos', t:'in', v:1000000000, h:'Los ingresos del año.'},
    {r:'5', l:'Costos de venta', t:'in', v:600000000, h:'El costo de lo vendido.'},
    {r:'6', l:'Gastos deducibles', t:'in', v:200000000, h:'Los gastos que cumplen requisitos fiscales.'},
    {r:'7', l:'Renta líquida gravable', t:'calc', f:function(x){ return Math.max(x['4'] - x['5'] - x['6'], 0); }}
   ]},
   {t:'Liquidación privada', c:[
    {r:'8', l:'Impuesto sobre la renta (35 %)', t:'in', v:70000000, h:'Multiplica la renta líquida gravable por 35 %.'},
    {r:'9', l:'Retenciones y autorretenciones', t:'in', v:25000000, h:'Las que le practicaron en el año.'},
    {r:'10', l:'Anticipo del año anterior', t:'in', v:10000000, h:'Lo que ya pagó como anticipo.'},
    {r:'11', l:'Anticipo para el año siguiente', t:'in', v:8000000, h:'El valor que da el enunciado.'},
    {r:'12', l:'Saldo a pagar', t:'calc', f:function(x){ return Math.max(x['8'] - x['9'] - x['10'] + x['11'], 0); }},
    {r:'13', l:'Saldo a favor', t:'calc', f:function(x){ return Math.max(x['9'] + x['10'] - x['8'] - x['11'], 0); }}
   ]}
  ],
  nota:'Práctica simplificada: no incluye tasa mínima de tributación ni conciliación fiscal.'
 },

 '300': {
  titulo:'Formulario 300 · IVA · práctica',
  caso:'Tienda La Esquina SAS, responsable de IVA, vendió en el periodo $20.000.000 en productos gravados al 19 % y $5.000.000 en productos excluidos. Compró mercancía gravada al 19 % por $12.000.000. Sus clientes le practicaron reteiva por $300.000. Llena la declaración.',
  sec:[
   {t:'Ingresos', c:[
    {r:'1', l:'Ingresos por operaciones gravadas al 19 %', t:'in', v:20000000, h:'Las ventas gravadas.'},
    {r:'2', l:'Ingresos por operaciones excluidas', t:'in', v:5000000, h:'Las ventas de productos excluidos.'},
    {r:'3', l:'Total ingresos brutos', t:'calc', f:function(x){ return x['1'] + x['2']; }}
   ]},
   {t:'Compras', c:[
    {r:'4', l:'Compras gravadas al 19 %', t:'in', v:12000000, h:'La mercancía comprada.'}
   ]},
   {t:'Liquidación', c:[
    {r:'5', l:'IVA generado al 19 %', t:'in', v:3800000, h:'19 % de las ventas gravadas (renglón 1). Las excluidas no generan IVA.'},
    {r:'6', l:'IVA descontable por compras', t:'in', v:2280000, h:'19 % de las compras gravadas (renglón 4).'},
    {r:'7', l:'Saldo de IVA del periodo', t:'calc', f:function(x){ return x['5'] - x['6']; }},
    {r:'8', l:'Retenciones de IVA que le practicaron', t:'in', v:300000, h:'La reteiva del enunciado.'},
    {r:'9', l:'Saldo a pagar', t:'calc', f:function(x){ return Math.max(x['7'] - x['8'], 0); }},
    {r:'10', l:'Saldo a favor', t:'calc', f:function(x){ return Math.max(x['8'] - x['7'], 0); }}
   ]}
  ]
 },

 '350': {
  titulo:'Formulario 350 · Retención · práctica',
  caso:'En el mes, Distribuciones Norte SAS pagó: compras a proveedores declarantes por $10.000.000 (tarifa 2,5 %), servicios generales por $3.000.000 (4 %), arriendo de un local por $4.000.000 (3,5 %) y honorarios a una persona jurídica por $5.000.000 (11 %). Además practicó reteiva por $171.000. Llena la declaración del mes.',
  sec:[
   {t:'Retenciones a título de renta', c:[
    {r:'1', l:'Base · compras', t:'in', v:10000000, h:'El valor de las compras.'},
    {r:'2', l:'Retención · compras', t:'in', v:250000, h:'2,5 % de la base de compras.'},
    {r:'3', l:'Base · servicios', t:'in', v:3000000, h:'El valor de los servicios.'},
    {r:'4', l:'Retención · servicios', t:'in', v:120000, h:'4 % de la base de servicios.'},
    {r:'5', l:'Base · arrendamientos', t:'in', v:4000000, h:'El valor del arriendo.'},
    {r:'6', l:'Retención · arrendamientos', t:'in', v:140000, h:'3,5 % de la base del arriendo.'},
    {r:'7', l:'Base · honorarios', t:'in', v:5000000, h:'El valor de los honorarios.'},
    {r:'8', l:'Retención · honorarios', t:'in', v:550000, h:'11 % de la base de honorarios.'},
    {r:'9', l:'Total retenciones a título de renta', t:'calc', f:function(x){ return x['2'] + x['4'] + x['6'] + x['8']; }}
   ]},
   {t:'Retenciones de IVA y total', c:[
    {r:'10', l:'Retenciones de IVA (reteiva)', t:'in', v:171000, h:'El valor que da el enunciado.'},
    {r:'11', l:'Total retenciones', t:'calc', f:function(x){ return x['9'] + x['10']; }},
    {r:'12', l:'Sanciones', t:'in', v:0, h:'Se presenta a tiempo: no hay sanción.'},
    {r:'13', l:'Total a pagar', t:'calc', f:function(x){ return x['11'] + x['12']; }}
   ]}
  ],
  nota:'Recuerda: la declaración de retención que se presenta sin pago total no produce efecto.'
 },

 '220': {
  titulo:'Formulario 220 · práctica',
  caso:'Eres el contador de la empresa donde trabaja Andrés. En el año le pagaste $82.000.000 en salarios y $8.000.000 en prestaciones sociales. Sus aportes obligatorios fueron el 4 % de los salarios para salud y el 4 % para pensión (las prestaciones sociales no hacen parte de la base). Le retuviste $1.100.000 en el año. Llena su certificado.',
  sec:[
   {t:'Pagos al trabajador', c:[
    {r:'1', l:'Pagos por salarios', t:'in', v:82000000, h:'Los salarios del año.'},
    {r:'2', l:'Pagos por prestaciones sociales', t:'in', v:8000000, h:'Las prestaciones del año.'},
    {r:'3', l:'Total de pagos', t:'calc', f:function(x){ return x['1'] + x['2']; }}
   ]},
   {t:'Aportes y retención', c:[
    {r:'4', l:'Aportes obligatorios a salud', t:'in', v:3280000, h:'4 % de los salarios (renglón 1).'},
    {r:'5', l:'Aportes obligatorios a pensión', t:'in', v:3280000, h:'4 % de los salarios (renglón 1).'},
    {r:'6', l:'Valor de la retención en la fuente', t:'in', v:1100000, h:'Lo que le retuviste en el año.'}
   ]}
  ],
  nota:'Con este certificado el trabajador llena la cédula general de su formulario 210.'
 },
 ica: {
  titulo:'ICA · práctica',
  caso:'Café Montaña SAS declara ICA del bimestre en su municipio: ingresos brutos de $25.000.000, de los cuales $1.000.000 fueron devoluciones en ventas. Tarifa de su actividad: 9,66 por mil. Avisos y tableros: 15 % del ICA. Le practicaron reteica por $50.000.',
  sec:[
   {t:'Base gravable', c:[
    {r:'1', l:'Ingresos brutos del periodo', t:'in', v:25000000, h:'Todos los ingresos del bimestre.'},
    {r:'2', l:'(−) Devoluciones', t:'in', v:1000000, h:'Las devoluciones en ventas se restan.'},
    {r:'3', l:'Base gravable', t:'calc', f:function(x){ return Math.max(x['1'] - x['2'], 0); }}
   ]},
   {t:'Liquidación', c:[
    {r:'4', l:'ICA (9,66 por mil)', t:'in', v:231840, h:'Base gravable × 9,66 ÷ 1.000.'},
    {r:'5', l:'Avisos y tableros (15 %)', t:'in', v:34776, h:'15 % del ICA (renglón 4).'},
    {r:'6', l:'Total impuesto', t:'calc', f:function(x){ return x['4'] + x['5']; }},
    {r:'7', l:'(−) Reteica que le practicaron', t:'in', v:50000, h:'El valor del enunciado.'},
    {r:'8', l:'Total a pagar', t:'calc', f:function(x){ return Math.max(x['6'] - x['7'], 0); }}
   ]}
  ],
  nota:'Cada municipio fija sus tarifas, sobretasas y fechas: verifica el acuerdo municipal.'
 }
};
