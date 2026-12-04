/* V4.9.1 · Banco léxico original, editable y local. No se extrae de diccionarios ajenos. */
(()=>{
const B=window.BANCOS;
const pairs=s=>s.trim().split('\n').map(l=>l.trim().split('|'));
const add=(dst,src,key=x=>JSON.stringify(x))=>{let seen=new Set(dst.map(key));for(let x of src){let k=key(x);if(!seen.has(k)){dst.push(x);seen.add(k)}}};
add(B.synonyms,pairs(`
feliz|contento
listo|preparado
calmo|tranquilo
asustado|espantado
cansado|fatigado
rico|adinerado
pobre|necesitado
suave|delicado
áspero|rugoso
limpio|aseado
sucio|manchado
firme|estable
serio|formal
solo|solitario
vacío|desocupado
antiguo|viejo
nuevo|reciente
lejano|distante
cercano|próximo
bello|precioso
alto|elevado
fino|delgado
gordo|grueso
hondo|profundo
amplio|espacioso
angosto|estrecho
oscuro|sombrío
claro|luminoso
ruidoso|bullicioso
húmedo|mojado
seco|árido
helado|gélido
caliente|ardiente
dulce|azucarado
sabroso|delicioso
barato|económico
caro|costoso
famoso|célebre
fuerte|robusto
débil|frágil
lento|pausado
breve|corto
largo|extenso
común|habitual
raro|inusual
correcto|acertado
falso|erróneo
seguro|fiable
útil|práctico
prudente|cauto
justo|equitativo
honesto|sincero
astuto|sagaz
curioso|inquisitivo
atento|considerado
lindo|bonito
andar|caminar
correr|trotar
agarrar|asir
coger|tomar
lanzar|arrojar
quitar|retirar
poner|colocar
unir|juntar
separar|dividir
romper|quebrar
reparar|arreglar
limpiar|asear
cerrar|clausurar
abrir|destapar
llenar|colm ar
vaciar|desocupar
pedir|solicitar
contestar|responder
preguntar|interrogar
avisar|advertir
mostrar|enseñar
aprender|asimilar
explicar|aclarar
pensar|reflexionar
imaginar|concebir
recordar|rememorar
olvidar|desrecordar
notar|percibir
ver|divisar
oír|escuchar
sujetar|sostener
ocultar|esconder
hallar|encontrar
reunir|congregar
viajar|desplazarse
regresar|volver
partir|marcharse
parar|detener
seguir|continuar
subir|ascender
bajar|descender
crecer|aumentar
menguar|disminuir
permitir|autorizar
prohibir|vetar
cambiar|modificar
medir|cuantificar
ordenar|organizar
escoger|seleccionar
fabricar|elaborar
construir|edificar
derribar|demoler
conservar|preservar
prevenir|evitar
aprobar|aceptar
rechazar|repudiar
citar|mencionar
resumir|sintetizar
comparar|cotejar
investigar|indagar
cooperar|colaborar
resolver|solucionar
acabar|concluir
iniciar|comenzar
obtener|conseguir
entregar|dar
comprar|adquirir
vender|comercializar
ahorrar|economizar
gastar|consumir
alumno|estudiante
maestro|docente
colegio|escuela
cuaderno|libreta
coche|automóvil
barco|embarcación
comida|alimento
ropa|vestimenta
zapato|calzado
cara|rostro
pelo|cabello
boca|orificio
ruido|estruendo
fiesta|celebración
cuento|relato
inicio|comienzo
final|desenlace
meta|objetivo
error|equivocación
duda|incertidumbre
idea|ocurrencia
ayuda|apoyo
alegría|gozo
pena|tristeza
miedo|temor
calma|sosiego
furia|ira
valor|coraje
cariño|afecto
amistad|compañerismo
respeto|consideración
peligro|riesgo
resultado|consecuencia
norma|regla
motivo|razón
solución|respuesta
cima|cumbre
cueva|gruta
orilla|ribera
charco|puddle
bosque|arboleda
prado|pradera
sendero|senda
brisa|airecillo
lluvia|precipitación
sombra|penumbra
luz|claridad
` ).filter(x=>!['colm ar','puddle','desrecordar','orificio','compañerismo','consecuencia','respuesta','escuchar','trotar','desocupado'].includes(x[1])),x=>x[0]+'|'+x[1]);
add(B.antonyms,pairs(`
feliz|infeliz
contento|disgustado
valiente|cobarde
tranquilo|inquieto
sereno|nervioso
amable|antipático
educado|descortés
sincero|mentiroso
paciente|impaciente
atento|desatento
activo|pasivo
vivo|muerto
sano|enfermo
rico|pobre
joven|anciano
antiguo|moderno
reciente|remoto
suave|áspero
fino|grueso
ligero|pesado
hondo|superficial
amplio|reducido
húmedo|seco
luminoso|tenebroso
ruidoso|silencioso
caliente|helado
barato|caro
abundante|escaso
suficiente|insuficiente
correcto|incorrecto
verdadero|falso
útil|inútil
seguro|inseguro
normal|anormal
igual|diferente
par|impar
exacto|inexacto
completo|incompleto
perfecto|imperfecto
legal|ilegal
regular|irregular
probable|improbable
conocido|desconocido
conforme|disconforme
capaz|incapaz
cómodo|incómodo
dependiente|independiente
justificado|injustificado
permitido|prohibido
flexible|rígido
frágil|resistente
público|privado
interior|exterior
superior|inferior
anterior|posterior
vertical|horizontal
positivo|negativo
optimista|pesimista
presente|ausente
puntual|impuntual
unir|separar
juntar|dispersar
encender|apagar
conectar|desconectar
atar|desatar
montar|desmontar
coser|descoser
vestir|desvestir
cubrir|descubrir
ocultar|mostrar
perder|encontrar
partir|regresar
llegar|marcharse
acercar|alejar
empezar|terminar
continuar|interrumpir
crecer|decrecer
sumar|restar
multiplicar|dividir
estirar|encoger
hinchar|deshinchar
acelerar|frenar
empujar|tirar
levantar|bajar
comprar|vender
prestar|devolver
ahorrar|derrochar
aprobar|suspender
permitir|prohibir
obedecer|desobedecer
amar|odiar
reír|llorar
hablar|callar
preguntar|responder
aparecer|desaparecer
nacer|morir
enseñar|aprender
recompensar|castigar
proteger|desproteger
ordenar|desordenar
limpiar|ensuciar
arreglar|estropear
conservar|destruir
recordar|olvidar
acertar|fallar
hacer|deshacer
lograr|fracasar
invierno|verano
mañana|noche
amanecer|anochecer
entrada|salida
principio|fin
origen|destino
éxito|fracaso
paz|guerra
amor|odio
abundancia|escasez
alegría|tristeza
presencia|ausencia
verdad|mentira
orden|desorden
justicia|injusticia
ventaja|desventaja
fortuna|desgracia
posibilidad|imposibilidad
` ).filter(x=>!['prestar','preguntar','comprar','vender','empujar','invierno','rico','joven','perder','partir','llegar','reír','fortuna','enseñar','mañana','origen','par','vertical','positivo','multiplicar'].includes(x[0])),x=>x[0]+'|'+x[1]);
// Campos con palabras propias de la categoría, sin tildes para sopas de letras.
let cats=pairs(`
Frutas|MANZANA PERA PLATANO NARANJA UVA FRESA CEREZA KIWI MANGO MELON SANDIA LIMON CIRUELA HIGO
Verduras|ACELGA LECHUGA COL PUERRO APIO TOMATE PIMIENTO CEBOLLA ZANAHORIA RABANO NABO CALABAZA PEPINO BROCOLI
Aves|AGUILA PALOMA GORRION CANARIO BUHO CISNE PATO OCA GAVIOTA FLAMENCO HALCON AVESTRUZ
Mamíferos|ELEFANTE JIRAFA LEON TIGRE LOBO ZORRO CONEJO CEBRA CABALLO VACA CABRA DELFIN BALLENA
Insectos|MOSCA ABEJA AVISPA HORMIGA MARIPOSA ESCARABAJO GRILLO MOSQUITO LIBELULA POLILLA
Instrumentos|PIANO FLAUTA GUITARRA TAMBOR VIOLIN TROMPETA ARPA CLARINETE SAXOFON ACORDEON
Deportes|TENIS FUTBOL NATACION BALONCESTO CICLISMO ESGRIMA ATLETISMO RUGBY JUDO BOXEO PADEL
Herramientas|MARTILLO TENAZAS ALICATES SIERRA TALADRO LLAVE LIMA PALA TIJERAS PINZAS NIVEL
Profesiones|MEDICO PANADERO DOCENTE PILOTO PINTOR BOMBERO POLICIA JARDINERO CARTERO MUSICO COCINERO
Ropa|CAMISA PANTALON FALDA ABRIGO GORRO BUFANDA GUANTE VESTIDO JERSEY CALCETIN CHAQUETA
Calzado|BOTA ZAPATO SANDALIA ZAPATILLA CHANCLA ALPARGATA ZUECO BABUCHA MOCASIN
Muebles|MESA SILLA SOFA ARMARIO CAMA ESTANTE COMODA ESCRITORIO BANCO TABURETE VITRINA
Cocina|PLATO VASO CUCHARA TENEDOR CUCHILLO OLLA SARTEN TAZA JARRA COLADOR BATIDORA
Baño|JABON TOALLA ESPONJA DUCHA BAÑERA LAVABO PEINE CEPILLO ESPEJO CHAMPU
Material escolar|LAPIZ GOMA REGLA ESTUCHE LIBRETA CARPETA COMPAS ROTULADOR TIJERAS PIZARRA TIZA
Transportes|COCHE TREN AVION BARCO BICICLETA AUTOBUS MOTO CAMION TRANVIA METRO TRACTOR
Planetas|MERCURIO VENUS TIERRA MARTE JUPITER SATURNO URANO NEPTUNO
Relieve|MONTAÑA VALLE LLANURA MESETA COLINA SIERRA CORDILLERA ACANTILADO CAÑON LADERA
Tiempo atmosférico|LLUVIA NIEVE VIENTO GRANIZO NIEBLA TORMENTA TRUENO RAYO ROCIO HELADA
Árboles|PINO ROBLE ENCINA OLIVO ALAMO ABETO SAUCE CIPRES CEDRO CASTAÑO HAYA
Flores|ROSA TULIPAN MARGARITA CLAVEL VIOLETA JAZMIN LIRIO ORQUIDEA AMAPOLA DALIA
Cuerpo humano|CABEZA BRAZO PIERNA MANO PIE CODO RODILLA TOBILLO CUELLO HOMBRO NARIZ OJO
Sentimientos|ALEGRIA TRISTEZA MIEDO SORPRESA VERGUENZA RABIA CALMA ENVIDIA ORGULLO CARIÑO
Figuras geométricas|CIRCULO CUADRADO TRIANGULO ROMBO TRAPECIO RECTANGULO PENTAGONO HEXAGONO OVALO
Materiales|MADERA VIDRIO PAPEL CARTON PLASTICO HIERRO COBRE ALUMINIO ALGODON LANA PIEDRA
Comidas|SOPA ENSALADA TORTILLA GUISO PAELLA GAZPACHO PURE CROQUETA EMPANADA BOCADILLO
Dulces|BIZCOCHO TURRON GALLETA TARTA HELADO FLAN MAZAPAN CHURRO CARAMELO ROSQUILLA
Legumbres|LENTEJA GARBANZO ALUBIA GUISANTE HABA SOJA
Peces|SARDINA ATUN MERLUZA BACALAO SALMON TRUCHA LUBINA DORADA BOQUERON CARPA
Reptiles|LAGARTO LAGARTIJA COCODRILO TORTUGA SERPIENTE CAMALEON IGUANA VIBORA
Juguetes|PELOTA COMBA TROMPO MUÑECA CANICA PUZLE YOYO COMETA PATIN TAMBOR
Edificios|CASA COLEGIO HOSPITAL MUSEO TEATRO BIBLIOTECA CASTILLO PALACIO ESTACION MERCADO
Acciones|CORRER SALTAR NADAR LEER CANTAR PINTAR ESCRIBIR BAILAR DORMIR CAMINAR
` ).map(([n,s])=>[n,s.split(' ')]);add(B.wordsets,cats,x=>x[0]);
const families=pairs(`
agua|aguacero|aguado|aguador|aguja
árbol|arbolito|arboleda|arbolado|árbitro
arena|arenal|arenoso|arenilla|arenque
barco|barquero|barquito|embarcación|barba
bosque|boscoso|bosquecillo|bosquejo|bostezo
café|cafetera|cafetería|cafetal|cafre
calor|caluroso|calentar|calefacción|calamar
camino|caminante|caminar|caminito|camisa
campo|campestre|campesino|campito|campana
carne|carnicero|carnicería|carnoso|carnaval
carta|cartero|cartería|cartita|cartón
cepillo|cepillar|cepillado|cepillito|cepa
chocolate|chocolatero|chocolatería|chocolatina|choza
cocina|cocinar|cocinero|cocinita|cocodrilo
color|colorear|colorido|colorante|colonia
comida|comer|comedor|comestible|cometa
corte|cortar|cortador|recorte|corteza
cristal|cristalino|cristalera|cristalería|crisálida
cuadro|cuadrito|encuadrar|recuadro|cuadrilla
diente|dentista|dentadura|dental|dintel
dulce|dulzura|endulzar|dulcería|duelo
escribir|escritor|escritura|escrito|escudo
estrella|estrellado|estrellita|estrellar|estrecho
fruta|frutero|frutería|frutal|fruto seco
fuego|foguera|fogata|fogón|fuga
helado|helar|heladería|heladero|helicóptero
hoja|hojarasca|hojita|hojear|hoguera
huevo|huevera|huevito|huevería|hueso
jardín|jardinero|jardinería|jardincito|jarra
juego|jugar|jugador|juguete|jugo
lana|lanero|lanudo|lanar|lancha
leche|lechero|lechería|lechoso|lechuza
leña|leñador|leñera|leñoso|lengua
luz|lucecita|lucero|luminoso|lucha
madera|maderero|maderita|maderería|madre
mano|manita|manotazo|manosear|manzana
mesa|mesita|mesón|mesero|meseta
montaña|montañero|montañés|montañoso|montón
música|musical|músico|musicólogo|museo
nube|nuboso|nubarrón|nublado|nuca
ojo|ojera|ojito|ojear|ojalá
pájaro|pajarito|pajarera|pajarería|paja
pastel|pastelero|pastelería|pastelito|pasto
piedra|pedregal|pedrusco|pedrería|pierna
pintura|pintor|pintar|pintado|pinza
planta|plantar|plantación|plantita|planeta
pluma|plumero|plumaje|plumita|plomo
puerta|portero|portazo|portal|puerto
queso|quesero|quesería|quesito|queja
reloj|relojero|relojería|relojito|relámpago
ropa|ropaje|ropero|ropita|roca
sal|salero|salado|salazón|salto
silla|sillita|sillón|sillería|silbato
sol|solar|soleado|solana|soldado
sombra|sombrilla|sombreado|sombrear|sombrero
taza|tacita|tazón|tacero|tarea
teatro|teatral|teatrillo|teatralizar|té
tierra|terreno|terrestre|terroso|tienda
tren|trencito|trenecito|ferroviario|trenza
viento|ventoso|ventisca|ventarrón|viernes
zapato|zapatero|zapatería|zapatito|zapo
`).filter(x=>!['bosque','carta','fruta','fuego','huevo','luz','mesa','puerta','sombra','taza','tren','zapato','calor','comida','corte','cuadro','estrella','helado','hoja','juego','lana','mano','ojo','pájaro','piedra','sal','sol','viento'].includes(x[0])); families.push(...pairs(`pan|panadero|panadería|panecillo|pantalón
flor|florero|florista|floristería|flotar
mar|marino|marítimo|marinero|marco
casa|casero|casita|caserío|casco
libro|librero|librería|librito|libre
papel|papelera|papelería|papelito|papaya
puente|puentecito|puentear|puentecillo|puño
barro|barrizal|barroso|barrillo|barril
baile|bailar|bailarín|bailable|bahía
broma|bromista|bromear|bromita|brocha
caja|cajero|cajita|cajón|cactus
cama|camita|camastro|encamado|camino
campana|campanario|campanilla|campanada|campo
canto|cantar|cantante|cantor|cantera
cesta|cestero|cestería|cestita|césped
cobre|cobrizo|cobreado|cobrero|cobra
dibujo|dibujar|dibujante|dibujito|duda
flauta|flautista|flautín|flautita|flama
gota|gotera|gotita|gotear|gato
hilo|hilera|hilar|hilado|hielo
huerta|huerto|hortelano|hortícola|huella
lago|laguito|laguna|lagunilla|largo
limón|limonero|limonada|limoncito|limosna
moneda|monedero|monedita|monetario|montaña
naranja|naranjo|naranjada|naranjita|nariz
nieve|nevado|nevar|nevada|nieto
pelo|peluca|peluquero|peludo|pelota
perro|perrito|perrera|perrazo|percha
pico|picotazo|picotear|picudo|piscina
queso|quesera|quesero|quesito|quema
semilla|semillero|semillita|semillar|semana
sopa|sopera|sopita|sopero|soplar
vino|vinagre|vinatero|vinícola|viento
`.trim()).filter(x=>!['puente','cama','cobre','huerta','lago','pelo','pico','queso','semilla','vino'].includes(x[0]))); B.families49=families;
add(B.nouns,pairs(`
actor|actriz|actores|actrices
cantante|cantante|cantantes|cantantes
cocinero|cocinera|cocineros|cocineras
panadero|panadera|panaderos|panaderas
bombero|bombera|bomberos|bomberas
enfermero|enfermera|enfermeros|enfermeras
médico|médica|médicos|médicas
músico|música|músicos|músicas
cartero|cartera|carteros|carteras
camarero|camarera|camareros|camareras
granjero|granjera|granjeros|granjeras
peluquero|peluquera|peluqueros|peluqueras
zapatero|zapatera|zapateros|zapateras
pastelero|pastelera|pasteleros|pasteleras
vendedor|vendedora|vendedores|vendedoras
nadador|nadadora|nadadores|nadadoras
corredor|corredora|corredores|corredoras
jugador|jugadora|jugadores|jugadoras
escritor|escritora|escritores|escritoras
director|directora|directores|directoras
inventor|inventora|inventores|inventoras
investigador|investigadora|investigadores|investigadoras
científico|científica|científicos|científicas
astronauta|astronauta|astronautas|astronautas
obrero|obrera|obreros|obreras
mecánico|mecánica|mecánicos|mecánicas
arquitecto|arquitecta|arquitectos|arquitectas
ingeniero|ingeniera|ingenieros|ingenieras
lobo|loba|lobos|lobas
oso|osa|osos|osas
zorro|zorra|zorros|zorras
burro|burra|burros|burras
caballo|yegua|caballos|yeguas
gallo|gallina|gallos|gallinas
pato|pata|patos|patas
ciervo|cierva|ciervos|ciervas
tigre|tigresa|tigres|tigresas
` ).filter(x=>x[0]!==x[1]),x=>x[0]);
// Combinaciones revisadas por concordancia. Verbos compatibles con el mapa de infinitivos previo.
const sentenceGroups=pairs(`
El|gato|tranquilo dormilón pequeño curioso|duerme salta corre
La|gata|blanca tranquila pequeña curiosa|duerme salta camina
El|perro|negro alegre pequeño veloz|corre salta camina
La|perra|blanca alegre tranquila juguetona|corre salta camina
El|pájaro|pequeño azul inquieto veloz|vuela canta salta
La|paloma|blanca gris pequeña tranquila|vuela camina
El|niño|alegre atento curioso responsable|canta estudia camina corre
La|niña|alegre atenta curiosa responsable|canta estudia camina corre
El|abuelo|tranquilo amable paciente alegre|camina duerme canta
La|abuela|tranquila amable paciente alegre|camina duerme canta
El|alumno|atento responsable curioso tranquilo|estudia observa
La|alumna|atenta responsable curiosa tranquila|estudia observa
El|ciclista|veloz hábil joven prudente|pedalea avanza
El|tren|azul antiguo moderno rápido|avanza
El|barco|blanco pesquero pequeño antiguo|navega avanza
La|barca|azul pequeña vieja ligera|navega avanza
El|viento|fuerte suave frío cálido|sopla
La|lluvia|intensa suave fina abundante|cae
El|río|caudaloso tranquilo ancho profundo|fluye avanza
La|música|suave alegre tranquila lenta|suena
Los|niños|alegres curiosos atentos responsables|preguntan
Las|niñas|alegres curiosas atentas responsables|preguntan
Los|científicos|jóvenes curiosos atentos pacientes|investigan
Las|científicas|jóvenes curiosas atentas pacientes|investigan
Los|árboles|altos verdes jóvenes robustos|crecen resisten
Las|flores|amarillas rojas pequeñas blancas|crecen
Las|estrellas|brillantes lejanas luminosas pequeñas|relucen
`);let sent=[];for(let [art,n,adjs,verbs] of sentenceGroups)for(let a of adjs.split(' '))for(let v of verbs.split(' ')){let sub=`${art} ${n} ${a}`;sent.push([`${sub} ${v}.`,n,a,v,sub,v])}add(B.sentences,sent,x=>x[0]);
// Vocabulario silabeado explícitamente: se evita segmentar automáticamente palabras desconocidas.
const vetted=`a-ba-ni-co a-be-ja a-be-dul a-bri-go a-bro-jo a-cei-te a-cei-tu-na a-ce-ra a-cla-rar a-co-ger a-cor-de-ón a-cu-na-do a-dor-no a-dul-to a-fec-to a-fren-ta a-ga-rre a-gua-do a-gu-ja a-la-crán a-lar-ma al-bar-ca al-ber-gue al-ca-cho-fa al-can-cí-a al-ca-pa-rra al-cor-no-que al-cu-za al-de-a al-fa-re-ro al-fi-ler al-go-dón al-ha-ja al-ja-ba al-ji-be al-mi-ran-te al-mo-ha-da al-muer-zo al-qui-ler al-re-de-dor a-ma-po-la a-ma-ble a-ma-ri-llo a-ma-rrar a-mi-go a-mol-dar an-cla-je an-da-mio an-dar an-gos-to an-he-lo an-ti-faz an-to-jo an-zue-lo a-pa-ga-dor a-par-ta-do a-pe-lli-do a-pla-zar a-plau-dir a-pren-der a-que-lla ar-bo-le-da ar-bo-li-to ar-bus-to ar-ca-da ar-chi-vo ar-ci-lla ar-cón ar-dor ar-ma-rio ar-mo-ní-a ar-que-ro ar-ru-gar ar-te-ria ar-tí-cu-lo as-cen-sor as-co as-tro-nau-ta a-trac-ti-vo a-tra-par a-ven-tu-ra a-vis-pa a-zu-le-jo ba-lan-za ba-lon-ces-to ba-lu-ar-te bar-qui-to ba-rra-ca ba-rri-ga bas-tón ba-te-a ba-ti-do bi-blio-te-ca bi-ci-cle-ta biz-co-cho blan-cu-ra blin-da-je blo-que-o blu-són bo-ca-di-llo bol-si-llo bom-be-ro bom-bi-lla bo-te-lla bra-ce-o bra-si-le-ño bre-cha bre-ve-dad bri-ga-da bri-llan-te bri-llo brin-co bro-cal bro-cha-zo bro-ma bro-te bru-ma bru-tal ca-bri-to ca-bre-ro ca-la-ba-za ca-len-da-rio ca-li-gra-fí-a ca-mi-se-ta ca-na-rio can-de-la-bro can-gu-ro can-ti-na can-to-ra ca-pa-ra-zón ca-pi-tán ca-ra-col car-pin-te-ro ca-rre-te-ra ca-rri-llo cas-ca-bel cas-ti-llo ca-te-dral ce-bo-lle-ta ce-re-za ce-rra-du-ra cha-le-co che-que-ra chi-me-ne-a cho-co-la-te ci-cla-men ci-güe-ña ci-ma cla-ri-ne-te cla-ri-dad cla-si-fi-car cla-ví-cu-la cla-vo cli-ma clo-ro co-bra-dor co-bre-ro co-ci-ne-ro co-co-dri-lo co-li-flor co-lum-na com-pa-ñe-ro com-pás com-pu-ta-dor con-cha con-duc-tor co-ne-jo con-fi-tu-ra con-ti-nuar cor-cho cor-de-ro cor-di-lle-ra cor-ne-ta cor-ti-na cre-a-ción cre-cer cre-ma cre-pús-cu-lo cria-tu-ra cri-sol cro-que-ta cru-ce-ro cua-der-no cua-drí-cu-la cu-bre-ca-ma cu-brir cul-ti-vo cum-ple-a-ños de-co-ra-ción de-lan-tal des-bro-zar des-cu-brir des-ple-gar di-bu-jan-te dic-cio-na-rio dis-fraz do-blez do-bla-je dro-me-da-rio dul-ce-rí-a e-du-ca-ción e-lec-tri-ci-dad em-ba-la-je em-bu-do em-ple-o em-pre-sa en-ca-je en-cen-der en-chu-fe en-cua-der-nar en-fer-me-ra en-gra-na-je en-la-ce en-re-da-de-ra en-sa-la-da en-sa-yo en-tre-ga es-ca-la-da es-ca-ma es-ca-pe es-ca-ra-ba-jo es-ce-na-rio es-co-ba es-co-lar es-con-di-te es-cu-do es-cue-la es-cul-tu-ra es-gri-ma es-me-ral-da es-pá-rra-go es-pe-jo es-pe-ran-za es-pi-ga es-pu-ma es-qui-na es-ta-ción es-tan-te es-tre-lla es-tu-che ex-ca-va-do-ra ex-cur-sio-nis-ta ex-pli-car ex-plo-rar ex-tra-er fa-ro-la fe-rre-te-rí-a fi-gu-ri-ta fla-men-co fla-ne-ra fle-cha-zo fle-co fle-xión flo-re-ro flo-res-ta flo-ri-do flui-do flu-jo fra-ca-so fra-gan-cia fra-gua fra-se-o fre-ga-de-ro fre-no fre-sal fri-go-rí-fi-co fro-ta-mien-to fru-ta-les fru-te-ro fru-ti-lla ga-bi-ne-te ga-lle-ta gar-ban-zo ge-ne-ro-si-dad glo-bo gló-bu-lo glo-ria glo-rie-ta go-lo-si-na gra-ba-do gra-na-da gra-ni-zo gra-pa gra-ti-tud gre-ca gre-mio gri-ma gri-tar gro-se-lla grue-sa gru-ta guar-da-rro-pa gui-ta-rra he-la-de-ro hi-gue-ra ho-ja-ras-ca hor-mi-gue-ro hos-pi-tal i-ma-gi-na-ción im-pre-so im-pro-vi-sar im-pul-so in-ca-paz in-cien-so in-clu-so in-cre-í-ble in-dio in-fan-cia in-for-me in-ge-nie-ro in-gre-dien-te ins-pec-tor ins-tru-men-to in-te-rés in-ven-to in-vier-no ja-ba-lí jar-di-ne-rí-a jo-ye-ro ju-gue-te-rí-a la-bo-ra-to-rio la-bra-dor la-gar-ti-ja lám-pa-ra la-pi-ce-ro la-ti-do le-chu-za le-gum-bre le-ña-dor li-bre-rí-a li-bre-ta li-cua-do-ra li-mo-ne-ro lin-ter-na lo-co-mo-to-ra ló-bu-lo ma-ca-rro-nes ma-ce-ta ma-de-re-ro ma-dre-sel-va ma-es-tra mag-ne-tis-mo man-da-ri-na man-te-le-rí-a ma-nu-a-li-dad ma-ri-ne-ro ma-ri-po-sa mar-ti-llo ma-te-ria-les me-lo-co-tón mem-bri-llo mer-ca-de-ro me-rien-da me-te-o-ro-lo-gí-a mi-cros-co-pio mi-ga-ja mi-nia-tu-ra mo-ne-de-ro mon-ta-ña mo-chi-la mu-ñe-que-ra na-tu-ra-le-za ne-ve-ra no-viem-bre nu-bla-do o-bra-dor o-bre-ro ob-ser-va-ción o-cul-tar o-le-a-je ol-fa-to o-li-var or-de-na-dor or-ga-ni-zar o-ri-ga-mi or-ques-ta or-to-gra-fí-a os-cu-ri-dad pa-le-ta pa-lo-mi-ta pan-ta-lla pa-pe-le-ra pa-pa-ga-yo par-que-te pa-sa-dor pa-sa-je-ro pas-te-le-rí-a pa-ti-na-dor pa-tru-lla pe-dir pen-tá-go-no per-fu-me per-ga-mi-no per-li-ta pes-ca-de-ro pes-ta-ña pi-men-te-ro pin-cel pi-rá-mi-de pi-za-rra pla-ca-do pla-ne-ta pla-ne-ta-rio pla-ni-lla plan-ta-ción plan-tel plas-ti-li-na pla-ta-for-ma pla-ta-ne-ro ple-ga-ble ple-ga-do-ra plei-to plo-me-ro plu-me-ro plu-mi-ta plu-món po-le-a po-li-de-por-ti-vo por-ce-la-na por-ta-lá-pi-ces pra-de-ra pre-fe-ri-do pre-gón pre-mio pre-pa-ra-ción pri-ma-ve-ra pri-mo-gé-ni-to prin-ce-sa pris-ma pro-ble-ma pro-ce-so pro-gra-ma pro-me-sa pro-tec-ción prue-ba pul-se-ra pun-ta-da que-bra-da qui-ta-sol ra-ba-ni-to ra-ci-mo ra-que-ta ra-to-ne-ra re-ci-pien-te re-cor-te re-fle-jo re-fres-co re-fri-ge-ra-dor re-ga-de-ra re-gla-men-to re-lo-je-rí-a re-mo-la-cha re-mo-li-no re-pro-du-cir res-ba-la-dor res-pues-ta re-tra-to ri-que-za ro-da-ja ro-di-lla sa-ca-pun-tas sal-pi-car sal-va-vi-das se-ma-na-rio sen-de-ris-ta se-ña-la-dor ser-pen-ti-na si-len-cio so-bre-ca-ma so-bre-ro-pa som-bre-ri-lla sor-pre-sa su-bra-ya-do ta-bla-do ta-bli-ta ta-ble-ro ta-ble-ta ta-la-dra-dor tam-bo-ri-le-ro tan-que te-ja-do tem-pla-do tem-plo tem-pra-no ter-mó-me-tro te-rre-no ti-je-re-ta tin-te-ro ti-po-gra-fí-a tor-ni-llo tra-ba-ja-dor tra-ba-jo tra-bar tra-duc-tor tra-je-ci-to tra-ma tra-mo-ya tran-qui-lo trans-por-te tra-pe-cio tra-ta-do tra-ve-sí-a tre-men-do tren-za-do tri-án-gu-lo tri-bu tri-ci-clo tri-lla tri-mes-tre tri-ne-o tri-pu-la-ción tro-fe-o trom-pe-ta tron-co tro-pa tro-pe-zar true-no tru-fa tru-cha tu-li-pán tur-bi-na u-ni-for-me va-ji-lla va-li-ja ve-le-ro ven-ta-na ven-ti-la-dor ves-tí-bu-lo ves-ti-men-ta via-je-ro vi-drie-ra vio-le-ta vo-ca-bu-la-rio vol-ca-do za-pa-te-rí-a zar-za-mo-ra zo-dí-a-co`;
const accepted=vetted.split(' ').filter(x=>!['a-be-dul','ar-ti-cu-lo','cre-a-ción','cria-tu-ra','flui-do','ci-cla-men','pa-la-bre-ro','co-bre-ro','fre-sal','ga-llo-pe','glo-ria','gri-ma','gre-ca','so-bre-ro-pa','pr i-mo-gé-ni-to','sal-va-vi-das','zo-dí-a-co'].includes(x));
add(B.syllables461,accepted,x=>x.replaceAll('-',''));
// Extend the ordinary syllable bank using the same explicitly segmented entries.
const known=new Set(B.syllables.map(x=>x[0]));for(let seg of accepted){let w=seg.replaceAll('-',''),ss=seg.split('-');if(known.has(w)||ss.length<2)continue;let i=ss.findIndex(x=>/[áéíóú]/.test(x));if(i<0)i=/[aeiouns]$/.test(w)?ss.length-2:ss.length-1;B.syllables.push([w,seg,i]);known.add(w);}

// Ejemplos ortográficos contextualizados, una grafía en blanco.
const orth={bv:pairs(`La _lusa es azul.|b
El _urro lleva una cesta.|b
La _aca come hierba.|v
El _endedor pesa las manzanas.|v
El _olígrafo escribe bien.|b
La _risa mueve las cortinas.|b
La _entisca cubrió el camino.|v
El _uelo salió a tiempo.|v
El _uzón contiene cartas.|b
El _aso está lleno de agua.|v
El ca_allo galopa.|b
La ha_itación está ordenada.|b
La _erdura está fresca.|v
La _andera ondea.|b
El _estido es rojo.|v
La _otella tiene un tapón.|b
El _ombero apagó el incendio.|b
El _isnieto visitó a su bisabuela.|b
La _isita duró una hora.|v
El _alor de la entrada es cinco euros.|v
El _arandal protege la escalera.|b
El em_udo sirve para llenar la botella.|b
El in_ierno trae frío.|v
La en_idia no ayuda a hacer amigos.|v
La _rasa estaba caliente.|b
El _loque pesa mucho.|b
El _rillo del espejo llama la atención.|b
El _iaje dura dos horas.|v
La _oz de la cantante era suave.|v
La _ibliotecaria presta libros.|b`),gj:pairs(`La _ema del huevo es amarilla.|y
El _inete saluda al público.|j
La _irafa come hojas.|j
El _eranio crece en la maceta.|g
La _ente escucha en silencio.|g
El _emelo de Luis estudia aquí.|g
El _irasol creció en verano.|g
La _elatina está en la nevera.|g
La _iganta aparece en el cuento.|g
La _erencia dirige la empresa.|g
El _esto de la mano indica silencio.|g
La _estión del agua es importante.|g
La _eografía estudia lugares.|g
El _ersey abriga mucho.|j
La _eringa está en el botiquín.|j
El _efe organiza el trabajo.|j
El _ilguero canta.|j
El relo_ero arregla el reloj.|j
El dibu_o tiene varios colores.|j
El equipa_e está preparado.|j
El lengua_e sirve para comunicarnos.|j
La reco_ida de papel fue un éxito.|g
La ele_ida recibió un diploma.|g
El mensa_e llegó por la mañana.|j
La pá_ina contiene una tabla.|g
El olea_e aumentó por el viento.|j
Hay que prote_er los ojos.|g
El via_ero lleva una mochila.|j
El reporta_e explica el proyecto.|j
La ima_en muestra una montaña.|g`).filter(x=>x[1]!=='y'),h:pairs(`La _ermana de Ana juega al tenis.|h
La _ormiga lleva una semilla.|h
El _umo sale de la chimenea.|h
El _ilo se rompió.|h
La _uella quedó en el barro.|h
La _uerta tiene tomates.|h
El _ierro se oxida.|h
El _uerto está junto al colegio.|h
La _ierba crece en primavera.|h
La _arina está en el armario.|h
El _amigo llegó temprano.|∅
El _elefante bebe agua.|∅
El _erizo se hizo una bola.|∅
La _estrella brilla.|∅
La _arena estaba caliente.|∅
La _abeja visita la flor.|∅
El _orario cambia mañana.|h
El _orizonte se veía azul.|h
El _otel tiene veinte habitaciones.|h
El _ospital está cerca.|h
El _elicóptero aterrizó.|h
La _erradura del caballo es de metal.|h
La _ormiga trabaja en grupo.|h
El _invierno comienza en diciembre.|∅
La _isla tiene un puerto.|∅
La _orilla está mojada.|∅
El _árbol da sombra.|∅
La _oja cayó al suelo.|h
El _ipo no me deja hablar.|h
La _iedra cubre la pared.|h`),rr:pairs(`El ca_ito tiene cuatro ruedas.|rr
El ca_tero reparte cartas.|r
La co_ea del perro es azul.|rr
El ba_endero limpia la calle.|rr
La co_ona está hecha de papel.|r
La ca_icia fue suave.|r
El guita_ista ensaya.|rr
El ca_il guía el tren.|rr
El ba_il contiene agua.|rr
La a_dilla sube al árbol.|r
El pe_iódico llega cada día.|r
La ca_peta contiene dibujos.|r
El pa_que tiene columpios.|r
El ma_tillo está en la caja.|r
El co_ed or ganó la carrera.|rr
El te_omoto dañó el edificio.|rr
La to_tuga camina despacio.|r
El ce_o está cubierto de hierba.|rr
La ce_eza es roja.|r
El ja_ón contiene flores.|rr
El pa_ón del autobús no existe.|r
El pe_ito mueve la cola.|rr
El ca_usel gira lentamente.|rr
La bo_acha no es una fruta.|rr
La bu_ita come hierba.|rr
El ca_ete de hilo es verde.|rr
El pe_al está cubierto de flores.|r
El co_al es un animal marino.|r
La hie_a no existe.|rr
La ca_era termina aquí.|rr`).filter(x=>!['El co_ed or','El pa_ón','La bo_acha','La hie_a','El pe_al','El te_omoto','La bu_ita','El pe_al'].some(y=>x[0].startsWith(y)))};
for(let [k,v] of Object.entries(orth))add(B.spelling[k],v.map(x=>x.join('|')));
// Dictados originales: tres segmentos por texto, dificultad creciente por curso.
const dict=[
[1,'Lola tiene una pala.','Mueve la arena y hace una casa.','Al final lava la pala y la guarda.','El gato mira la luna.','La luna se ve desde la ventana.','El gato se acuesta en su manta.','Pepe lleva una pera.','La parte con ayuda de su mamá.','Come la pera y deja la mesa limpia.','La rana salta al agua.','Un pato nada junto a ella.','Los dos pasan cerca de una roca.'],
[2,'El viernes Sara llevó un cuento a clase.','Sus amigos escucharon la historia y dibujaron una escena.','Después guardaron los lápices y colocaron el libro en la estantería.','En el patio encontramos una hoja amarilla.','La maestra nos explicó que había caído de un árbol.','La colocamos entre dos papeles y escribimos la fecha.','Miguel preparó una mochila para la excursión.','Metió una botella, un bocadillo y una gorra.','Antes de salir comprobó que llevaba todo lo necesario.','Una abeja voló sobre las flores del jardín.','Clara la observó sin acercar demasiado la mano.','Luego dibujó la abeja y las flores en su cuaderno.'],
[3,'El sábado visitamos el mercado del barrio y compramos fruta para preparar una merienda saludable.','Elegimos manzanas, peras y naranjas maduras. Al llegar a casa, lavamos la fruta y la cortamos en trozos con ayuda de una persona adulta.','Repartimos la merienda en platos iguales y guardamos lo que sobró en la nevera.','El grupo de tercero construyó una pequeña maqueta de un puente utilizando papel, cartón y cinta adhesiva.','Cada equipo probó cuántas gomas podía sostener su estructura sin deformarse. Después anotaron los resultados en una tabla.','Al comparar las maquetas, descubrieron que doblar el papel de distintas maneras podía cambiar su resistencia.','Durante la excursión encontramos huellas junto al sendero y escuchamos el canto de varios pájaros.','La guía nos pidió que observáramos las plantas sin arrancarlas y que guardáramos los residuos en una bolsa.','Antes de regresar, dibujamos un mapa sencillo del recorrido y señalamos los lugares donde habíamos hecho paradas.','En la biblioteca del colegio organizaron una exposición de cuentos ilustrados para que todos pudieran descubrir nuevos libros.','Cada alumno eligió una obra, leyó su título y explicó a sus compañeros por qué le había llamado la atención.','Al terminar, escribieron recomendaciones breves y las colocaron en un tablón junto a las estanterías.'],
[4,'La clase decidió preparar una exposición sobre el agua y su importancia para los seres vivos. Para empezar, los grupos consultaron libros de la biblioteca y anotaron las ideas principales.','Después elaboraron murales con dibujos y explicaciones sobre los ríos, los mares y las reservas de agua dulce. Revisaron la ortografía antes de colocar los trabajos en el pasillo.','Durante la visita de las familias, cada grupo explicó una medida sencilla para reducir el consumo de agua sin dejar de mantener una higiene adecuada.','En el taller escolar, el alumnado diseñó un organizador de cartón para ordenar el material de dibujo. Cada equipo comenzó con un boceto y anotó las dimensiones necesarias.','A continuación, midieron las piezas, trazaron líneas rectas y comprobaron que los compartimentos tenían suficiente espacio. Algunos grupos modificaron el diseño tras las primeras pruebas.','El viernes presentaron sus organizadores, explicaron las dificultades que habían resuelto y valoraron las ideas que podrían aprovechar en futuros proyectos.','Una mañana de otoño, varios vecinos se reunieron para limpiar un pequeño parque cercano al colegio. Llevaron guantes, bolsas y herramientas apropiadas para recoger los residuos.','Los niños participaron acompañados por sus familias. Separaron el papel del plástico y evitaron tocar objetos cortantes o desconocidos. También observaron las plantas que crecían junto al camino.','Al finalizar, comprobaron que el lugar estaba más limpio y acordaron instalar un cartel que recordara a los visitantes la importancia de cuidarlo.','La profesora llevó un mapa de Andalucía para preparar una actividad sobre los paisajes de nuestra comunidad. El alumnado localizó las provincias y buscó ejemplos de montañas, ríos y costas.','Cada grupo eligió un paisaje y redactó una descripción que incluía sus características principales. También preparó un dibujo con una leyenda sencilla para identificar sus elementos.','Finalmente, todos compartieron sus trabajos y descubrieron que distintos paisajes pueden presentar formas de vida y actividades humanas muy variadas.'],
[5,'En el laboratorio escolar, el equipo investigó cómo influía la forma de un objeto en su capacidad para desplazarse por el agua. Primero construyeron varios modelos utilizando materiales ligeros y anotaron las características de cada uno.','Para comparar los resultados, mantuvieron constantes las condiciones de las pruebas. Midieron la distancia recorrida, registraron los datos en una tabla y repitieron los ensayos cuando aparecían diferencias inesperadas.','Al redactar el informe, distinguieron las observaciones de sus interpretaciones. Comprendieron que una conclusión científica debe apoyarse en evidencias y que revisar un experimento ayuda a mejorar su fiabilidad.','El ayuntamiento organizó una actividad para recoger propuestas destinadas a mejorar los espacios públicos del municipio. Varias clases del colegio decidieron participar y analizaron las necesidades de los lugares que utilizaban habitualmente.','Los estudiantes observaron las zonas verdes, la iluminación y los accesos. Después compartieron sus conclusiones, escucharon opiniones distintas y seleccionaron las propuestas que consideraban más realistas y beneficiosas para todos.','Antes de presentar el documento, comprobaron que cada sugerencia estaba explicada con claridad. También incluyeron dibujos, posibles soluciones y argumentos que justificaban la importancia de cuidar los espacios comunes.','La biblioteca incorporó una colección de libros sobre inventos y descubrimientos. Los alumnos eligieron una obra y buscaron información complementaria para conocer mejor el contexto histórico en el que surgió cada invento.','Durante la investigación compararon varias fuentes, anotaron sus referencias y evitaron copiar párrafos completos. En su lugar, redactaron explicaciones propias y aclararon las palabras cuyo significado desconocían.','La exposición final permitió comprender que muchas innovaciones son el resultado de años de esfuerzo, colaboración y mejoras sucesivas. Cada equipo respondió preguntas y reconoció los aspectos que todavía necesitaba investigar.','En una excursión por la costa, la monitora explicó cómo cambian las playas debido al movimiento de las olas y a la acción del viento. El grupo observó diferentes formas del relieve y prestó atención a los materiales transportados.','Los estudiantes anotaron las diferencias entre las zonas arenosas y rocosas. También aprendieron que algunos seres vivos dependen de estos ecosistemas y que determinadas actuaciones humanas pueden alterar su equilibrio.','De vuelta en el colegio, prepararon una guía de buenas prácticas para visitar el litoral. Propusieron respetar los caminos señalizados, recoger los residuos y evitar molestar a los animales.'],
[6,'Durante una investigación sobre la movilidad sostenible, el alumnado analizó distintas formas de desplazarse por su localidad. Comparó los trayectos habituales, el tiempo necesario y las dificultades que podían encontrar personas con diferentes necesidades de accesibilidad.','Los equipos diseñaron una encuesta anónima, organizaron los resultados en tablas y representaron los datos mediante gráficos. Antes de extraer conclusiones, discutieron si la muestra era suficiente y si las preguntas estaban redactadas con claridad.','La propuesta final incluyó medidas para favorecer los recorridos a pie, en bicicleta y en transporte colectivo cuando fueran adecuados. Los estudiantes comprendieron que los datos ayudan a tomar decisiones, pero deben interpretarse con prudencia y tener en cuenta el contexto.','La clase preparó una revista científica en la que cada grupo explicaba un fenómeno natural utilizando un lenguaje comprensible. Para seleccionar la información, consultaron distintas fuentes y comprobaron que los datos coincidían o que las diferencias estaban justificadas.','Los redactores organizaron los artículos en párrafos, incorporaron ejemplos y revisaron el uso de los signos de puntuación. También elaboraron ilustraciones y esquemas que complementaban las explicaciones sin sustituir el contenido principal.','Antes de publicar la revista, intercambiaron los borradores y realizaron sugerencias respetuosas. El proceso les permitió descubrir que escribir exige planificar, revisar y adaptar el texto a las necesidades de quienes lo van a leer.','Un grupo del colegio diseñó un prototipo para aprovechar mejor la luz natural en el aula. Tras observar la posición de las ventanas y la distribución de las mesas, elaboró varios bocetos y eligió una solución que podía construirse con materiales reutilizados.','Los estudiantes evaluaron el prototipo en diferentes momentos del día. Registraron las observaciones, identificaron dificultades y propusieron ajustes para evitar reflejos molestos y mantener una iluminación suficiente en las zonas de trabajo.','Durante la presentación, explicaron las decisiones adoptadas, reconocieron las limitaciones del diseño y defendieron la necesidad de probar las soluciones antes de utilizarlas de forma generalizada.','Al estudiar la historia de su municipio, la clase recopiló fotografías antiguas y testimonios de familiares. La profesora les recordó que los recuerdos personales aportan información valiosa, aunque conviene contrastarlos con documentos y otras fuentes disponibles.','Cada equipo organizó los materiales por temas y fechas, distinguió los hechos de las interpretaciones y pidió permiso antes de incluir imágenes de otras personas. Los textos explicaban cómo habían cambiado algunos edificios y costumbres.','La exposición reunió diferentes perspectivas sobre el pasado y mostró la importancia de conservar la memoria colectiva. Al finalizar, los estudiantes reflexionaron sobre la responsabilidad que supone transmitir información de manera rigurosa y respetuosa.']
];for(let [course,...s] of dict){let row=B.dictations461.find(x=>x[0]===course);for(let i=0;i<s.length;i+=3)row.push(s.slice(i,i+3));}
B.stats49={synonyms:B.synonyms.length,antonyms:B.antonyms.length,nouns:B.nouns.length,sentences:B.sentences.length,wordsets:B.wordsets.length,families:families.length,syllables:B.syllables461.length,spelling:Object.values(B.spelling).reduce((n,x)=>n+x.length,0),dictations:B.dictations461.reduce((n,x)=>n+x.length-1,0)};
})();
