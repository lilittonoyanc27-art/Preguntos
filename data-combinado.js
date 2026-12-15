export const COMBINADO_MODULE = {
  id: 'combinado',
  titleEs: 'El transporte y el aeropuerto',
  titleHy: 'Տրանսպորտը և օդանավակայանը',
  subtitleEs: 'Práctica de conversación y juegos de rol',
  subtitleHy: 'Խոսակցական պարապմունք և դերային խաղեր',
  sections: [
    {
      id: 'cb-practica',
      titleEs: 'Práctica de conversación y juegos de rol (1–10)',
      titleHy: 'Խոսակցական պարապմունք և դերային խաղեր (1–10)',
      type: 'branch-dialogue-list',
      dialogues: [
        {
          num: 1,
          titleEs: '1. Organizamos nuestro viaje',
          titleHy: 'Կազմակերպում ենք մեր ճանապարհորդությունը',
          turns: [
            {
              speaker: 'Profesora',
              es: '¿Adónde te gustaría viajar durante las vacaciones?',
              hy: 'Ո՞ւր կցանկանայիր ճանապարհորդել արձակուրդի ընթացքում։',
              options: [
                { key: 'A', es: 'Me gustaría viajar a España para conocer nuevas ciudades.', hy: 'Կցանկանայի Իսպանիա ճանապարհորդել՝ նոր քաղաքներ ճանաչելու համար։' },
                { key: 'B', es: 'Me gustaría viajar a Italia con mi familia.', hy: 'Կցանկանայի ընտանիքիս հետ Իտալիա ճանապարհորդել։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Qué medio de transporte elegirías para viajar?',
              hy: 'Ի՞նչ տրանսպորտային միջոց կընտրեիր ճանապարհորդելու համար։',
              options: [
                { key: 'A', es: 'Elegiría el avión porque es más rápido.', hy: 'Կընտրեի ինքնաթիռը, որովհետև ավելի արագ է։' },
                { key: 'B', es: 'Elegiría el tren porque me gusta disfrutar del paisaje.', hy: 'Կընտրեի գնացքը, որովհետև սիրում եմ վայելել բնապատկերը։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Con quién prefieres viajar?',
              hy: 'Ո՞ւմ հետ ես նախընտրում ճանապարհորդել։',
              options: [
                { key: 'A', es: 'Prefiero viajar con mis amigos porque es más divertido.', hy: 'Նախընտրում եմ ընկերներիս հետ ճանապարհորդել, որովհետև ավելի զվարճալի է։' },
                { key: 'B', es: 'Prefiero viajar con mi familia porque me siento más seguro/a.', hy: 'Նախընտրում եմ ընտանիքիս հետ ճանապարհորդել, որովհետև ավելի ապահով եմ զգում։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Qué cosas necesitas preparar antes del viaje?',
              hy: 'Ի՞նչ իրեր պետք է պատրաստես ճանապարհորդությունից առաջ։',
              options: [
                { key: 'A', es: 'Necesito preparar mi maleta, mi pasaporte y los billetes.', hy: 'Պետք է պատրաստեմ ճամպրուկս, անձնագիրս և տոմսերը։' },
                { key: 'B', es: 'Necesito preparar mi ropa, mi mochila y todos los documentos.', hy: 'Պետք է պատրաստեմ հագուստս, ուսապարկս և բոլոր փաստաթղթերը։' },
              ],
            },
          ],
        },
        {
          num: 2,
          titleEs: '2. Pedimos un taxi para ir al aeropuerto',
          titleHy: 'Տաքսի ենք պատվիրում օդանավակայան գնալու համար',
          turns: [
            {
              speaker: 'Profesora',
              es: 'Nuestro vuelo sale dentro de tres horas. ¿Cómo vamos a llegar al aeropuerto?',
              hy: 'Մեր չվերթը մեկնում է երեք ժամից։ Ինչպե՞ս ենք հասնելու օդանավակայան։',
              options: [
                { key: 'A', es: 'Podemos pedir un taxi porque llevamos muchas maletas.', hy: 'Կարող ենք տաքսի պատվիրել, որովհետև շատ ճամպրուկներ ենք տանում։' },
                { key: 'B', es: 'Podemos ir en autobús porque todavía tenemos tiempo.', hy: 'Կարող ենք ավտոբուսով գնալ, որովհետև դեռ ժամանակ ունենք։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Cuánto cuesta el taxi hasta el aeropuerto?',
              hy: 'Որքա՞ն արժե տաքսին մինչև օդանավակայան։',
              options: [
                { key: 'A', es: 'Cuesta aproximadamente veinte euros.', hy: 'Մոտավորապես քսան եվրո արժե։' },
                { key: 'B', es: 'Voy a comprobar el precio en la aplicación.', hy: 'Հավելվածում կստուգեմ գինը։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Cuánto tiempo tenemos que esperar al conductor?',
              hy: 'Որքա՞ն ժամանակ պետք է սպասենք վարորդին։',
              options: [
                { key: 'A', es: 'El conductor llegará dentro de cinco minutos.', hy: 'Վարորդը կժամանի հինգ րոպեից։' },
                { key: 'B', es: 'Tenemos que esperar unos diez minutos.', hy: 'Պետք է մոտ տասը րոպե սպասենք։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Dónde nos recogerá el taxi?',
              hy: 'Որտեղի՞ց տաքսին մեզ կվերցնի։',
              options: [
                { key: 'A', es: 'Nos recogerá delante de nuestra casa.', hy: 'Մեզ կվերցնի մեր տան դիմացից։' },
                { key: 'B', es: 'Nos recogerá en la esquina de la calle.', hy: 'Մեզ կվերցնի փողոցի անկյունից։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Tenemos espacio suficiente para todas las maletas?',
              hy: 'Բավականաչափ տեղ ունե՞նք բոլոր ճամպրուկների համար։',
              options: [
                { key: 'A', es: 'Sí, he pedido un coche grande.', hy: 'Այո, մեծ մեքենա եմ պատվիրել։' },
                { key: 'B', es: 'No estoy seguro/a. Tenemos que preguntarle al conductor.', hy: 'Վստահ չեմ։ Պետք է վարորդին հարցնենք։' },
              ],
            },
          ],
        },
        {
          num: 3,
          titleEs: '3. Hablamos con el taxista',
          titleHy: 'Խոսում ենք տաքսու վարորդի հետ',
          turns: [
            {
              speaker: 'Profesora (taxista)',
              es: 'Buenos días. ¿A qué terminal del aeropuerto van?',
              hy: 'Բարի լույս։ Օդանավակայանի ո՞ր տերմինալ եք գնում։',
              options: [
                { key: 'A', es: 'Vamos a la terminal de salidas internacionales.', hy: 'Գնում ենք միջազգային մեկնումների տերմինալ։' },
                { key: 'B', es: 'Vamos a la terminal número dos.', hy: 'Գնում ենք երկրորդ տերմինալ։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿A qué hora sale su avión?',
              hy: 'Ժամը քանի՞սին է մեկնում ձեր ինքնաթիռը։',
              options: [
                { key: 'A', es: 'Nuestro avión sale a las doce del mediodía.', hy: 'Մեր ինքնաթիռը մեկնում է կեսօրին՝ ժամը տասներկուսին։' },
                { key: 'B', es: 'Sale dentro de dos horas. Tenemos un poco de prisa.', hy: 'Մեկնում է երկու ժամից։ Մի փոքր շտապում ենք։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿Hay mucho tráfico en la carretera?',
              hy: 'Ճանապարհին շա՞տ խցանումներ կան։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Sí, pero podemos ir por otra carretera.', hy: 'Այո, բայց կարող ենք մեկ այլ ճանապարհով գնալ։' },
                { key: 'B', speaker: 'Profesora', es: 'No, llegaremos al aeropuerto sin problemas.', hy: 'Ոչ, առանց խնդիրների կհասնենք օդանավակայան։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿Puede ayudarnos con las maletas?',
              hy: 'Կարո՞ղ եք օգնել մեզ ճամպրուկների հարցում։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Claro, voy a colocarlas en el maletero.', hy: 'Իհարկե, դրանք կտեղավորեմ բեռնախցիկում։' },
                { key: 'B', speaker: 'Profesora', es: 'Por supuesto. Abra el maletero, por favor.', hy: 'Իհարկե։ Բացեք բեռնախցիկը, խնդրում եմ։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Cómo quiere pagar el viaje?',
              hy: 'Ինչպե՞ս եք ցանկանում վճարել ուղևորության համար։',
              options: [
                { key: 'A', es: 'Quiero pagar con tarjeta.', hy: 'Ուզում եմ քարտով վճարել։' },
                { key: 'B', es: 'Voy a pagar en efectivo.', hy: 'Կանխիկ կվճարեմ։' },
              ],
            },
          ],
        },
        {
          num: 4,
          titleEs: '4. Vamos al aeropuerto en autobús',
          titleHy: 'Ավտոբուսով գնում ենք օդանավակայան',
          turns: [
            {
              speaker: 'Profesora',
              es: '¿Sabes qué autobús tenemos que coger?',
              hy: 'Գիտե՞ս, թե որ ավտոբուսը պետք է նստենք։',
              options: [
                { key: 'A', es: 'Tenemos que coger el autobús número veinte.', hy: 'Պետք է նստենք քսան համարի ավտոբուսը։' },
                { key: 'B', es: 'No lo sé, voy a mirar el mapa.', hy: 'Չգիտեմ, հիմա կնայեմ քարտեզը։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Dónde está la parada más cercana?',
              hy: 'Որտե՞ղ է ամենամոտ կանգառը։',
              options: [
                { key: 'A', es: 'Está enfrente del supermercado.', hy: 'Սուպերմարկետի դիմաց է։' },
                { key: 'B', es: 'Está detrás de la estación de tren.', hy: 'Երկաթուղային կայարանի հետևում է։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Cada cuánto tiempo pasa el autobús?',
              hy: 'Որքա՞ն ժամանակը մեկ է գալիս ավտոբուսը։',
              options: [
                { key: 'A', es: 'Pasa cada quince minutos.', hy: 'Տասնհինգ րոպեն մեկ է գալիս։' },
                { key: 'B', es: 'Pasa cada media hora.', hy: 'Կես ժամը մեկ է գալիս։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿Podemos llevar nuestras maletas dentro del autobús?',
              hy: 'Կարո՞ղ ենք մեր ճամպրուկները տանել ավտոբուսի մեջ։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Sí, hay un espacio especial para el equipaje.', hy: 'Այո, ուղեբեռի համար հատուկ տեղ կա։' },
                { key: 'B', speaker: 'Profesora', es: 'Tenemos que preguntar al conductor.', hy: 'Պետք է վարորդին հարցնենք։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿En qué parada tenemos que bajarnos?',
              hy: 'Ո՞ր կանգառում պետք է իջնենք։',
              options: [
                { key: 'A', es: 'Tenemos que bajarnos en la última parada.', hy: 'Պետք է իջնենք վերջին կանգառում։' },
                { key: 'B', es: 'Tenemos que bajarnos delante de la terminal de salidas.', hy: 'Պետք է իջնենք մեկնման տերմինալի դիմաց։' },
              ],
            },
          ],
        },
        {
          num: 5,
          titleEs: '5. Llegamos al aeropuerto en metro',
          titleHy: 'Մետրոյով հասնում ենք օդանավակայան',
          turns: [
            {
              speaker: 'Profesora',
              es: '¿Por qué prefieres ir en metro?',
              hy: 'Ինչո՞ւ ես նախընտրում մետրոյով գնալ։',
              options: [
                { key: 'A', es: 'Porque no hay atascos y es más rápido.', hy: 'Որովհետև խցանումներ չկան, և ավելի արագ է։' },
                { key: 'B', es: 'Porque el billete es más económico que un taxi.', hy: 'Որովհետև տոմսն ավելի մատչելի է, քան տաքսին։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Tenemos que hacer algún transbordo?',
              hy: 'Պե՞տք է որևէ գիծ փոխենք։',
              options: [
                { key: 'A', es: 'Sí, tenemos que cambiar de línea en la próxima estación.', hy: 'Այո, հաջորդ կայարանում պետք է փոխենք գիծը։' },
                { key: 'B', es: 'No, esta línea va directamente al aeropuerto.', hy: 'Ոչ, այս գիծն անմիջապես օդանավակայան է գնում։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Cuántas estaciones nos quedan?',
              hy: 'Քանի՞ կայարան է մեզ մնացել։',
              options: [
                { key: 'A', es: 'Nos quedan cuatro estaciones.', hy: 'Չորս կայարան է մնացել։' },
                { key: 'B', es: 'La próxima estación es la nuestra.', hy: 'Հաջորդը մեր կայարանն է։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Cómo vamos a subir las maletas?',
              hy: 'Ինչպե՞ս ենք ճամպրուկները բարձրացնելու։',
              options: [
                { key: 'A', es: 'Podemos utilizar el ascensor.', hy: 'Կարող ենք օգտվել վերելակից։' },
                { key: 'B', es: 'Podemos buscar una salida con acceso sin escaleras.', hy: 'Կարող ենք առանց աստիճանների ելք փնտրել։' },
              ],
            },
          ],
        },
        {
          num: 6,
          titleEs: '6. En el aeropuerto: las maletas y las mochilas',
          titleHy: 'Օդանավակայանում․ ճամպրուկներ և ուսապարկեր',
          turns: [
            {
              speaker: 'Profesora',
              es: '¿Cuánto pesa tu equipaje?',
              hy: 'Որքա՞ն է կշռում ուղեբեռդ։',
              options: [
                { key: 'A', es: 'Mi maleta pesa dieciocho kilos.', hy: 'Ճամպրուկս տասնութ կիլոգրամ է կշռում։' },
                { key: 'B', es: 'Mi mochila pesa solamente cinco kilos.', hy: 'Ուսապարկս ընդամենը հինգ կիլոգրամ է կշռում։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿Cuántos kilos puedo llevar en el avión?',
              hy: 'Քանի՞ կիլոգրամ կարող եմ տանել ինքնաթիռով։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Según tu billete, puedes facturar una maleta de veinte kilos.', hy: 'Ըստ քո տոմսի՝ կարող ես քսան կիլոգրամանոց ճամպրուկ հանձնել։' },
                { key: 'B', speaker: 'Profesora', es: 'Tenemos que consultar las condiciones de tu billete.', hy: 'Պետք է ստուգենք քո տոմսի պայմանները։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿Está incluida la mochila en el precio del billete?',
              hy: 'Ուսապարկը ներառվա՞ծ է տոմսի գնի մեջ։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Sí, puedes llevar una mochila pequeña.', hy: 'Այո, կարող ես փոքրիկ ուսապարկ վերցնել։' },
                { key: 'B', speaker: 'Profesora', es: 'Depende de sus dimensiones y de la tarifa.', hy: 'Կախված է դրա չափերից և տոմսի սակագնից։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Qué harías si tu maleta pesara demasiado?',
              hy: 'Ի՞նչ կանեիր, եթե ճամպրուկդ չափազանց ծանր լիներ։',
              options: [
                { key: 'A', es: 'Sacaría algunas cosas de la maleta.', hy: 'Մի քանի իր կհանեի ճամպրուկից։' },
                { key: 'B', es: 'Preguntaría cuánto cuesta el exceso de equipaje.', hy: 'Կհարցնեի, թե որքան արժե ավելորդ քաշով ուղեբեռը։' },
              ],
            },
          ],
        },
        {
          num: 7,
          titleEs: '7. El avión tiene retraso y perdemos el tren',
          titleHy: 'Ինքնաթիռն ուշանում է, և մենք գնացքից ուշանում ենք',
          turns: [
            {
              speaker: 'Profesora',
              es: 'Nuestro vuelo tiene dos horas de retraso. ¿Qué problema tenemos?',
              hy: 'Մեր չվերթը երկու ժամ ուշանում է։ Ի՞նչ խնդիր ունենք։',
              options: [
                { key: 'A', es: 'Vamos a perder el tren que hemos reservado.', hy: 'Կուշանանք մեր ամրագրած գնացքից։' },
                { key: 'B', es: 'Vamos a llegar demasiado tarde al hotel.', hy: 'Չափազանց ուշ կհասնենք հյուրանոց։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Podemos cambiar los billetes de tren?',
              hy: 'Կարո՞ղ ենք փոխել գնացքի տոմսերը։',
              options: [
                { key: 'A', es: 'Sí, podemos intentar cambiarlos por Internet.', hy: 'Այո, կարող ենք փորձել դրանք առցանց փոխել։' },
                { key: 'B', es: 'No lo sé, tenemos que llamar a la compañía ferroviaria.', hy: 'Չգիտեմ, պետք է զանգահարենք երկաթուղային ընկերություն։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Qué otro medio de transporte podemos utilizar?',
              hy: 'Ի՞նչ այլ տրանսպորտային միջոցից կարող ենք օգտվել։',
              options: [
                { key: 'A', es: 'Podemos viajar en autobús hasta nuestro destino.', hy: 'Կարող ենք ավտոբուսով հասնել մեր նպատակակետին։' },
                { key: 'B', es: 'Podemos alquilar un coche en el aeropuerto.', hy: 'Կարող ենք օդանավակայանում մեքենա վարձակալել։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Qué hacemos si llegamos por la noche?',
              hy: 'Ի՞նչ անենք, եթե գիշերը հասնենք։',
              options: [
                { key: 'A', es: 'Buscamos un taxi para llegar al hotel.', hy: 'Տաքսի ենք փնտրում հյուրանոց հասնելու համար։' },
                { key: 'B', es: 'Buscamos un hotel cerca del aeropuerto.', hy: 'Օդանավակայանի մոտ հյուրանոց ենք փնտրում։' },
              ],
            },
          ],
        },
        {
          num: 8,
          titleEs: '8. Dentro del avión: hablamos con la tripulación',
          titleHy: 'Ինքնաթիռում․ խոսում ենք անձնակազմի հետ',
          turns: [
            {
              speaker: 'Alumno',
              es: '¿Cuántas personas forman parte de la tripulación?',
              hy: 'Քանի՞ հոգուց է բաղկացած անձնակազմը։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Tenemos dos pilotos y seis auxiliares de vuelo.', hy: 'Ունենք երկու օդաչու և վեց բորտուղեկցորդ։' },
                { key: 'B', speaker: 'Profesora', es: 'Nuestra tripulación está formada por diez personas.', hy: 'Մեր անձնակազմը բաղկացած է տասը հոգուց։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿A qué velocidad vuela el avión?',
              hy: 'Ի՞նչ արագությամբ է թռչում ինքնաթիռը։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Volamos a unos ochocientos kilómetros por hora.', hy: 'Թռչում ենք մոտավորապես ժամում ութ հարյուր կիլոմետր արագությամբ։' },
                { key: 'B', speaker: 'Profesora', es: 'La velocidad depende de las condiciones del vuelo.', hy: 'Արագությունը կախված է թռիչքի պայմաններից։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿Cuánto falta para aterrizar?',
              hy: 'Որքա՞ն ժամանակ է մնացել մինչև վայրէջքը։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Faltan aproximadamente treinta minutos.', hy: 'Մոտավորապես երեսուն րոպե է մնացել։' },
                { key: 'B', speaker: 'Profesora', es: 'Todavía quedan dos horas de vuelo.', hy: 'Դեռ երկու ժամ թռիչք է մնացել։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿Hay algún transporte desde el aeropuerto hasta el centro?',
              hy: 'Օդանավակայանից մինչև քաղաքի կենտրոն որևէ տրանսպորտ կա՞։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Sí, hay autobuses y taxis.', hy: 'Այո, ավտոբուսներ և տաքսիներ կան։' },
                { key: 'B', speaker: 'Profesora', es: 'También puede consultar las conexiones de metro al llegar.', hy: 'Ժամանելիս կարող եք նաև ստուգել մետրոյի երթուղիները։' },
              ],
            },
          ],
        },
        {
          num: 9,
          titleEs: '9. Alquilamos un coche en el aeropuerto',
          titleHy: 'Օդանավակայանում մեքենա ենք վարձակալում',
          turns: [
            {
              speaker: 'Profesora (empleada)',
              es: '¿Durante cuántos días quiere alquilar un coche?',
              hy: 'Քանի՞ օրով եք ցանկանում մեքենա վարձակալել։',
              options: [
                { key: 'A', es: 'Quiero alquilarlo durante una semana.', hy: 'Ցանկանում եմ այն մեկ շաբաթով վարձակալել։' },
                { key: 'B', es: 'Solamente necesito el coche durante tres días.', hy: 'Մեքենան ինձ անհրաժեշտ է ընդամենը երեք օրով։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Qué tipo de coche prefiere?',
              hy: 'Ի՞նչ տեսակի մեքենա եք նախընտրում։',
              options: [
                { key: 'A', es: 'Prefiero un coche grande para toda la familia.', hy: 'Նախընտրում եմ մեծ մեքենա՝ ամբողջ ընտանիքի համար։' },
                { key: 'B', es: 'Prefiero un coche pequeño y económico.', hy: 'Նախընտրում եմ փոքր և տնտեսող մեքենա։' },
              ],
            },
            {
              speaker: 'Alumno (cliente adulto)',
              es: '¿Cuánto cuesta el alquiler por día?',
              hy: 'Որքա՞ն արժե մեկ օրվա վարձակալությունը։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Cuesta cuarenta euros al día.', hy: 'Օրական քառասուն եվրո արժե։' },
                { key: 'B', speaker: 'Profesora', es: 'Tenemos diferentes precios según el modelo.', hy: 'Տարբեր գներ ունենք՝ կախված մեքենայի մոդելից։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿Está incluido el seguro?',
              hy: 'Ապահովագրությունը ներառվա՞ծ է։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Sí, el seguro básico está incluido.', hy: 'Այո, հիմնական ապահովագրությունը ներառված է։' },
                { key: 'B', speaker: 'Profesora', es: 'Puede contratar un seguro adicional.', hy: 'Կարող եք լրացուցիչ ապահովագրություն ձևակերպել։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿Dónde tenemos que devolver el coche?',
              hy: 'Որտե՞ղ պետք է վերադարձնենք մեքենան։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'En el mismo aeropuerto.', hy: 'Նույն օդանավակայանում։' },
                { key: 'B', speaker: 'Profesora', es: 'Puede devolverlo en nuestra oficina del centro.', hy: 'Կարող եք այն վերադարձնել քաղաքի կենտրոնում գտնվող մեր գրասենյակում։' },
              ],
            },
          ],
        },
        {
          num: 10,
          titleEs: '10. Compramos un billete de tren después del vuelo',
          titleHy: 'Թռիչքից հետո գնացքի տոմս ենք գնում',
          turns: [
            {
              speaker: 'Profesora (empleada)',
              es: '¿Adónde quiere viajar?',
              hy: 'Ո՞ւր եք ցանկանում ճանապարհորդել։',
              options: [
                { key: 'A', es: 'Quiero viajar a Valencia.', hy: 'Ցանկանում եմ Վալենսիա ճանապարհորդել։' },
                { key: 'B', es: 'Quiero ir al centro de la ciudad.', hy: 'Ուզում եմ քաղաքի կենտրոն գնալ։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Quiere un billete de ida o de ida y vuelta?',
              hy: 'Ցանկանո՞ւմ եք միակողմանի, թե՞ գնալու և վերադառնալու տոմս։',
              options: [
                { key: 'A', es: 'Un billete de ida, por favor.', hy: 'Միակողմանի տոմս, խնդրում եմ։' },
                { key: 'B', es: 'Un billete de ida y vuelta.', hy: 'Գնալու և վերադառնալու տոմս։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿A qué hora sale el próximo tren?',
              hy: 'Ժամը քանի՞սին է մեկնում հաջորդ գնացքը։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Sale dentro de veinte minutos.', hy: 'Մեկնում է քսան րոպեից։' },
                { key: 'B', speaker: 'Profesora', es: 'El próximo tren sale a las cinco y media.', hy: 'Հաջորդ գնացքը մեկնում է ժամը հինգ անց կեսին։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿Dónde puedo colocar mi maleta?',
              hy: 'Որտե՞ղ կարող եմ տեղավորել ճամպրուկս։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'En el espacio reservado para el equipaje.', hy: 'Ուղեբեռի համար նախատեսված տարածքում։' },
                { key: 'B', speaker: 'Profesora', es: 'Si es pequeña, puede colocarla en el portaequipajes superior.', hy: 'Եթե փոքր է, կարող եք այն դնել վերևի ուղեբեռի դարակում։' },
              ],
            },
            {
              speaker: 'Alumno',
              es: '¿Desde qué andén sale el tren?',
              hy: 'Ո՞ր կառամատույցից է մեկնում գնացքը։',
              options: [
                { key: 'A', speaker: 'Profesora', es: 'Desde el andén número tres.', hy: 'Երրորդ կառամատույցից։' },
                { key: 'B', speaker: 'Profesora', es: 'El número del andén aparecerá en la pantalla.', hy: 'Կառամատույցի համարը կհայտնվի էկրանին։' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'cb-inesperadas',
      titleEs: 'Situaciones inesperadas (11–13)',
      titleHy: 'Անսպասելի իրավիճակներ (11–13)',
      type: 'branch-dialogue-list',
      dialogues: [
        {
          num: 11,
          titleEs: '11. El taxista no nos encuentra',
          titleHy: 'Տաքսու վարորդը մեզ չի գտնում',
          turns: [
            {
              speaker: 'Profesora',
              es: 'El conductor no encuentra nuestra ubicación. ¿Qué hacemos?',
              hy: 'Վարորդը չի գտնում մեր գտնվելու վայրը։ Ի՞նչ անենք։',
              options: [
                { key: 'A', es: 'Le enviamos nuestra ubicación por teléfono.', hy: 'Հեռախոսով նրան ուղարկում ենք մեր գտնվելու վայրը։' },
                { key: 'B', es: 'Lo llamamos y le explicamos dónde estamos.', hy: 'Զանգահարում ենք նրան և բացատրում, թե որտեղ ենք։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Cómo le explicarías dónde estamos?',
              hy: 'Ինչպե՞ս նրան կբացատրեիր, թե որտեղ ենք։',
              options: [
                { key: 'A', es: 'Estamos delante de la salida principal del aeropuerto.', hy: 'Օդանավակայանի գլխավոր ելքի դիմաց ենք։' },
                { key: 'B', es: 'Estamos al lado de la parada de autobuses, cerca de la terminal dos.', hy: 'Ավտոբուսների կանգառի կողքին ենք՝ երկրորդ տերմինալի մոտ։' },
              ],
            },
          ],
        },
        {
          num: 12,
          titleEs: '12. Hemos perdido la mochila durante el viaje',
          titleHy: 'Ճանապարհորդության ընթացքում կորցրել ենք ուսապարկը',
          turns: [
            {
              speaker: 'Profesora',
              es: '¿Dónde crees que has perdido tu mochila?',
              hy: 'Ի՞նչ ես կարծում՝ որտեղ ես կորցրել ուսապարկդ։',
              options: [
                { key: 'A', es: 'Creo que la he dejado en el taxi.', hy: 'Կարծում եմ՝ այն թողել եմ տաքսու մեջ։' },
                { key: 'B', es: 'Quizás la he olvidado en la sala de espera del aeropuerto.', hy: 'Հնարավոր է՝ մոռացել եմ օդանավակայանի սպասասրահում։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Qué objetos importantes había dentro?',
              hy: 'Ի՞նչ կարևոր իրեր կային ներսում։',
              options: [
                { key: 'A', es: 'Mi teléfono, mi cartera y mis documentos.', hy: 'Հեռախոսս, դրամապանակս և փաստաթղթերս։' },
                { key: 'B', es: 'Mis auriculares, un cargador y algunas cosas personales.', hy: 'Ականջակալներս, լիցքավորիչ և մի քանի անձնական իր։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Qué vas a hacer para recuperarla?',
              hy: 'Ի՞նչ ես անելու այն վերադարձնելու համար։',
              options: [
                { key: 'A', es: 'Voy a llamar a la compañía de taxis.', hy: 'Զանգահարելու եմ տաքսու ընկերություն։' },
                { key: 'B', es: 'Voy a preguntar en la oficina de objetos perdidos.', hy: 'Հարցնելու եմ կորած իրերի գրասենյակում։' },
              ],
            },
          ],
        },
        {
          num: 13,
          titleEs: '13. Una confusión con el destino',
          titleHy: 'Շփոթմունք նպատակակետի հետ',
          turns: [
            {
              speaker: 'Profesora',
              es: '¡Nos hemos equivocado de aeropuerto! ¿Qué vamos a hacer?',
              hy: 'Սխալ օդանավակայան ենք եկել։ Ի՞նչ ենք անելու։',
              options: [
                { key: 'A', es: 'Vamos a pedir un taxi para llegar al aeropuerto correcto.', hy: 'Տաքսի ենք պատվիրելու ճիշտ օդանավակայան հասնելու համար։' },
                { key: 'B', es: 'Vamos a comprobar si hay algún autobús entre los dos aeropuertos.', hy: 'Ստուգելու ենք, թե արդյոք երկու օդանավակայանների միջև ավտոբուս կա։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Cuánto tiempo nos queda antes del vuelo?',
              hy: 'Որքա՞ն ժամանակ է մնացել մինչև թռիչքը։',
              options: [
                { key: 'A', es: 'Todavía nos quedan dos horas.', hy: 'Դեռ երկու ժամ ունենք։' },
                { key: 'B', es: 'Solo nos quedan cuarenta minutos.', hy: 'Ընդամենը քառասուն րոպե է մնացել։' },
              ],
            },
            {
              speaker: 'Profesora',
              es: '¿Cómo podemos evitar este problema la próxima vez?',
              hy: 'Ինչպե՞ս կարող ենք հաջորդ անգամ խուսափել այս խնդրից։',
              options: [
                { key: 'A', es: 'Tenemos que comprobar el nombre del aeropuerto antes de salir.', hy: 'Տնից դուրս գալուց առաջ պետք է ստուգենք օդանավակայանի անունը։' },
                { key: 'B', es: 'Tenemos que enseñar al taxista nuestra reserva.', hy: 'Պետք է տաքսու վարորդին ցույց տանք մեր ամրագրման տվյալները։' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'cb-lee-responde',
      titleEs: 'Lee y responde (1–12)',
      titleHy: 'Կարդա և պատասխանիր (1–12)',
      type: 'situation-qa',
      items: [
        {
          num: 1,
          situation: { es: 'Pablo ha cogido un taxi a las seis para llegar al aeropuerto a las siete.', hy: 'Պաբլոն ժամը վեցին տաքսի է նստել՝ ժամը յոթին օդանավակայան հասնելու համար։' },
          question: { es: '¿A qué hora ha cogido el taxi?', hy: 'Ժամը քանի՞սին է տաքսի նստել։' },
          answer: { es: 'A las seis.', hy: 'Ժամը վեցին։' },
        },
        {
          num: 2,
          situation: { es: 'Laura tiene una maleta de veinte kilos y una mochila de cinco kilos.', hy: 'Լաուրան քսան կիլոգրամանոց ճամպրուկ և հինգ կիլոգրամանոց ուսապարկ ունի։' },
          question: { es: '¿Cuánto pesa todo su equipaje?', hy: 'Որքա՞ն է կշռում նրա ամբողջ ուղեբեռը։' },
          answer: { es: 'Veinticinco kilos.', hy: 'Քսանհինգ կիլոգրամ։' },
        },
        {
          num: 3,
          situation: { es: 'Carlos ha pagado treinta euros por el taxi y diez euros por el autobús.', hy: 'Կառլոսը տաքսու համար երեսուն եվրո է վճարել, իսկ ավտոբուսի համար՝ տասը եվրո։' },
          question: { es: '¿Cuánto ha pagado en total?', hy: 'Ընդհանուր որքա՞ն է վճարել։' },
          answer: { es: 'Cuarenta euros.', hy: 'Քառասուն եվրո։' },
        },
        {
          num: 4,
          situation: { es: 'El avión transporta a ciento cincuenta pasajeros y tiene ocho miembros de la tripulación.', hy: 'Ինքնաթիռը տեղափոխում է հարյուր հիսուն ուղևոր և ունի անձնակազմի ութ անդամ։' },
          question: { es: '¿Cuántas personas forman parte de la tripulación?', hy: 'Քանի՞ հոգի է անձնակազմի անդամ։' },
          answer: { es: 'Ocho personas.', hy: 'Ութ հոգի։' },
        },
        {
          num: 5,
          situation: { es: 'Marta va al aeropuerto en metro porque hay mucho tráfico en la ciudad.', hy: 'Մարտան մետրոյով է գնում օդանավակայան, որովհետև քաղաքում շատ խցանումներ կան։' },
          question: { es: '¿Por qué va en metro?', hy: 'Ինչո՞ւ է մետրոյով գնում։' },
          answer: { es: 'Porque hay mucho tráfico.', hy: 'Որովհետև շատ խցանումներ կան։' },
        },
        {
          num: 6,
          situation: { es: 'Daniel tiene una escala de tres horas antes de coger el próximo avión.', hy: 'Դանիելը երեքժամյա միջանկյալ կանգառ ունի՝ հաջորդ ինքնաթիռը նստելուց առաջ։' },
          question: { es: '¿Cuánto dura su escala?', hy: 'Որքա՞ն է տևում նրա միջանկյալ կանգառը։' },
          answer: { es: 'Tres horas.', hy: 'Երեք ժամ։' },
        },
        {
          num: 7,
          situation: { es: 'Julia ha olvidado su pasaporte en el asiento trasero del taxi.', hy: 'Խուլիան մոռացել է անձնագիրը տաքսու հետևի նստատեղին։' },
          question: { es: '¿Dónde ha olvidado su pasaporte?', hy: 'Որտե՞ղ է մոռացել անձնագիրը։' },
          answer: { es: 'En el asiento trasero del taxi.', hy: 'Տաքսու հետևի նստատեղին։' },
        },
        {
          num: 8,
          situation: { es: 'El autobús del aeropuerto pasa cada veinte minutos y cuesta cinco euros.', hy: 'Օդանավակայանի ավտոբուսը գալիս է քսան րոպեն մեկ և արժե հինգ եվրո։' },
          question: { es: '¿Cada cuánto tiempo pasa el autobús?', hy: 'Որքա՞ն ժամանակը մեկ է գալիս ավտոբուսը։' },
          answer: { es: 'Cada veinte minutos.', hy: 'Քսան րոպեն մեկ։' },
        },
        {
          num: 9,
          situation: { es: 'Fernando ha perdido el avión porque el taxi ha llegado cuarenta minutos tarde.', hy: 'Ֆերնանդոն ուշացել է ինքնաթիռից, որովհետև տաքսին քառասուն րոպե ուշ է ժամանել։' },
          question: { es: '¿Por qué ha perdido el avión?', hy: 'Ինչո՞ւ է ուշացել ինքնաթիռից։' },
          answer: { es: 'Porque el taxi ha llegado tarde.', hy: 'Որովհետև տաքսին ուշ է ժամանել։' },
        },
        {
          num: 10,
          situation: { es: 'Sofía viajará a Madrid en avión y después irá a Valencia en tren.', hy: 'Սոֆիան ինքնաթիռով կմեկնի Մադրիդ, իսկ հետո գնացքով կգնա Վալենսիա։' },
          question: { es: '¿Cómo irá a Valencia?', hy: 'Ինչպե՞ս կգնա Վալենսիա։' },
          answer: { es: 'En tren.', hy: 'Գնացքով։' },
        },
        {
          num: 11,
          situation: { es: 'El vuelo dura cuatro horas y el viaje en autobús hasta el hotel dura una hora.', hy: 'Թռիչքը տևում է չորս ժամ, իսկ ավտոբուսով մինչև հյուրանոց ճանապարհը՝ մեկ ժամ։' },
          question: { es: '¿Cuánto duran los dos viajes en total?', hy: 'Ընդհանուր որքա՞ն են տևում երկու ճանապարհորդությունները։' },
          answer: { es: 'Cinco horas.', hy: 'Հինգ ժամ։' },
        },
        {
          num: 12,
          situation: { es: 'Andrés tiene que coger el autobús número treinta desde la terminal dos.', hy: 'Անդրեսը պետք է երկրորդ տերմինալից նստի երեսուն համարի ավտոբուսը։' },
          question: { es: '¿Qué número de autobús tiene que coger?', hy: 'Ո՞ր համարի ավտոբուսը պետք է նստի։' },
          answer: { es: 'El número treinta.', hy: 'Երեսուն համարի։' },
        },
      ],
    },
    {
      id: 'cb-vocabulario',
      titleEs: 'Vocabulario combinado',
      titleHy: 'Միավորված բառապաշար',
      type: 'vocab',
      note: {
        es: 'Los precios, horarios y límites de equipaje en los diálogos son ejemplos educativos.',
        hy: 'Երկխոսություններում նշված գները, ժամերը և ուղեբեռի սահմանաչափերը ուսումնական օրինակներ են։',
      },
      items: [
        { es: 'El medio de transporte', hy: 'Տրանսպորտային միջոց' },
        { es: 'El destino', hy: 'Նպատակակետ' },
        { es: 'La ruta', hy: 'Երթուղի' },
        { es: 'El trayecto', hy: 'Անցնելիք ճանապարհ' },
        { es: 'La carretera', hy: 'Ավտոճանապարհ' },
        { es: 'El atasco', hy: 'Խցանում' },
        { es: 'La parada', hy: 'Կանգառ' },
        { es: 'El conductor', hy: 'Վարորդ' },
        { es: 'El pasajero', hy: 'Ուղևոր' },
        { es: 'El maletero', hy: 'Բեռնախցիկ' },
        { es: 'El aeropuerto', hy: 'Օդանավակայան' },
        { es: 'La compañía aérea', hy: 'Ավիաընկերություն' },
        { es: 'La tripulación', hy: 'Անձնակազմ' },
        { es: 'El comandante', hy: 'Ինքնաթիռի հրամանատար' },
        { es: 'El copiloto', hy: 'Երկրորդ օդաչու' },
        { es: 'El auxiliar de vuelo', hy: 'Բորտուղեկցորդ' },
        { es: 'El equipaje', hy: 'Ուղեբեռ' },
        { es: 'La mochila', hy: 'Ուսապարկ' },
        { es: 'La maleta', hy: 'Ճամպրուկ' },
        { es: 'El peso', hy: 'Քաշ' },
        { es: 'Las dimensiones', hy: 'Չափեր' },
        { es: 'El suplemento', hy: 'Հավելավճար' },
        { es: 'El billete de ida y vuelta', hy: 'Գնալու և վերադառնալու տոմս' },
        { es: 'El vuelo de conexión', hy: 'Շարունակվող չվերթ' },
        { es: 'La escala', hy: 'Միջանկյալ կանգառ' },
        { es: 'El retraso', hy: 'Ուշացում' },
        { es: 'La velocidad', hy: 'Արագություն' },
        { es: 'El despegue', hy: 'Օդ բարձրանալը' },
        { es: 'El aterrizaje', hy: 'Վայրէջք' },
        { es: 'Reservar un taxi', hy: 'Տաքսի պատվիրել' },
        { es: 'Alquilar un coche', hy: 'Մեքենա վարձակալել' },
        { es: 'Hacer transbordo', hy: 'Տրանսպորտ փոխել' },
        { es: 'Perder el vuelo', hy: 'Ուշանալ չվերթից' },
        { es: 'Recoger a un pasajero', hy: 'Վերցնել ուղևորին' },
        { es: 'Llegar a tiempo', hy: 'Ժամանակին հասնել' },
        { es: 'Darse prisa', hy: 'Շտապել' },
      ],
    },
  ],
};
