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

 // ---------- Semestre 5 ----------
 ,npy: [
  ['La NIIF para Pymes tiene 35 secciones que cubren todo el ciclo contable: conceptos, presentación, inventarios, propiedades, ingresos, impuestos, transición y más. Es más corta y sencilla que las NIIF plenas.',''],
  ['El juego completo de estados financieros (Sección 3) incluye: estado de situación financiera, estado de resultados (o de resultado integral), estado de cambios en el patrimonio, estado de flujos de efectivo y notas, con cifras comparativas del año anterior.',''],
  ['Las políticas contables (Sección 10) son las reglas que elige la empresa. Un cambio de política se aplica de forma retroactiva; un cambio de estimación, hacia adelante; y un error de periodos anteriores se corrige de forma retroactiva.','Cambiar la vida útil de una máquina es un cambio de estimación: afecta la depreciación desde ahora.'],
  ['Las partidas se miden principalmente al costo histórico o al valor razonable. La sección de cada tema dice cuál usar.',''],
  ['La transición (Sección 35) exige preparar un estado de situación financiera de apertura (ESFA) con las nuevas normas. En Colombia el Grupo 2 hizo su transición en 2015 y aplicó NIIF para Pymes desde 2016.','']
 ],
 pre: [
  ['El presupuesto maestro reúne el presupuesto operativo (ventas, producción, compras, gastos) y el financiero (efectivo, inversiones y estados financieros proyectados).',''],
  ['Todo empieza por el presupuesto de ventas. Luego, unidades a producir = ventas presupuestadas + inventario final deseado − inventario inicial.','Ventas de 1.000 unidades, inventario final deseado de 200 e inicial de 150: producir 1.050.'],
  ['El presupuesto de efectivo proyecta entradas y salidas de dinero mes a mes para saber cuándo sobra o falta caja y planear créditos o inversiones.',''],
  ['El presupuesto flexible ajusta los costos al nivel real de actividad, para comparar de forma justa lo presupuestado con lo ejecutado.',''],
  ['El control presupuestal compara lo real con lo presupuestado, calcula las variaciones y busca sus causas para corregir a tiempo.','']
 ],
 rpn: [
  ['Declara renta la persona natural residente que supera alguno de estos topes del año: patrimonio bruto mayor a 4.500 UVT, o ingresos brutos, compras y consumos, consumos con tarjeta de crédito o consignaciones de 1.400 UVT o más. También quien es responsable de IVA.','Para el año gravable 2025 (UVT $49.799), el tope de ingresos fue $69.718.600.'],
  ['Las rentas se separan en cédulas: general (trabajo, capital y no laborales), pensiones y dividendos. Las ganancias ocasionales se liquidan aparte.',''],
  ['En la cédula general se restan rentas exentas y deducciones: el 25 % de los pagos laborales (con límite de 790 UVT al año), dependientes, intereses de vivienda, entre otras. En total no pueden superar el 40 % del ingreso depurado ni 1.340 UVT al año.',''],
  ['El formulario 210 se organiza en: datos del declarante, patrimonio, cédula general, pensiones, dividendos, ganancias ocasionales y liquidación privada. Practícalo en el simulador de la pestaña DIAN.',''],
  ['Bancos, empleadores y otras entidades reportan a la DIAN información de cada persona (exógena). La DIAN la usa para controlar y para la declaración sugerida; por eso lo que se declara debe coincidir.','']
 ],
 afi: [
  ['El análisis vertical expresa cada cuenta como porcentaje de un total del mismo año (por ejemplo, cada gasto sobre las ventas). El horizontal compara cada cuenta entre dos años.','Si los gastos de ventas pasan de 10 % a 15 % de las ventas, hay que buscar la causa.'],
  ['La liquidez mide la capacidad de pagar deudas de corto plazo: razón corriente (activo corriente / pasivo corriente), prueba ácida (sin inventarios) y capital de trabajo.','Activo corriente $300 millones y pasivo corriente $200 millones: razón corriente de 1,5.'],
  ['El endeudamiento muestra qué parte de los activos se financia con deuda (pasivo total / activo total) y cuánto pesa la deuda frente al patrimonio.',''],
  ['La rentabilidad mide cuánto gana la empresa: margen neto (utilidad neta / ventas), ROA (utilidad neta / activos) y ROE (utilidad neta / patrimonio).',''],
  ['El EBITDA es la utilidad operacional antes de depreciaciones y amortizaciones, y aproxima la caja que genera la operación. El flujo de caja muestra el dinero real que entra y sale.','']
 ],

 // ---------- Semestre 6 ----------
 npl: [
  ['La NIC 1 define cómo presentar los estados financieros: juego completo, cifras comparativas, hipótesis de empresa en marcha, base de acumulación (devengo) y clasificación corriente y no corriente.',''],
  ['La NIIF 15 reconoce ingresos en cinco pasos: identificar el contrato, identificar las obligaciones de desempeño, determinar el precio, asignarlo a cada obligación y reconocer el ingreso cuando se cumple cada una.','Venta de un celular con un año de soporte: parte del precio se reconoce al entregar el equipo y parte durante el año de soporte.'],
  ['Con la NIIF 16 el arrendatario reconoce un activo por derecho de uso y un pasivo por arrendamiento. Hay excepciones para arrendamientos de 12 meses o menos y de activos de bajo valor.',''],
  ['La NIIF 9 clasifica los activos financieros en costo amortizado, valor razonable con cambios en otro resultado integral y valor razonable con cambios en resultados. El deterioro se calcula con el modelo de pérdida crediticia esperada.',''],
  ['La NIC 12 reconoce el impuesto diferido por las diferencias temporarias entre el valor contable y el fiscal de activos y pasivos, multiplicadas por la tarifa que aplicará cuando se reviertan.','Una diferencia temporaria imponible de $10.000.000 con tarifa del 35 % genera un pasivo por impuesto diferido de $3.500.000.']
 ],
 iva: [
  ['El IVA se causa en la venta de bienes, la prestación de servicios en Colombia, la importación y algunos juegos de suerte y azar (art. 420 del Estatuto Tributario). La tarifa general es 19 % y hay una diferencial del 5 %.',''],
  ['Los bienes excluidos no causan IVA y el IVA de sus compras no se puede descontar. Los exentos se gravan al 0 %: no cobran IVA pero sí permiten descontar el IVA de compras y pedir devolución.','Las exportaciones son exentas.'],
  ['Son responsables de IVA quienes venden bienes o servicios gravados, salvo las personas naturales que cumplen los requisitos de no responsables (entre ellos, ingresos menores a 3.500 UVT y un solo establecimiento). La periodicidad es bimestral o cuatrimestral.',''],
  ['La retención en la fuente se aplica según el concepto y el tipo de tercero. Tarifas generales de referencia para declarantes: compras 2,5 %, servicios 4 %, arriendo de inmuebles 3,5 % y honorarios 10 % u 11 %. Cada concepto tiene una base mínima en UVT.','Desde el 1 de julio de 2026 rigen otra vez las bases del Decreto 572 de 2025: compras desde 10 UVT y servicios desde 2 UVT. Las bases han cambiado varias veces: verifica la tabla vigente.'],
  ['El IVA se declara en el formulario 300 y las retenciones en el 350. Practica ambos en los simuladores de la pestaña DIAN.','']
 ],
 cin: [
  ['El modelo COSO es el marco más usado de control interno. Busca dar seguridad razonable sobre las operaciones, la información y el cumplimiento de las normas.',''],
  ['COSO tiene cinco componentes: ambiente de control, evaluación de riesgos, actividades de control, información y comunicación, y supervisión o monitoreo.',''],
  ['La matriz de riesgos califica cada riesgo por probabilidad e impacto para priorizar los controles.','Riesgo «pagos duplicados a proveedores»: probabilidad media, impacto alto, prioridad alta.'],
  ['Los controles preventivos evitan que el error ocurra (autorizaciones, segregación de funciones); los detectivos lo encuentran después (conciliaciones, arqueos); los correctivos lo arreglan.',''],
  ['La evaluación del control interno revisa si los controles están bien diseñados y si funcionan. Participan la administración, las áreas de riesgo y cumplimiento y la auditoría interna.','']
 ],
 fco2: [
  ['El WACC es el costo promedio de financiar la empresa: combina el costo de la deuda (después de impuestos) y el costo del patrimonio, según su peso. Una inversión crea valor si rinde más que el WACC.',''],
  ['La estructura de capital es la mezcla entre deuda y patrimonio. Más deuda puede aumentar la rentabilidad del patrimonio, pero también el riesgo.',''],
  ['Un peso hoy vale más que un peso mañana. Para comparar flujos de distintas fechas se llevan a valor presente o futuro con una tasa.',''],
  ['El capital de trabajo financia la operación diaria. El ciclo de conversión del efectivo es: días de inventario + días de cartera − días de proveedores.','Inventario 40 días, cartera 30 y proveedores 25: el ciclo es de 45 días.'],
  ['Las empresas se valoran sobre todo por flujo de caja descontado (traer a hoy los flujos futuros) o por múltiplos de empresas comparables.','']
 ],

 // ---------- Semestre 7 ----------
 rpj: [
  ['La depuración es: ingresos − devoluciones − ingresos no constitutivos = ingresos netos; − costos y deducciones = renta líquida; − compensaciones = renta líquida gravable. Los costos y gastos deben tener relación de causalidad, necesidad y proporcionalidad (art. 107).',''],
  ['La tarifa general del impuesto de renta de las personas jurídicas es 35 % (art. 240). Algunos sectores tienen tarifas especiales y existe un ajuste para que la tasa mínima de tributación no sea inferior al 15 %.',''],
  ['La conciliación fiscal muestra las diferencias entre la contabilidad (NIIF) y la declaración de renta. Las personas jurídicas obligadas la reportan en el formato 2516.',''],
  ['El formulario 110 se organiza en: patrimonio, ingresos, costos y deducciones, renta, ganancias ocasionales y liquidación privada. Practícalo en el simulador de la pestaña DIAN.',''],
  ['El anticipo es un pago adelantado del impuesto del año siguiente: 25 % el primer año que se declara, 50 % el segundo y 75 % desde el tercero (art. 807). Los descuentos tributarios se restan del impuesto, por ejemplo por donaciones o impuestos pagados en el exterior.','']
 ],
 aud: [
  ['La planeación incluye conocer la empresa y su entorno, evaluar riesgos y definir la estrategia y el plan de auditoría.',''],
  ['La materialidad es la cifra a partir de la cual un error podría cambiar las decisiones de los usuarios. Se fija con un porcentaje de una base, como la utilidad antes de impuestos o los ingresos.','5 % de una utilidad antes de impuestos de $400 millones: materialidad de $20 millones.'],
  ['La evidencia debe ser suficiente (cantidad) y adecuada (calidad). Todo se documenta en papeles de trabajo que permitan a otro auditor entender lo que se hizo.',''],
  ['Las pruebas sustantivas (de detalle y analíticas) buscan errores materiales en saldos y transacciones, y verifican afirmaciones como existencia, integridad, valoración, derechos y presentación.',''],
  ['El informe expresa la opinión: no modificada (limpia), con salvedades, desfavorable o abstención de opinión (NIA 700 y 705).','']
 ],
 cpu: [
  ['La Contaduría General de la Nación (CGN) define el Régimen de Contabilidad Pública que aplican las entidades del Estado.',''],
  ['La CGN tiene marcos normativos distintos para empresas públicas y para entidades de gobierno, que siguen normas internacionales del sector público adaptadas.',''],
  ['Cada marco tiene su Catálogo General de Cuentas, con códigos y descripciones que todas las entidades deben usar.',''],
  ['El presupuesto público registra apropiaciones, compromisos, obligaciones y pagos; la contabilidad pública registra por devengo. Ambos deben conciliarse.',''],
  ['Las entidades reportan su información contable a la CGN a través del sistema CHIP, en los plazos que esta fija.','']
 ],
 ter: [
  ['El ICA grava los ingresos por actividades industriales, comerciales y de servicios en cada municipio. La base son los ingresos brutos menos devoluciones y deducciones permitidas, y la tarifa es por mil según la actividad y el municipio.','Ingresos de $100.000.000 con tarifa de 9,66 por mil: ICA de $966.000.'],
  ['La reteica es un cobro anticipado del ICA que practican los agentes de retención que designa cada municipio.',''],
  ['El predial grava la propiedad de inmuebles. Se calcula sobre el avalúo catastral con una tarifa por mil que fija cada concejo.',''],
  ['Avisos y tableros es un complemento del ICA (normalmente 15 % del ICA) para quien anuncia su negocio en el espacio público.',''],
  ['Las estampillas son tributos departamentales o municipales que se cobran en contratos y trámites con entidades públicas, por ejemplo para universidades o adultos mayores.','']
 ],

 // ---------- Semestre 8 ----------
 rev: [
  ['Deben tener revisor fiscal las sociedades anónimas, las sucursales de sociedades extranjeras y las sociedades que al cierre del año anterior tengan activos brutos de 5.000 salarios mínimos o más, o ingresos brutos de 3.000 salarios mínimos o más, entre otras.',''],
  ['Sus funciones (art. 207 del Código de Comercio) incluyen verificar que las operaciones se ajusten a la ley y a los estatutos, informar irregularidades, velar por la contabilidad, inspeccionar los bienes y dictaminar los estados financieros.',''],
  ['No puede ser revisor fiscal quien sea socio de la sociedad o de sus vinculadas, pariente de administradores o funcionarios dentro de los grados que fija la ley, ni quien tenga otro cargo en la misma sociedad (art. 205).',''],
  ['El dictamen expresa si los estados financieros son razonables, si la contabilidad se lleva conforme a la ley y si hay controles adecuados (art. 208).',''],
  ['El revisor fiscal responde por los perjuicios que cause por negligencia y puede tener responsabilidad penal si certifica hechos contrarios a la realidad (arts. 211 y 212).','']
 ],
 nia: [
  ['Las NIA se agrupan por series: 200 (principios generales), 300 y 400 (riesgos), 500 (evidencia), 600 (uso del trabajo de otros) y 700 (conclusiones e informe).',''],
  ['La NIA 200 dice que el objetivo del auditor es obtener seguridad razonable de que los estados financieros no tienen errores materiales y emitir un informe. Exige escepticismo y juicio profesional.',''],
  ['La NIA 315 pide entender la entidad, su entorno y su control interno para identificar y valorar los riesgos de error material.',''],
  ['La NIA 700 define el informe con opinión no modificada; las NIA 705 y 706 tratan las opiniones modificadas y los párrafos de énfasis.',''],
  ['La NIGC 1 exige a las firmas de auditoría un sistema de gestión de la calidad para que sus trabajos cumplan las normas.','']
 ],
 ptr: [
  ['Los deberes formales incluyen inscribirse en el RUT, declarar, facturar, informar (exógena), llevar contabilidad cuando corresponda y conservar la información.',''],
  ['La sanción por extemporaneidad es del 5 % del impuesto por cada mes o fracción de retraso, sin pasar del 100 % (art. 641). La de corrección es del 10 % del mayor valor a pagar si se corrige antes de un emplazamiento (art. 644). Ninguna puede ser menor a 10 UVT.','IVA de $4.000.000 presentado con 2 meses de retraso: sanción de $400.000, que sube a la mínima de 10 UVT.'],
  ['La declaración queda en firme, por regla general, 3 años después del vencimiento del plazo para declarar (art. 714). Hay plazos especiales, como en declaraciones con pérdidas o con beneficio de auditoría.',''],
  ['La DIAN fiscaliza con emplazamientos, requerimientos especiales y liquidaciones oficiales. El contribuyente puede responder y aportar pruebas en cada etapa.',''],
  ['Contra las liquidaciones oficiales y las sanciones procede el recurso de reconsideración. Los saldos a favor se pueden pedir en devolución dentro de los plazos legales.','']
 ],
 cef: [
  ['Según la NIIF 10, hay control cuando un inversor tiene poder sobre la participada, está expuesto a sus rendimientos variables y puede usar su poder para afectarlos. Quien controla consolida.',''],
  ['Al consolidar se eliminan los saldos y las operaciones entre las empresas del grupo, incluidas las utilidades no realizadas, para no contar dos veces.','La matriz le vende mercancía a su filial: esa venta y la cuenta por cobrar entre ellas se eliminan.'],
  ['La participación no controladora es la parte del patrimonio y del resultado de la subsidiaria que pertenece a otros accionistas. Se presenta por separado dentro del patrimonio.',''],
  ['La NIIF 3 aplica el método de adquisición en las combinaciones de negocios: se miden a valor razonable los activos y pasivos adquiridos y la diferencia con lo pagado es plusvalía.',''],
  ['El método de participación reconoce la parte que le corresponde al inversor en los resultados de una asociada o negocio conjunto (NIC 28).','']
 ],

 // ---------- Semestre 9 ----------
 pta: [
  ['La ley ofrece beneficios como rentas exentas, deducciones especiales y descuentos tributarios. Conocerlos permite pagar lo justo, siempre que se cumplan sus requisitos.',''],
  ['El Régimen Simple reemplaza el impuesto de renta y unifica otros tributos, con tarifas sobre los ingresos brutos según la actividad. Conviene compararlo con el régimen ordinario caso por caso.',''],
  ['La planeación lícita usa las opciones que da la ley. La elusión usa operaciones artificiosas para pagar menos y la DIAN puede desconocerlas (art. 869). La evasión es ocultar ingresos o inflar costos y puede ser delito.',''],
  ['Las operaciones con vinculados del exterior deben pactarse a precios de mercado (principio de plena competencia) y documentarse cuando se superan ciertos topes.',''],
  ['Las entidades sin ánimo de lucro calificadas en el régimen tributario especial pagan una tarifa del 20 % sobre el beneficio neto que no reinvierten, y deben actualizar su calificación cada año.','']
 ],
 epr: [
  ['El estudio de mercado estima la demanda, la oferta, los precios y los canales de venta del producto o servicio.',''],
  ['El flujo de caja del proyecto incluye la inversión inicial, los ingresos y costos de cada año, los impuestos, el capital de trabajo y el valor de salvamento al final.',''],
  ['El VPN trae a hoy todos los flujos con la tasa de oportunidad y les resta la inversión. Si es mayor que cero, el proyecto crea valor.','Inversión de $100 millones y flujos que valen $120 millones hoy: VPN de $20 millones.'],
  ['La TIR es la tasa que hace el VPN igual a cero. Si es mayor que la tasa de oportunidad, el proyecto es atractivo.',''],
  ['El análisis de sensibilidad cambia variables clave (precio, ventas, costos) y arma escenarios pesimista, probable y optimista para medir el riesgo.','']
 ],
 ies: [
  ['El Código de Ética del IESBA es el estándar internacional para contadores profesionales. En Colombia está incorporado en las normas de aseguramiento del Decreto 2420 de 2015.',''],
  ['Sus cinco principios fundamentales son: integridad, objetividad, competencia y diligencia profesionales, confidencialidad y comportamiento profesional.',''],
  ['Las amenazas a esos principios son: interés propio, autorrevisión, abogacía, familiaridad e intimidación. Ante cada amenaza se aplican salvaguardas o se renuncia al trabajo.','Auditar estados financieros que el mismo contador preparó es una amenaza de autorrevisión.'],
  ['El auditor debe ser independiente de mente (actuar con objetividad) y en apariencia (que un tercero no dude de su objetividad).',''],
  ['Los casos éticos se resuelven identificando los hechos, los principios en juego, las amenazas, las salvaguardas posibles y la decisión que mejor protege el interés público.','']
 ],
 spr: [
  ['Todos los estudiantes presentan los módulos genéricos: lectura crítica, razonamiento cuantitativo, competencias ciudadanas, comunicación escrita e inglés.',''],
  ['El módulo de información y control contable evalúa el manejo de la información contable y financiera, el control y el aseguramiento.',''],
  ['El módulo de gestión financiera evalúa decisiones de inversión, financiación y análisis de la información financiera.',''],
  ['En lectura crítica se identifican ideas, se relacionan partes del texto y se evalúan argumentos. En comunicación escrita se redacta un texto argumentativo claro y coherente.',''],
  ['Las opciones de grado dependen de cada universidad: trabajo de grado o monografía, práctica empresarial o pasantía, diplomado, seminario o créditos de posgrado.','']
 ]

};
