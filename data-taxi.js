export const TAXI_MODULE = {
  id: 'taxi',
  titleEs: 'Cómo pedir un taxi',
  titleHy: 'Ինչպես տաքսի պատվիրել',
  sections: [
    {
      id: 'tx-juegos-rol',
      titleEs: 'Juegos de rol: profesora y alumno',
      titleHy: 'Դերային խաղեր՝ ուսուցչուհի և աշակերտ',
      type: 'dialogue-list',
      dialogues: [
        {
          num: 1,
          titleEs: '1. Pedimos un taxi por teléfono',
          titleHy: 'Հեռախոսով տաքսի ենք պատվիրում',
          lines: [
            {
              speaker: 'Profesora (operadora)',
              es: 'Buenos días. ¿En qué puedo ayudarle?',
              hy: 'Բարի լույս։ Ինչո՞վ կարող եմ օգնել ձեզ։',
            },
            {
              speaker: 'Alumno',
              es: 'Buenos días. Quiero pedir un taxi.',
              hy: 'Բարի լույս։ Ուզում եմ տաքսի պատվիրել։',
            },
            {
              speaker: 'Profesora',
              es: '¿Dónde está?',
              hy: 'Որտե՞ղ եք գտնվում։',
            },
            {
              speaker: 'Alumno',
              es: 'Estoy delante del hotel.',
              hy: 'Հյուրանոցի դիմաց եմ։',
            },
            {
              speaker: 'Profesora',
              es: '¿Adónde quiere ir?',
              hy: 'Ո՞ւր եք ուզում գնալ։',
            },
            {
              speaker: 'Alumno',
              es: 'Al centro de la ciudad.',
              hy: 'Քաղաքի կենտրոն։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cuántas personas son?',
              hy: 'Քանի՞ հոգի եք։',
            },
            {
              speaker: 'Alumno',
              es: 'Somos tres personas.',
              hy: 'Երեք հոգի ենք։',
            },
            {
              speaker: 'Profesora',
              es: '¿Llevan equipaje?',
              hy: 'Ուղեբեռ ունե՞ք։',
            },
            {
              speaker: 'Alumno',
              es: 'No, solamente llevamos una mochila.',
              hy: 'Ոչ, միայն մեկ ուսապարկ ունենք։',
            },
            {
              speaker: 'Profesora',
              es: 'El taxi llegará dentro de cinco minutos.',
              hy: 'Տաքսին կժամանի հինգ րոպեից։',
            },
            {
              speaker: 'Alumno',
              es: 'Muchas gracias. Estaremos esperando en la entrada.',
              hy: 'Շատ շնորհակալ եմ։ Կսպասենք մուտքի մոտ։',
            },
          ],
        },
        {
          num: 2,
          titleEs: '2. Pedimos un taxi para ir a la playa',
          titleHy: 'Լողափ գնալու համար տաքսի ենք պատվիրում',
          lines: [
            {
              speaker: 'Profesora',
              es: '¿Adónde vamos hoy?',
              hy: 'Ո՞ւր ենք այսօր գնում։',
            },
            {
              speaker: 'Alumno',
              es: 'A la playa.',
              hy: 'Լողափ։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cómo vamos a ir?',
              hy: 'Ինչպե՞ս ենք գնալու։',
            },
            {
              speaker: 'Alumno',
              es: 'Vamos a pedir un taxi.',
              hy: 'Տաքսի ենք պատվիրելու։',
            },
            {
              speaker: 'Profesora',
              es: '¿Está lejos la playa?',
              hy: 'Լողափը հեռո՞ւ է։',
            },
            {
              speaker: 'Alumno',
              es: 'Está a cinco kilómetros de aquí.',
              hy: 'Այստեղից հինգ կիլոմետր հեռավորության վրա է։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cuánto cuesta el taxi?',
              hy: 'Որքա՞ն արժե տաքսին։',
            },
            {
              speaker: 'Alumno',
              es: 'Aproximadamente diez euros.',
              hy: 'Մոտավորապես տասը եվրո։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cuánto tardará en llegar?',
              hy: 'Որքա՞ն ժամանակում կժամանի։',
            },
            {
              speaker: 'Alumno',
              es: 'Llegará dentro de siete minutos.',
              hy: 'Կժամանի յոթ րոպեից։',
            },
            {
              speaker: 'Profesora',
              es: '¿Dónde nos recogerá el conductor?',
              hy: 'Որտեղի՞ց վարորդը մեզ կվերցնի։',
            },
            {
              speaker: 'Alumno',
              es: 'Nos recogerá delante de la entrada principal del hotel.',
              hy: 'Մեզ կվերցնի հյուրանոցի գլխավոր մուտքի դիմացից։',
            },
          ],
        },
        {
          num: 3,
          titleEs: '3. Pedimos un taxi mediante una aplicación',
          titleHy: 'Հավելվածով տաքսի ենք պատվիրում',
          lines: [
            {
              speaker: 'Profesora',
              es: '¿Tienes la aplicación?',
              hy: 'Հավելվածն ունե՞ս։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, está en mi teléfono.',
              hy: 'Այո, հեռախոսիս մեջ է։',
            },
            {
              speaker: 'Profesora',
              es: '¿Qué tienes que hacer primero?',
              hy: 'Ի՞նչ պետք է առաջին հերթին անես։',
            },
            {
              speaker: 'Alumno',
              es: 'Tengo que indicar mi ubicación.',
              hy: 'Պետք է նշեմ գտնվելու վայրս։',
            },
            {
              speaker: 'Profesora',
              es: '¿Y después?',
              hy: 'Իսկ հետո՞։',
            },
            {
              speaker: 'Alumno',
              es: 'Tengo que introducir la dirección de destino.',
              hy: 'Պետք է մուտքագրեմ նպատակակետի հասցեն։',
            },
            {
              speaker: 'Profesora',
              es: '¿Qué tipo de coche quieres?',
              hy: 'Ի՞նչ տեսակի մեքենա ես ուզում։',
            },
            {
              speaker: 'Alumno',
              es: 'Un coche normal.',
              hy: 'Սովորական մեքենա։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cómo vas a pagar?',
              hy: 'Ինչպե՞ս ես վճարելու։',
            },
            {
              speaker: 'Alumno',
              es: 'Voy a pagar con tarjeta.',
              hy: 'Քարտով եմ վճարելու։',
            },
            {
              speaker: 'Profesora',
              es: '¿Has confirmado el pedido?',
              hy: 'Հաստատե՞լ ես պատվերը։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, el conductor ya está en camino.',
              hy: 'Այո, վարորդն արդեն ճանապարհին է։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cuál es la matrícula del coche?',
              hy: 'Ո՞րն է մեքենայի պետհամարանիշը։',
            },
            {
              speaker: 'Alumno',
              es: 'La matrícula aparece en la aplicación.',
              hy: 'Պետհամարանիշը ցուցադրված է հավելվածում։',
            },
          ],
        },
        {
          num: 4,
          titleEs: '4. Llamamos al conductor',
          titleHy: 'Զանգահարում ենք վարորդին',
          lines: [
            {
              speaker: 'Alumno',
              es: 'Hola, ¿es usted mi conductor?',
              hy: 'Բարև, դո՞ւք եք իմ վարորդը։',
            },
            {
              speaker: 'Profesora (taxista)',
              es: 'Sí. ¿Dónde está exactamente?',
              hy: 'Այո։ Կոնկրետ որտե՞ղ եք գտնվում։',
            },
            {
              speaker: 'Alumno',
              es: 'Estoy cerca del supermercado.',
              hy: 'Սուպերմարկետի մոտ եմ։',
            },
            {
              speaker: 'Profesora',
              es: '¿En qué lado de la calle?',
              hy: 'Փողոցի ո՞ր կողմում։',
            },
            {
              speaker: 'Alumno',
              es: 'En el lado derecho.',
              hy: 'Աջ կողմում։',
            },
            {
              speaker: 'Profesora',
              es: '¿Puede verme?',
              hy: 'Տեսնո՞ւմ եք ինձ։',
            },
            {
              speaker: 'Alumno',
              es: 'No, todavía no.',
              hy: 'Ոչ, դեռ ոչ։',
            },
            {
              speaker: 'Profesora',
              es: 'Mi coche es blanco.',
              hy: 'Իմ մեքենան սպիտակ է։',
            },
            {
              speaker: 'Alumno',
              es: '¿Está cerca de la parada de autobús?',
              hy: 'Ավտոբուսի կանգառի մո՞տ եք։',
            },
            {
              speaker: 'Profesora',
              es: 'Sí, estoy justo delante de la parada.',
              hy: 'Այո, հենց կանգառի դիմաց եմ։',
            },
            {
              speaker: 'Alumno',
              es: '¡Ahora lo veo! Voy hacia allí.',
              hy: 'Հիմա տեսնում եմ ձեզ։ Գալիս եմ այնտեղ։',
            },
          ],
        },
        {
          num: 5,
          titleEs: '5. Pedimos un taxi desde el aeropuerto',
          titleHy: 'Օդանավակայանից տաքսի ենք պատվիրում',
          lines: [
            {
              speaker: 'Alumno',
              es: 'Buenos días. Necesito un taxi.',
              hy: 'Բարի լույս։ Ինձ տաքսի է անհրաժեշտ։',
            },
            {
              speaker: 'Profesora',
              es: '¿Adónde quiere ir?',
              hy: 'Ո՞ւր եք ուզում գնալ։',
            },
            {
              speaker: 'Alumno',
              es: 'A mi hotel.',
              hy: 'Իմ հյուրանոց։',
            },
            {
              speaker: 'Profesora',
              es: '¿Tiene la dirección?',
              hy: 'Հասցեն ունե՞ք։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, aquí está.',
              hy: 'Այո, ահա։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cuántas maletas lleva?',
              hy: 'Քանի՞ ճամպրուկ ունեք։',
            },
            {
              speaker: 'Alumno',
              es: 'Dos maletas grandes y una mochila.',
              hy: 'Երկու մեծ ճամպրուկ և մեկ ուսապարկ։',
            },
            {
              speaker: 'Profesora',
              es: 'Entonces necesita un coche grande.',
              hy: 'Այդ դեպքում ձեզ մեծ մեքենա է անհրաժեշտ։',
            },
            {
              speaker: 'Alumno',
              es: '¿Cuánto cuesta el trayecto hasta el hotel?',
              hy: 'Որքա՞ն արժե ուղևորությունը մինչև հյուրանոց։',
            },
            {
              speaker: 'Profesora',
              es: 'Aproximadamente treinta euros.',
              hy: 'Մոտավորապես երեսուն եվրո։',
            },
            {
              speaker: 'Alumno',
              es: '¿Puede ayudarme a colocar las maletas en el maletero?',
              hy: 'Կարո՞ղ եք օգնել ինձ ճամպրուկները տեղավորել բեռնախցիկում։',
            },
            {
              speaker: 'Profesora',
              es: 'Por supuesto.',
              hy: 'Իհարկե։',
            },
            {
              speaker: 'Alumno',
              es: 'Muchas gracias. ¿Cuánto tiempo tardaremos en llegar?',
              hy: 'Շատ շնորհակալ եմ։ Որքա՞ն ժամանակում կհասնենք։',
            },
            {
              speaker: 'Profesora',
              es: 'Unos cuarenta minutos.',
              hy: 'Մոտ քառասուն րոպեում։',
            },
          ],
        },
        {
          num: 6,
          titleEs: '6. Reservamos un taxi para mañana',
          titleHy: 'Վաղվա համար տաքսի ենք պատվիրում',
          lines: [
            {
              speaker: 'Alumno',
              es: 'Quisiera reservar un taxi para mañana.',
              hy: 'Կցանկանայի վաղվա համար տաքսի պատվիրել։',
            },
            {
              speaker: 'Profesora',
              es: '¿A qué hora?',
              hy: 'Ժամը քանի՞սին։',
            },
            {
              speaker: 'Alumno',
              es: 'A las seis de la mañana.',
              hy: 'Առավոտյան ժամը վեցին։',
            },
            {
              speaker: 'Profesora',
              es: '¿Dónde tenemos que recogerle?',
              hy: 'Որտեղի՞ց պետք է ձեզ վերցնենք։',
            },
            {
              speaker: 'Alumno',
              es: 'En la entrada del hotel.',
              hy: 'Հյուրանոցի մուտքի մոտից։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cuál es su destino?',
              hy: 'Ո՞րն է ձեր նպատակակետը։',
            },
            {
              speaker: 'Alumno',
              es: 'El aeropuerto.',
              hy: 'Օդանավակայանը։',
            },
            {
              speaker: 'Profesora',
              es: '¿A qué hora sale su vuelo?',
              hy: 'Ժամը քանի՞սին է մեկնում ձեր չվերթը։',
            },
            {
              speaker: 'Alumno',
              es: 'A las diez de la mañana.',
              hy: 'Առավոտյան ժամը տասին։',
            },
            {
              speaker: 'Profesora',
              es: '¿Necesita un coche grande?',
              hy: 'Մեծ մեքենա անհրաժե՞շտ է։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, porque viajamos cuatro personas y tenemos mucho equipaje.',
              hy: 'Այո, որովհետև չորս հոգով ենք ճանապարհորդում և շատ ուղեբեռ ունենք։',
            },
            {
              speaker: 'Profesora',
              es: 'Perfecto. Su reserva está confirmada.',
              hy: 'Հիանալի է։ Ձեր պատվերը հաստատված է։',
            },
            {
              speaker: 'Alumno',
              es: 'Muchas gracias. Es importante que el conductor llegue a tiempo.',
              hy: 'Շատ շնորհակալ եմ։ Կարևոր է, որ վարորդը ժամանակին ժամանի։',
            },
          ],
        },
        {
          num: 7,
          titleEs: '7. El taxi llega tarde',
          titleHy: 'Տաքսին ուշանում է',
          lines: [
            {
              speaker: 'Profesora',
              es: '¿Dónde está nuestro taxi?',
              hy: 'Որտե՞ղ է մեր տաքսին։',
            },
            {
              speaker: 'Alumno',
              es: 'Todavía no ha llegado.',
              hy: 'Դեռ չի ժամանել։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cuánto tiempo llevamos esperando?',
              hy: 'Որքա՞ն ժամանակ է՝ սպասում ենք։',
            },
            {
              speaker: 'Alumno',
              es: 'Llevamos quince minutos esperando.',
              hy: 'Արդեն տասնհինգ րոպե սպասում ենք։',
            },
            {
              speaker: 'Profesora',
              es: '¿Has llamado al conductor?',
              hy: 'Զանգահարե՞լ ես վարորդին։',
            },
            {
              speaker: 'Alumno',
              es: 'No, voy a llamarlo ahora.',
              hy: 'Ոչ, հիմա կզանգահարեմ նրան։',
            },
            {
              speaker: 'Alumno',
              es: 'Disculpe, ¿dónde está?',
              hy: 'Ներեցեք, որտե՞ղ եք։',
            },
            {
              speaker: 'Profesora (taxista)',
              es: 'Hay mucho tráfico.',
              hy: 'Շատ խցանումներ կան։',
            },
            {
              speaker: 'Alumno',
              es: '¿Cuánto tiempo necesita para llegar?',
              hy: 'Որքա՞ն ժամանակ է ձեզ անհրաժեշտ հասնելու համար։',
            },
            {
              speaker: 'Profesora',
              es: 'Unos diez minutos más.',
              hy: 'Եվս մոտ տասը րոպե։',
            },
            {
              speaker: 'Alumno',
              es: 'Lo siento, tenemos mucha prisa. Necesitamos llegar al aeropuerto a tiempo.',
              hy: 'Ցավում եմ, շատ ենք շտապում։ Պետք է ժամանակին հասնենք օդանավակայան։',
            },
          ],
        },
        {
          num: 8,
          titleEs: '8. El conductor no encuentra nuestra ubicación',
          titleHy: 'Վարորդը չի գտնում մեր գտնվելու վայրը',
          lines: [
            {
              speaker: 'Profesora (taxista)',
              es: 'No encuentro su ubicación.',
              hy: 'Չեմ գտնում ձեր գտնվելու վայրը։',
            },
            {
              speaker: 'Alumno',
              es: 'Estoy delante de un restaurante.',
              hy: 'Ռեստորանի դիմաց եմ։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cómo se llama el restaurante?',
              hy: 'Ի՞նչ է ռեստորանի անունը։',
            },
            {
              speaker: 'Alumno',
              es: 'Se llama La Luna.',
              hy: '«Լուսին» է կոչվում։',
            },
            {
              speaker: 'Profesora',
              es: '¿Hay algún edificio grande cerca?',
              hy: 'Մոտակայքում որևէ մեծ շենք կա՞։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, hay un hotel de cinco plantas.',
              hy: 'Այո, հինգհարկանի հյուրանոց կա։',
            },
            {
              speaker: 'Profesora',
              es: '¿Está cerca del semáforo?',
              hy: 'Լուսացույցի մո՞տ եք։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, justo enfrente.',
              hy: 'Այո, հենց դիմացը։',
            },
            {
              speaker: 'Profesora',
              es: '¿Puede enviarme su ubicación por la aplicación?',
              hy: 'Կարո՞ղ եք հավելվածով ուղարկել ձեր գտնվելու վայրը։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, se la envío ahora mismo.',
              hy: 'Այո, հենց հիմա կուղարկեմ ձեզ։',
            },
            {
              speaker: 'Profesora',
              es: 'Perfecto. Ya sé dónde está.',
              hy: 'Հիանալի է։ Արդեն գիտեմ՝ որտեղ եք։',
            },
          ],
        },
        {
          num: 9,
          titleEs: '9. Durante el viaje en taxi',
          titleHy: 'Տաքսիով ուղևորության ընթացքում',
          lines: [
            {
              speaker: 'Profesora',
              es: '¿Está cómodo?',
              hy: 'Հարմա՞ր եք նստած։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, gracias.',
              hy: 'Այո, շնորհակալություն։',
            },
            {
              speaker: 'Profesora',
              es: '¿Tiene calor?',
              hy: 'Շոգո՞ւմ եք։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, un poco.',
              hy: 'Այո, մի փոքր։',
            },
            {
              speaker: 'Profesora',
              es: '¿Quiere que encienda el aire acondicionado?',
              hy: 'Ուզո՞ւմ եք միացնեմ օդորակիչը։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, por favor.',
              hy: 'Այո, խնդրում եմ։',
            },
            {
              speaker: 'Profesora',
              es: '¿Le gusta la música?',
              hy: 'Երաժշտություն սիրո՞ւմ եք։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, mucho.',
              hy: 'Այո, շատ։',
            },
            {
              speaker: 'Profesora',
              es: '¿Qué tipo de música prefiere?',
              hy: 'Ի՞նչ տեսակի երաժշտություն եք նախընտրում։',
            },
            {
              speaker: 'Alumno',
              es: 'Prefiero escuchar música en español.',
              hy: 'Նախընտրում եմ իսպաներեն երաժշտություն լսել։',
            },
            {
              speaker: 'Profesora',
              es: '¿Es la primera vez que visita esta ciudad?',
              hy: 'Առաջին անգա՞մ եք այցելում այս քաղաքը։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, estoy de vacaciones con mi familia y queremos conocer muchos lugares.',
              hy: 'Այո, ընտանիքիս հետ արձակուրդում եմ, և ուզում ենք շատ վայրեր այցելել։',
            },
          ],
        },
        {
          num: 10,
          titleEs: '10. Cambiamos el destino',
          titleHy: 'Փոխում ենք նպատակակետը',
          lines: [
            {
              speaker: 'Alumno',
              es: 'Disculpe, ¿podemos cambiar el destino?',
              hy: 'Ներեցեք, կարո՞ղ ենք փոխել նպատակակետը։',
            },
            {
              speaker: 'Profesora',
              es: 'Sí, ¿adónde quiere ir ahora?',
              hy: 'Այո, հիմա ո՞ւր եք ուզում գնալ։',
            },
            {
              speaker: 'Alumno',
              es: 'Al centro comercial.',
              hy: 'Առևտրի կենտրոն։',
            },
            {
              speaker: 'Profesora',
              es: '¿No va al hotel?',
              hy: 'Հյուրանոց չե՞ք գնում։',
            },
            {
              speaker: 'Alumno',
              es: 'No, hemos cambiado nuestros planes.',
              hy: 'Ոչ, փոխել ենք մեր ծրագրերը։',
            },
            {
              speaker: 'Profesora',
              es: 'El centro comercial está un poco más lejos.',
              hy: 'Առևտրի կենտրոնը մի փոքր ավելի հեռու է։',
            },
            {
              speaker: 'Alumno',
              es: '¿Cuánto costará el viaje?',
              hy: 'Որքա՞ն կարժենա ուղևորությունը։',
            },
            {
              speaker: 'Profesora',
              es: 'Aproximadamente cinco euros más.',
              hy: 'Մոտավորապես հինգ եվրոյով ավելի։',
            },
            {
              speaker: 'Alumno',
              es: '¿Podemos hacer una parada en el supermercado antes de llegar?',
              hy: 'Կարո՞ղ ենք հասնելուց առաջ կանգ առնել սուպերմարկետի մոտ։',
            },
            {
              speaker: 'Profesora',
              es: 'Sí, pero tiene que añadir la parada en la aplicación.',
              hy: 'Այո, բայց պետք է կանգառը ավելացնեք հավելվածում։',
            },
            {
              speaker: 'Alumno',
              es: 'De acuerdo. Voy a modificar el trayecto.',
              hy: 'Լավ։ Կփոխեմ երթուղին։',
            },
          ],
        },
        {
          num: 11,
          titleEs: '11. Pedimos al conductor que pare',
          titleHy: 'Վարորդին խնդրում ենք կանգ առնել',
          lines: [
            {
              speaker: 'Alumno',
              es: 'Disculpe, ¿puede parar aquí?',
              hy: 'Ներեցեք, կարո՞ղ եք այստեղ կանգ առնել։',
            },
            {
              speaker: 'Profesora',
              es: 'Aquí no está permitido parar.',
              hy: 'Այստեղ կանգ առնելն արգելված է։',
            },
            {
              speaker: 'Alumno',
              es: '¿Y un poco más adelante?',
              hy: 'Իսկ մի փոքր առաջ՞։',
            },
            {
              speaker: 'Profesora',
              es: 'Sí, después del semáforo.',
              hy: 'Այո, լուսացույցից հետո։',
            },
            {
              speaker: 'Alumno',
              es: 'Perfecto.',
              hy: 'Հիանալի է։',
            },
            {
              speaker: 'Profesora',
              es: '¿Quiere bajar aquí?',
              hy: 'Ուզո՞ւմ եք այստեղ իջնել։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, delante de la farmacia.',
              hy: 'Այո, դեղատան դիմաց։',
            },
            {
              speaker: 'Profesora',
              es: 'De acuerdo. Ya hemos llegado.',
              hy: 'Լավ։ Արդեն հասել ենք։',
            },
            {
              speaker: 'Alumno',
              es: '¿Puede abrir el maletero, por favor?',
              hy: 'Կարո՞ղ եք բացել բեռնախցիկը, խնդրում եմ։',
            },
            {
              speaker: 'Profesora',
              es: 'Claro. No olvide sus cosas.',
              hy: 'Իհարկե։ Մի՛ մոռացեք ձեր իրերը։',
            },
            {
              speaker: 'Alumno',
              es: 'Muchas gracias por el viaje. ¡Que tenga un buen día!',
              hy: 'Շատ շնորհակալ եմ ուղևորության համար։ Հաճելի օր ձեզ։',
            },
          ],
        },
        {
          num: 12,
          titleEs: '12. Pagamos el taxi',
          titleHy: 'Վճարում ենք տաքսու համար',
          lines: [
            {
              speaker: 'Alumno',
              es: '¿Cuánto le debo?',
              hy: 'Որքա՞ն պետք է վճարեմ ձեզ։',
            },
            {
              speaker: 'Profesora',
              es: 'Son dieciocho euros.',
              hy: 'Տասնութ եվրո է։',
            },
            {
              speaker: 'Alumno',
              es: '¿Acepta tarjetas?',
              hy: 'Քարտով վճարում ընդունո՞ւմ եք։',
            },
            {
              speaker: 'Profesora',
              es: 'Sí, por supuesto.',
              hy: 'Այո, իհարկե։',
            },
            {
              speaker: 'Alumno',
              es: '¿Puedo pagar con el teléfono?',
              hy: 'Կարո՞ղ եմ հեռախոսով վճարել։',
            },
            {
              speaker: 'Profesora',
              es: 'Sí, acerque el teléfono al terminal.',
              hy: 'Այո, հեռախոսը մոտեցրեք վճարային սարքին։',
            },
            {
              speaker: 'Alumno',
              es: '¿Se ha realizado el pago?',
              hy: 'Վճարումը կատարվե՞լ է։',
            },
            {
              speaker: 'Profesora',
              es: 'Sí, todo está correcto.',
              hy: 'Այո, ամեն ինչ կարգին է։',
            },
            {
              speaker: 'Alumno',
              es: '¿Puede darme un recibo?',
              hy: 'Կարո՞ղ եք ինձ կտրոն տալ։',
            },
            {
              speaker: 'Profesora',
              es: 'Claro, aquí tiene.',
              hy: 'Իհարկե, ահա, խնդրեմ։',
            },
            {
              speaker: 'Alumno',
              es: 'Muchas gracias. Ha sido un viaje muy agradable.',
              hy: 'Շատ շնորհակալ եմ։ Շատ հաճելի ուղևորություն էր։',
            },
          ],
        },
        {
          num: 13,
          titleEs: '13. Hemos olvidado el teléfono en el taxi',
          titleHy: 'Հեռախոսը մոռացել ենք տաքսու մեջ',
          lines: [
            {
              speaker: 'Profesora',
              es: '¿Dónde está tu teléfono?',
              hy: 'Որտե՞ղ է հեռախոսդ։',
            },
            {
              speaker: 'Alumno',
              es: 'No lo encuentro.',
              hy: 'Չեմ գտնում այն։',
            },
            {
              speaker: 'Profesora',
              es: '¿Está en tu mochila?',
              hy: 'Ուսապարկիդ մե՞ջ է։',
            },
            {
              speaker: 'Alumno',
              es: 'No, creo que lo he dejado en el taxi.',
              hy: 'Ոչ, կարծում եմ՝ տաքսու մեջ եմ թողել։',
            },
            {
              speaker: 'Profesora',
              es: '¿Recuerdas el nombre del conductor?',
              hy: 'Հիշո՞ւմ ես վարորդի անունը։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, aparece en la aplicación.',
              hy: 'Այո, հավելվածում նշված է։',
            },
            {
              speaker: 'Profesora',
              es: 'Tenemos que ponernos en contacto con la compañía.',
              hy: 'Պետք է կապ հաստատենք ընկերության հետ։',
            },
            {
              speaker: 'Alumno',
              es: '¿Podemos pedirle al conductor que vuelva al hotel?',
              hy: 'Կարո՞ղ ենք վարորդին խնդրել վերադառնալ հյուրանոց։',
            },
            {
              speaker: 'Profesora',
              es: 'Sí, vamos a preguntarle.',
              hy: 'Այո, եկ հարցնենք նրան։',
            },
            {
              speaker: 'Alumno',
              es: 'La próxima vez comprobaré mis cosas antes de bajar del taxi.',
              hy: 'Հաջորդ անգամ տաքսուց իջնելուց առաջ կստուգեմ իրերս։',
            },
          ],
        },
        {
          num: 14,
          titleEs: '14. El alumno es el taxista',
          titleHy: 'Աշակերտը տաքսու վարորդն է',
          lines: [
            {
              speaker: 'Alumno (taxista)',
              es: 'Buenos días. ¿Adónde vamos?',
              hy: 'Բարի լույս։ Ո՞ւր ենք գնում։',
            },
            {
              speaker: 'Profesora (clienta)',
              es: 'Al aeropuerto, por favor.',
              hy: 'Օդանավակայան, խնդրում եմ։',
            },
            {
              speaker: 'Alumno',
              es: '¿A qué terminal?',
              hy: 'Ո՞ր տերմինալ։',
            },
            {
              speaker: 'Profesora',
              es: 'A la terminal número dos.',
              hy: 'Երկրորդ տերմինալ։',
            },
            {
              speaker: 'Alumno',
              es: '¿Tiene mucho equipaje?',
              hy: 'Շա՞տ ուղեբեռ ունեք։',
            },
            {
              speaker: 'Profesora',
              es: 'Sí, tengo dos maletas.',
              hy: 'Այո, երկու ճամպրուկ ունեմ։',
            },
            {
              speaker: 'Alumno',
              es: 'Puede colocarlas en el maletero.',
              hy: 'Կարող եք դրանք տեղավորել բեռնախցիկում։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cuánto tardaremos en llegar?',
              hy: 'Որքա՞ն ժամանակում կհասնենք։',
            },
            {
              speaker: 'Alumno',
              es: 'Aproximadamente treinta minutos.',
              hy: 'Մոտավորապես երեսուն րոպեում։',
            },
            {
              speaker: 'Profesora',
              es: '¿Hay mucho tráfico hoy?',
              hy: 'Այսօր շա՞տ խցանումներ կան։',
            },
            {
              speaker: 'Alumno',
              es: 'No, la carretera está bastante libre.',
              hy: 'Ոչ, ճանապարհը բավականին ազատ է։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cuánto cuesta el viaje?',
              hy: 'Որքա՞ն արժե ուղևորությունը։',
            },
            {
              speaker: 'Alumno',
              es: 'Veinticinco euros.',
              hy: 'Քսանհինգ եվրո։',
            },
            {
              speaker: 'Profesora',
              es: '¿Puede dejarme delante de la entrada principal?',
              hy: 'Կարո՞ղ եք ինձ իջեցնել գլխավոր մուտքի դիմաց։',
            },
            {
              speaker: 'Alumno',
              es: 'Por supuesto. Le ayudaré también con las maletas.',
              hy: 'Իհարկե։ Կօգնեմ ձեզ նաև ճամպրուկների հարցում։',
            },
            {
              speaker: 'Profesora',
              es: 'Muchas gracias. Es usted muy amable.',
              hy: 'Շատ շնորհակալ եմ։ Դուք շատ սիրալիր եք։',
            },
          ],
        },
        {
          num: 15,
          titleEs: '15. Una situación divertida en el taxi',
          titleHy: 'Զվարճալի իրավիճակ տաքսու մեջ',
          lines: [
            {
              speaker: 'Profesora (taxista)',
              es: '¿Adónde quiere ir?',
              hy: 'Ո՞ւր եք ուզում գնալ։',
            },
            {
              speaker: 'Alumno',
              es: 'A la playa.',
              hy: 'Լողափ։',
            },
            {
              speaker: 'Profesora',
              es: '¿A qué playa?',
              hy: 'Ո՞ր լողափ։',
            },
            {
              speaker: 'Alumno',
              es: 'A la más bonita.',
              hy: 'Ամենագեղեցիկը։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cuál es la dirección?',
              hy: 'Ո՞րն է հասցեն։',
            },
            {
              speaker: 'Alumno',
              es: 'No lo sé.',
              hy: 'Չգիտեմ։',
            },
            {
              speaker: 'Profesora',
              es: '¿Cómo se llama la playa?',
              hy: 'Ի՞նչ է լողափի անունը։',
            },
            {
              speaker: 'Alumno',
              es: 'Tampoco lo sé.',
              hy: 'Դա էլ չգիտեմ։',
            },
            {
              speaker: 'Profesora',
              es: '¿Tiene alguna foto?',
              hy: 'Որևէ լուսանկար ունե՞ք։',
            },
            {
              speaker: 'Alumno',
              es: 'Sí, mire esta foto.',
              hy: 'Այո, նայեք այս լուսանկարին։',
            },
            {
              speaker: 'Profesora',
              es: '¡Pero esta playa está en otro país!',
              hy: 'Բայց այս լողափն ուրիշ երկրում է։',
            },
            {
              speaker: 'Alumno',
              es: '¿Y cuánto cuesta llegar allí en taxi?',
              hy: 'Իսկ որքա՞ն արժե տաքսիով այնտեղ հասնելը։',
            },
            {
              speaker: 'Profesora',
              es: '¡Creo que necesita un avión, no un taxi!',
              hy: 'Կարծում եմ՝ ձեզ ինքնաթիռ է անհրաժեշտ, ոչ թե տաքսի։',
            },
            {
              speaker: 'Alumno',
              es: 'Entonces lléveme al aeropuerto, por favor.',
              hy: 'Այդ դեպքում տարեք ինձ օդանավակայան, խնդրում եմ։',
            },
          ],
        },
      ],
    },
    {
      id: 'tx-frases',
      titleEs: 'Frases imprescindibles para pedir un taxi',
      titleHy: 'Տաքսի պատվիրելու համար անհրաժեշտ արտահայտություններ',
      type: 'vocab',
      items: [
        { es: 'Quiero pedir un taxi.', hy: 'Ուզում եմ տաքսի պատվիրել։' },
        { es: 'Necesito un taxi.', hy: 'Ինձ տաքսի է անհրաժեշտ։' },
        { es: '¿Puede pedirme un taxi?', hy: 'Կարո՞ղ եք ինձ համար տաքսի պատվիրել։' },
        { es: 'Quisiera reservar un taxi.', hy: 'Կցանկանայի տաքսի պատվիրել։' },
        { es: '¿Hay algún taxi disponible?', hy: 'Ազատ տաքսի կա՞։' },
        { es: 'Estoy delante del hotel.', hy: 'Հյուրանոցի դիմաց եմ։' },
        { es: 'Estoy en la entrada principal.', hy: 'Գլխավոր մուտքի մոտ եմ։' },
        { es: '¿Dónde está el conductor?', hy: 'Որտե՞ղ է վարորդը։' },
        { es: '¿Cuánto tardará en llegar?', hy: 'Որքա՞ն ժամանակում կժամանի։' },
        { es: '¿De qué color es el coche?', hy: 'Ի՞նչ գույնի է մեքենան։' },
        { es: '¿Cuál es la matrícula?', hy: 'Ո՞րն է պետհամարանիշը։' },
        { es: 'Le envío mi ubicación.', hy: 'Ուղարկում եմ ձեզ գտնվելու վայրս։' },
        { es: 'El conductor está en camino.', hy: 'Վարորդը ճանապարհին է։' },
        { es: 'Quiero ir al aeropuerto.', hy: 'Ուզում եմ օդանավակայան գնալ։' },
        { es: 'Lléveme a esta dirección.', hy: 'Տարեք ինձ այս հասցեով։' },
        { es: '¿Cuánto cuesta el trayecto?', hy: 'Որքա՞ն արժե ուղևորությունը։' },
        { es: 'Tengo mucha prisa.', hy: 'Շատ եմ շտապում։' },
        { es: '¿Hay mucho tráfico?', hy: 'Շա՞տ խցանումներ կան։' },
        { es: '¿Hay otro camino?', hy: 'Ուրիշ ճանապարհ կա՞։' },
        { es: '¿Puede esperar aquí?', hy: 'Կարո՞ղ եք այստեղ սպասել։' },
        { es: 'Gire a la derecha.', hy: 'Թեքվեք աջ։' },
        { es: 'Gire a la izquierda.', hy: 'Թեքվեք ձախ։' },
        { es: 'Siga todo recto.', hy: 'Շարունակեք ուղիղ գնալ։' },
        { es: 'Pare aquí, por favor.', hy: 'Այստեղ կանգ առեք, խնդրում եմ։' },
        { es: '¿Cuánto le debo?', hy: 'Որքա՞ն պետք է վճարեմ ձեզ։' },
        { es: 'Quiero cancelar el viaje.', hy: 'Ուզում եմ չեղարկել ուղևորությունը։' },
        { es: 'Quiero cambiar el destino.', hy: 'Ուզում եմ փոխել նպատակակետը։' },
        { es: '¿Puede abrir el maletero?', hy: 'Կարո՞ղ եք բացել բեռնախցիկը։' },
        { es: 'He olvidado algo en el taxi.', hy: 'Տաքսու մեջ ինչ-որ բան եմ մոռացել։' },
        { es: 'Gracias por el viaje.', hy: 'Շնորհակալություն ուղևորության համար։' },
      ],
    },
  ],
};
