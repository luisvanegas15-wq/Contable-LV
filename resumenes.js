// Resúmenes por tema · Contable LV (ciclo básico: semestres 1 a 4)
// Cada materia: un resumen por tema, en el mismo orden de PENSUM. Formato: [explicación, ejemplo opcional]
var RES = {
 // ---------- Semestre 1 ----------
 fco: [
  ['Todo lo que tiene la empresa (activo) fue financiado por terceros (pasivo) o por sus dueños (patrimonio). Por eso siempre se cumple Activo = Pasivo + Patrimonio, y cada registro mantiene ese equilibrio.','Una empresa con $50 millones en activos, $20 millones en deudas y $30 millones de los socios: 50 = 20 + 30.'],
  ['Cada cuenta tiene una naturaleza: las de activo, gasto y costo aumentan por el débito; las de pasivo, patrimonio e ingreso aumentan por el crédito. El saldo normal de una cuenta queda del lado de su naturaleza.','Caja (activo) aumenta con un débito; Proveedores (pasivo) aumenta con un crédito.'],
  ['Todo hecho económico se registra en al menos dos cuentas: lo que se carga al débito es igual a lo que se abona al crédito. Así los totales del débito y del crédito siempre son iguales.','Compra de mercancía de contado por $1.000.000: débito Inventarios $1.000.000 y crédito Caja $1.000.000.'],
  ['El PUC (Decreto 2650 de 1993) organiza las cuentas con códigos: 1 activo, 2 pasivo, 3 patrimonio, 4 ingresos, 5 gastos, 6 costos de ventas y 7 costos de producción. Con las NIIF cada empresa arma su propio catálogo, y muchas usan el PUC como base.','1105 Caja, 1110 Bancos, 2205 Proveedores nacionales, 4135 Comercio al por mayor y al por menor.'],
  ['Todo registro necesita un soporte (factura, recibo, extracto, nómina) que pruebe el hecho. Los comprobantes de contabilidad resumen los asientos y sus soportes: de ingreso, de egreso y de diario.','El pago a un proveedor se soporta con su factura y se registra en un comprobante de egreso.']
 ],
 mat: [
  ['Los números reales incluyen enteros, fracciones y decimales. Los conjuntos permiten agrupar y comparar elementos con operaciones como unión e intersección.','En un grupo de clientes, la intersección entre «compraron en enero» y «compraron en febrero» son los clientes que compraron en ambos meses.'],
  ['Una ecuación es una igualdad con una incógnita que se despeja haciendo la misma operación a ambos lados. Una inecuación usa mayor o menor y su solución es un rango de valores.','Si el precio con IVA es $119.000: 1,19·x = 119.000, entonces x = $100.000.'],
  ['Una función lineal tiene la forma y = mx + b: m es la pendiente (cuánto cambia y por cada unidad de x) y b el valor inicial. Sirve para modelar costos e ingresos.','Costo total = 5.000·unidades + 2.000.000 de costos fijos.'],
  ['Un porcentaje es una parte de cien. La regla de tres resuelve proporciones: si dos magnitudes son directamente proporcionales, se multiplica en cruz y se divide.','El 19 % de $250.000 es 250.000 × 0,19 = $47.500.'],
  ['Un sistema de ecuaciones busca valores que cumplan varias ecuaciones a la vez. Se resuelve por sustitución, igualación o reducción.','Dos productos: 2x + y = 50.000 y x + y = 35.000, entonces x = 15.000 y y = 20.000.']
 ],
 con: [
  ['Colombia es un Estado social de derecho (Constitución de 1991): las autoridades están sometidas a la ley y deben garantizar condiciones dignas para todos.',''],
  ['Los derechos fundamentales (vida, igualdad, debido proceso, habeas data, entre otros) protegen a las personas frente al Estado y los particulares. El debido proceso también aplica en los trámites con la DIAN.',''],
  ['La acción de tutela protege derechos fundamentales de forma rápida: el juez debe decidir en 10 días. También existen la acción de cumplimiento, la popular y el habeas corpus.',''],
  ['El poder público se divide en tres ramas: legislativa (Congreso, crea leyes e impuestos), ejecutiva (Gobierno, reglamenta y administra) y judicial (jueces y altas cortes). Hay además órganos autónomos como la Contraloría y el Banco de la República.',''],
  ['La Constitución dice que los impuestos solo los crea el Congreso, las asambleas y los concejos, y que el sistema tributario se basa en equidad, eficiencia y progresividad (art. 363). También regula el presupuesto público.','']
 ],
 adm: [
  ['El proceso administrativo tiene cuatro etapas: planear, organizar, dirigir y controlar. El contador participa sobre todo en planear (presupuestos) y controlar (informes).',''],
  ['Las organizaciones se clasifican por su propiedad (públicas, privadas o mixtas), su tamaño (micro, pequeña, mediana, grande), su ánimo de lucro y su actividad (comercial, industrial o de servicios).',''],
  ['La planeación estratégica define misión, visión, objetivos y estrategias. Herramientas como el análisis DOFA ayudan a ver fortalezas, oportunidades, debilidades y amenazas.',''],
  ['La estructura organizacional muestra cómo se reparten funciones y quién reporta a quién. Se representa con un organigrama.',''],
  ['El liderazgo orienta a las personas hacia los objetivos. Tomar decisiones exige información confiable, y ahí la contabilidad es clave.','']
 ],
 eti: [
  ['La Ley 43 de 1990 reglamenta la profesión: define quién es contador público, qué actividades le son propias y las sanciones por faltas.',''],
  ['Los principios de ética del contador incluyen integridad, objetividad, independencia, responsabilidad, confidencialidad, observancia de las normas, competencia y actualización profesional, difusión y colaboración, respeto entre colegas y conducta ética.',''],
  ['La firma del contador público da fe pública: se presume, salvo prueba en contrario, que lo que certifica corresponde a los libros y a la realidad. Por eso firmar sin verificar es una falta grave.',''],
  ['La Junta Central de Contadores inscribe a los contadores, expide la tarjeta profesional y sanciona con amonestación, multa, suspensión o cancelación de la inscripción.',''],
  ['El contador debe guardar reserva sobre la información de sus clientes y solo puede revelarla cuando la ley lo exige o el cliente lo autoriza.','']
 ],

 // ---------- Semestre 2 ----------
 cac: [
  ['El efectivo incluye caja y bancos; los equivalentes son inversiones muy líquidas que se convierten en efectivo en poco tiempo (normalmente tres meses o menos) y con riesgo mínimo de cambiar de valor.','Un CDT a 60 días puede ser equivalente de efectivo.'],
  ['Las cuentas por cobrar son derechos de cobro a clientes. Al cierre se revisa si se podrán cobrar; si hay evidencia de que no, se reconoce un deterioro.','Un cliente de $5.000.000 entra en liquidación: se reconoce un deterioro por lo que no se espera recuperar.'],
  ['Los inventarios son bienes para vender o usar en la producción. Se miden al menor entre el costo y el valor neto realizable. Las salidas se valoran por PEPS o promedio ponderado; UEPS no está permitido bajo NIIF.','Con promedio ponderado: 10 unidades a $1.000 y 10 a $1.200 dan un costo promedio de $1.100 por unidad.'],
  ['La propiedad, planta y equipo son activos físicos que se usan más de un periodo, como edificios, vehículos y maquinaria. Se reconocen al costo, que incluye el precio y lo necesario para dejarlos listos para usar.','Una máquina de $40.000.000 más $2.000.000 de instalación se registra por $42.000.000.'],
  ['La depreciación reparte el costo del activo, menos su valor residual, durante su vida útil. El método más usado es la línea recta: (costo − valor residual) / vida útil.','Vehículo de $60.000.000, valor residual $10.000.000 y 5 años: depreciación anual de $10.000.000.']
 ],
 mfi: [
  ['En el interés simple los intereses se calculan siempre sobre el capital inicial: I = P × i × n.','$1.000.000 al 2 % mensual durante 6 meses: I = 1.000.000 × 0,02 × 6 = $120.000.'],
  ['En el interés compuesto los intereses se suman al capital y generan nuevos intereses: F = P × (1 + i)ⁿ.','$1.000.000 al 2 % mensual durante 6 meses: F ≈ $1.126.162.'],
  ['La tasa nominal se divide entre los periodos del año, pero no muestra el efecto de capitalizar. La tasa efectiva anual sí lo muestra: (1 + i periódica)ⁿ − 1.','24 % nominal mensual = 2 % mensual = 26,82 % efectivo anual.'],
  ['Una anualidad es una serie de pagos iguales en periodos iguales. Su valor presente permite calcular la cuota de un crédito o el ahorro necesario para una meta.',''],
  ['Una tabla de amortización muestra en cada cuota cuánto se paga de interés, cuánto abona al capital y el saldo que queda. En cuota fija, al principio se paga más interés y al final más capital.','']
 ],
 eco: [
  ['La demanda muestra cuánto quieren comprar los consumidores a cada precio y la oferta cuánto quieren vender los productores. El precio de equilibrio es donde se cruzan.',''],
  ['La microeconomía estudia decisiones de personas y empresas (precios, costos, mercados). La macroeconomía estudia la economía del país como un todo.',''],
  ['El PIB mide el valor de lo que produce el país en un año. La inflación es el aumento general de precios, medido en Colombia con el IPC del DANE. El desempleo es la proporción de personas que buscan trabajo y no lo encuentran.',''],
  ['La política monetaria la maneja el Banco de la República con la tasa de interés para controlar la inflación. La política fiscal la maneja el Gobierno con impuestos y gasto público.',''],
  ['Los mercados pueden ser de competencia perfecta, monopolio, oligopolio o competencia monopolística, según cuántas empresas hay y cuánto pueden influir en el precio.','']
 ],
 dco: [
  ['Es comerciante quien se dedica profesionalmente a actividades mercantiles (Código de Comercio, art. 10). Los actos de comercio incluyen comprar para revender, actividades bancarias, transporte y manufactura, entre otros.',''],
  ['Las sociedades más comunes son la SAS (Ley 1258 de 2008, desde un accionista), la limitada (capital en cuotas) y la anónima (capital en acciones, mínimo cinco accionistas). La SAS es la más usada por su flexibilidad.',''],
  ['El registro mercantil, que llevan las Cámaras de Comercio, da publicidad a comerciantes y sociedades. La matrícula mercantil se renueva cada año, a más tardar el 31 de marzo.',''],
  ['Los títulos valores incorporan un derecho que se transmite con el documento: letra de cambio, pagaré, cheque y factura electrónica de venta, entre otros.',''],
  ['El comerciante debe llevar contabilidad y libros como el de actas y el de registro de socios o accionistas, y conservar los soportes por el tiempo que fija la ley.','']
 ],

 // ---------- Semestre 3 ----------
 cpp: [
  ['Las obligaciones financieras son préstamos con bancos u otras entidades. Bajo NIIF se miden al costo amortizado con la tasa de interés efectiva.',''],
  ['Proveedores y cuentas por pagar son deudas por compras de bienes y servicios a crédito. Se registran cuando se recibe el bien o servicio con su factura.','Compra a crédito de $3.000.000: débito Inventarios y crédito Proveedores.'],
  ['La empresa también debe impuestos (IVA, retenciones, renta) y obligaciones laborales (salarios, prestaciones, seguridad social) que se causan cada mes aunque se paguen después.',''],
  ['Una provisión es un pasivo de valor o fecha incierta que se reconoce si la salida de recursos es probable y se puede estimar. Si solo es posible, es un pasivo contingente y se revela en notas.','Una demanda laboral que la empresa probablemente perderá se reconoce como provisión.'],
  ['El patrimonio incluye el capital aportado, las reservas, los resultados del ejercicio y los de ejercicios anteriores.','']
 ],
 reg: [
  ['La Ley 1314 de 2009 ordenó que Colombia adoptara normas contables y de aseguramiento aceptadas internacionalmente, es decir, NIIF y NIA.',''],
  ['El Decreto 2420 de 2015 agrupa las normas y divide a las empresas en tres grupos: Grupo 1 aplica NIIF plenas, Grupo 2 NIIF para Pymes y Grupo 3 un marco simplificado para microempresas.',''],
  ['El Consejo Técnico de la Contaduría Pública propone las normas y responde consultas. Las normas las expiden los ministerios de Hacienda y de Comercio.',''],
  ['El marco conceptual define el objetivo de la información financiera (útil para tomar decisiones), sus características (relevancia y representación fiel) y los elementos: activo, pasivo, patrimonio, ingreso y gasto.',''],
  ['Supersociedades vigila a la mayoría de sociedades comerciales y Superfinanciera a bancos, aseguradoras y emisores de valores. Otras superintendencias vigilan sectores específicos.','']
 ],
 est: [
  ['La estadística descriptiva organiza y resume datos con tablas, gráficos y medidas.',''],
  ['Las medidas de tendencia central muestran el valor típico: media (promedio), mediana (el valor del medio) y moda (el más repetido).','Ventas de 10, 12, 12 y 30 millones: media 16, mediana 12 y moda 12.'],
  ['Las medidas de dispersión muestran qué tan separados están los datos: rango, varianza y desviación estándar.',''],
  ['La probabilidad mide qué tan posible es un evento, de 0 a 1. Se usa para estimar riesgos e incumplimientos.',''],
  ['El muestreo selecciona una parte de la población para sacar conclusiones sobre el total. En auditoría se usa para revisar solo una muestra de facturas o pagos.','']
 ],
 co1: [
  ['El costo de un producto tiene tres elementos: materia prima (MP), mano de obra directa (MOD) y costos indirectos de fabricación (CIF).','Una mesa: madera (MP), el sueldo del carpintero (MOD) y la energía del taller (CIF).'],
  ['Los sistemas de costeo pueden ser por órdenes de producción (pedidos o lotes) o por procesos (producción continua), y usar costos reales o predeterminados.',''],
  ['En costos por órdenes, cada pedido tiene una hoja de costos donde se acumulan su MP, MOD y CIF. El costo unitario es el total dividido entre las unidades del pedido.','Orden de 100 sillas con costo total de $8.000.000: costo unitario de $80.000.'],
  ['El estado de costos muestra el costo de los productos fabricados y vendidos: inventarios iniciales, más los costos del periodo, menos los inventarios finales.',''],
  ['Como los CIF reales se conocen al final del periodo, se asignan con una tasa predeterminada: CIF presupuestados / base presupuestada (horas máquina u horas de mano de obra). Al final se ajusta la diferencia.','CIF presupuestados de $50.000.000 y 10.000 horas: tasa de $5.000 por hora.']
 ],

 // ---------- Semestre 4 ----------
 soc: [
  ['Una sociedad se constituye por documento privado (SAS) o escritura pública (otras) y se inscribe en la Cámara de Comercio. Contablemente se registra el capital suscrito y el pagado.',''],
  ['Los socios aportan dinero, bienes o trabajo. En la S. A. y la SAS se distingue el capital autorizado, el suscrito (lo que se comprometen a pagar) y el pagado.','Capital suscrito $100 millones y pagado $60 millones: quedan $40 millones por cobrar a los accionistas.'],
  ['Al cierre, la asamblea decide qué hacer con las utilidades: reservas (la legal es obligatoria en la S. A.: 10 % de las utilidades hasta llegar al 50 % del capital), dividendos o reinversión.',''],
  ['Las reformas cambian los estatutos. En la fusión dos o más sociedades se unen; en la escisión una sociedad divide su patrimonio para crear o fortalecer otras.',''],
  ['En la liquidación se venden los activos, se pagan las deudas en el orden legal y lo que sobre se reparte entre los socios.','']
 ],
 co2: [
  ['En costos por procesos los costos se acumulan por departamento o etapa y se dividen entre las unidades producidas. Para la producción en proceso se usan unidades equivalentes.',''],
  ['El costo estándar es lo que debería costar producir una unidad. Al comparar con el costo real salen las variaciones de precio y de cantidad, que se analizan para controlar la producción.',''],
  ['El costeo ABC asigna los costos indirectos según las actividades que consume cada producto (por ejemplo, número de despachos o de inspecciones). Da costos más precisos cuando hay muchos productos.',''],
  ['El costeo absorbente lleva al producto todos los costos de producción, fijos y variables, y es el que se usa para informes externos. El variable lleva solo los variables y sirve para decisiones internas.',''],
  ['El punto de equilibrio en unidades es: costos fijos / (precio de venta − costo variable unitario). Por encima de ese nivel la empresa gana.','Costos fijos de $10.000.000, precio $50.000 y costo variable $30.000: 500 unidades.']
 ],
 lab: [
  ['Hay contrato de trabajo cuando existen prestación personal del servicio, subordinación y salario. Puede ser a término fijo, indefinido o por obra o labor.',''],
  ['Además del salario, el trabajador recibe prestaciones: cesantías (un mes por año), intereses sobre cesantías (12 % anual), prima de servicios (un mes por año) y vacaciones (15 días hábiles por año).','Con salario de $2.000.000 durante un año: cesantías $2.000.000, intereses $240.000 y prima $2.000.000.'],
  ['La seguridad social incluye salud (12,5 %), pensión (16 %) y riesgos laborales (según el riesgo). En salud y pensión el trabajador paga el 4 % cada uno y el empleador el resto.',''],
  ['Los aportes parafiscales van a la caja de compensación (4 %), el ICBF (3 %) y el SENA (2 %). Muchas empresas están exoneradas de ICBF, SENA y salud del empleador por trabajadores que ganan menos de 10 salarios mínimos.',''],
  ['Al terminar el contrato se pagan salarios, prestaciones y vacaciones pendientes, y la indemnización si el despido fue sin justa causa.','']
 ],
 ftr: [
  ['La obligación tributaria nace cuando ocurre el hecho generador previsto en la ley. Incluye la obligación de pagar (sustancial) y deberes como declarar e informar (formales).',''],
  ['Todo tributo tiene sujeto activo (quien cobra), sujeto pasivo (quien paga), hecho generador, base gravable y tarifa.','En el IVA: el sujeto activo es la Nación, el hecho generador es la venta, la base es el precio y la tarifa general el 19 %.'],
  ['Los impuestos nacionales (renta, IVA, GMF, timbre) los administra la DIAN. Los territoriales son de departamentos (licores, vehículos) y municipios (ICA, predial).',''],
  ['El RUT identifica al contribuyente y sus responsabilidades. Hay que actualizarlo cuando cambian los datos.',''],
  ['El Estatuto Tributario reúne las normas de los impuestos nacionales. Sus valores se expresan en UVT, que se actualiza cada año: en 2026 vale $52.374.','Una sanción mínima de 10 UVT en 2026 equivale a $523.740, aproximado a $524.000.']
 ]
};
