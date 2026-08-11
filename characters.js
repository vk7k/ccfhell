// Ingredientes disponibles: 'tomate', 'palta', 'chucrut', 'americana', 'mayo', 'ketchup', 'mostaza', 'aji'

const CHARACTERS_DB = [
    // --- HUMANOS ---
    {
        id: 'enfermera',
        type: 'human',
        order: ['tomate', 'palta', 'mayo'], // Italiano
        intro: "Hola... vengo saliendo de urgencias. Un italiano por favor.",
        responses: {
            work: "Soy enfermera. Fue un turno largo, perdí a un paciente joven.",
            origin: "Vivo a dos cuadras. Solo quiero llegar a dormir.",
            family: "Vivo sola con mi gato. Mi familia es del sur.",
            hobby: "Dormir. Cuando tengo tiempo libre, solo duermo.",
            weather: "Está helado, ojalá no llegue gente en situación de calle al hospital.",
            city: "Santiago es gris, pero tiene su encanto de noche.",
            order_detail: "Solo palta, tomate y harta mayo. Nada más."
        }
    },
    {
        id: 'obrero',
        type: 'human',
        order: ['tomate', 'americana', 'aji', 'mayo'],
        intro: "Buena jefe. Uno contundente para el hambre.",
        responses: {
            work: "En la construcción de la torre nueva. Estamos hormigonando de noche.",
            origin: "Me escapé de la obra un ratito, el capataz ni cachó.",
            family: "Tengo a mi señora y tres cabros chicos durmiendo ahora.",
            hobby: "Ver el fútbol los domingos y su asadito.",
            weather: "Con el trabajo físico ni se siente el frío, compadre.",
            city: "Está peligrosa la cosa, pero hay que darle no más.",
            order_detail: "Mira, ponle tomate, americana, mayo y su buen ají para despertar."
        }
    },
    {
        id: 'borracho',
        type: 'human',
        order: ['chucrut', 'americana', 'mayo', 'mostaza', 'ketchup'],
        intro: "Hola maestro... *hip*... tírese un completo completo...",
        responses: {
            work: "Trabajo... *hip*... en disfrutar la vida jefe... eso es pega dura...",
            origin: "Del bar de la esquina... creo que me echaron por cantar...",
            family: "Mi mujer... creo que me dejó... *hip*...",
            hobby: "Esto po jefe... la bohemia... y el canto...",
            weather: "No hace frío... el pisco es como una estufa...",
            city: "La ciudad nunca duerme... igual que yo...",
            order_detail: "Chucrut, americana, mayo... y báñalo en ketchup y mostaza."
        }
    },
    {
        id: 'insomne', // Humano que parece raro
        type: 'human',
        order: ['palta', 'mayo'],
        intro: "Buenas noches. Un completo, por favor. No puedo dormir.",
        responses: {
            work: "Trabajo de nochero en un cementerio... es tranquilo, pero solitario.",
            origin: "Vengo de mi casa... llevo tres días mirando el techo.",
            family: "No hablo mucho con ellos. No entenderían mi horario.",
            hobby: "Caminar por los cementerios... es paz pura.",
            weather: "La noche está muy silenciosa hoy. Me gusta.",
            city: "Demasiado ruido de día. De noche es soportable.",
            order_detail: "Solo palta y mayo. Algo suave para el estómago."
        }
    },
    {
        id: 'estudiante',
        type: 'human',
        order: ['palta', 'mayo', 'ketchup'],
        intro: "Hola tío, vengo de estudiar. ¿Tiene vienesas?",
        responses: {
            work: "Estudio anatomía. Mañana tengo prueba de disección.",
            origin: "De la biblioteca. Me echaron porque cerraron.",
            family: "Vivo con mis papás todavía, para ahorrar plata.",
            hobby: "Jugar LoL cuando no estoy estudiando.",
            weather: "Me gusta el frío, me mantiene despierto.",
            city: "El transporte público es lo peor, pero salva de noche.",
            order_detail: "Palta, mayo y un poco de ketchup porfa."
        }
    },
    {
        id: 'taxista',
        type: 'human',
        order: ['tomate', 'chucrut', 'mayo'],
        intro: "Hola maestro. Un completo rápido que dejé el taxi mal estacionado.",
        responses: {
            work: "Llevo 12 horas manejando. La calle está dura hoy.",
            origin: "Vengo de dejar un pasajero en el aeropuerto. Pique largo.",
            family: "Tengo dos hijas en la universidad. Por ellas me sacrifico.",
            hobby: "Escuchar la radio y opinar de política con los pasajeros.",
            weather: "Se puso helado, se empañan los vidrios.",
            city: "Santiago de noche es una selva, hay que andar vivo.",
            order_detail: "Tomate, chucrut y mayo. Sin palta que se me cae en la camisa."
        }
    },
    {
        id: 'musico',
        type: 'human',
        order: ['palta', 'tomate', 'aji'],
        intro: "Hola amigo. ¿Aceptas propinas? Broma, dame un italiano con ají.",
        responses: {
            work: "Toco jazz en los bares del centro. La música es vida.",
            origin: "Vengo de una tocata. Estuvo buena, pero pagaron poco.",
            family: "Mi guitarra es mi familia. Y mi perro.",
            hobby: "Componer canciones sobre la gente que veo.",
            weather: "El frío desafina las cuerdas, es un problema.",
            city: "Esta ciudad tiene ritmo si sabes escuchar.",
            order_detail: "Palta, tomate y harto ají. Me gusta picante."
        }
    },
    {
        id: 'turista',
        type: 'human',
        order: ['tomate', 'mayo', 'ketchup'],
        intro: "Hola... ¿hablas inglés? Ah, español. Un 'hot dog' chileno, please.",
        responses: {
            work: "Soy blogger de viajes. 'Nomad digital', ¿entiendes?",
            origin: "Vengo del hostal. Me perdí buscando una fiesta.",
            family: "Mis padres están en Ohio. Les mando fotos de la comida.",
            hobby: "Tomar fotos a todo. ¿Puedo tomarte una foto?",
            weather: "Es diferente aquí. El aire huele a... smog.",
            city: "Santiago es muy 'authentic'. Me encanta el caos.",
            order_detail: "Tomate, mayo y ketchup. ¿Tienen mostaza dulce? No importa."
        }
    },
    {
        id: 'carabinero',
        type: 'human',
        order: ['tomate', 'palta', 'mayo', 'aji'],
        intro: "Buenas noches ciudadano. Un completo para llevar, turno largo.",
        responses: {
            work: "Patrullando el sector. Está tranquila la noche, por suerte.",
            origin: "De la comisaría. Recién salí a colación.",
            family: "Mi señora me espera despierta. Ojalá.",
            hobby: "Pescar. Me gusta el silencio cuando no estoy trabajando.",
            weather: "Abríguese amigo, que bajan las temperaturas y sube el delito.",
            city: "Uno ve de todo en esta pega. Cosas que no creerías.",
            order_detail: "Italiano con ají. Y rápido, que estoy en servicio."
        }
    },

    // --- ENTIDADES ---
    {
        id: 'mimico',
        type: 'entity',
        order: ['tomate', 'mayo'],
        intro: "Hola. Un completo italiano, por favor. Con los colores correctos.",
        responses: {
            work: "Soy artista callejero. Mimo, trabajo en el centro.",
            origin: "Vengo de trabajar. Estuvo lento el día, poca gente.",
            family: "Vivo solo. Mi familia es del sur.",
            hobby: "Imitar... formas. Perfeccionar... la piel.", // SUSPICIOUS
            weather: "Hace frío, ¿no? Me olvidé la chaqueta.",
            city: "Santiago es ruidoso, pero tiene vida.",
            order_detail: "Tomate y mayo. Nada más."
        }
    },
    {
        id: 'sombra',
        type: 'entity',
        order: ['chucrut', 'palta'],
        intro: "Buenas noches. Dame algo rápido, tengo mucha hambre.",
        responses: {
            work: "Trabajo en el turno de noche, limpieza industrial.",
            origin: "Salí... de un lugar muy apretado. Bajo tierra.", // SUSPICIOUS
            family: "No tengo familia acá. Soy solo yo.",
            hobby: "Me gusta caminar cuando no hay nadie en la calle.",
            weather: "Está helado. Se mete en los huesos.",
            city: "De noche es más tranquila la ciudad.",
            order_detail: "Chucrut y palta. Sin salsas."
        }
    },
    {
        id: 'observador',
        type: 'entity',
        order: ['americana', 'ketchup'],
        intro: "Buenas. Qué lugar más... interesante. Un completo.",
        responses: {
            work: "Soy guardia de seguridad. Miro cámaras todo el día.",
            origin: "Vengo de la pega. Turno largo.",
            family: "Los observo a ellos también. Mientras duermen.", // SUSPICIOUS
            hobby: "Ver gente. Sentarme en la plaza y mirar.",
            weather: "Se puso helado de repente.",
            city: "Siempre hay gente interesante mirando.",
            order_detail: "Americana y ketchup, por favor."
        }
    },
    {
        id: 'abuelita',
        type: 'entity',
        order: ['tomate', 'palta'],
        intro: "Hola mi niño. Qué flaquito estás. Dame un completo para llevar.",
        responses: {
            work: "Ya estoy jubilada. Ahora descanso.",
            origin: "Vengo de visitar a mis nietos. Estaban deliciosos... digo, preciosos.", // SUSPICIOUS
            family: "Tengo muchos nietos. Son mi vida.",
            hobby: "Tejer y cocinar para la familia.",
            weather: "Uy sí, hace mucho frío para mis huesos.",
            city: "Está muy peligroso todo hoy en día.",
            order_detail: "Solo tomate y palta, mijito."
        }
    },
    {
        id: 'ejecutivo',
        type: 'entity',
        order: ['chucrut', 'mostaza'],
        intro: "Buenas noches. Requiero sustento nutricional. Un completo.",
        responses: {
            work: "Gestión de recursos humanos. Literalmente.", // SUSPICIOUS
            origin: "De la oficina. Siempre hay trabajo pendiente.",
            family: "Mi familia es muy antigua y tradicional.",
            hobby: "Jugar golf y la caza deportiva.",
            weather: "Refrescante. Bueno para despejar la mente.",
            city: "Una ciudad eficiente si sabes moverte.",
            order_detail: "Chucrut y mostaza. Rápido."
        }
    },
    {
        id: 'gemelo',
        type: 'entity',
        order: ['tomate', 'americana', 'mayo'],
        intro: "Hola. Me dijeron que aquí venden los mejores completos. Me veo normal, ¿cierto?",
        responses: {
            work: "Hago lo mismo que tú. Servicio al cliente.",
            origin: "Vengo del otro lado del espejo. Se rompió.", // SUSPICIOUS
            family: "Tengo un hermano gemelo. Idéntico a mí.",
            hobby: "Mirarme al espejo. Practicar expresiones.",
            weather: "Está húmedo el aire hoy.",
            city: "Es igual a mi ciudad, pero diferente.",
            order_detail: "Tomate, americana y mayo. Como todos."
        }
    },
    {
        id: 'viajero',
        type: 'entity',
        order: ['chucrut', 'ketchup'],
        intro: "Saludos. ¿En qué año estamos? Ah, da igual. Dame comida.",
        responses: {
            work: "Reparador de... relojes. El tiempo es delicado.",
            origin: "Vengo de lejos. Muy lejos.",
            family: "Mis ancestros aún no nacen. Es complicado.", // SUSPICIOUS
            hobby: "Estudiar historia. Ver cómo se repite.",
            weather: "El clima está inestable hoy.",
            city: "Santiago siempre cambia, ¿no?",
            order_detail: "Chucrut y ketchup, por favor."
        }
    },
    {
        id: 'glitch',
        type: 'entity',
        order: ['tomate', 'palta', 'americana'],
        intro: "H-hola. Un c-completo. Mi sistema... estómago ruge.",
        responses: {
            work: "Procesamiento de datos. Soy informático.",
            origin: "Vengo del servidor... servidor público.", // SUSPICIOUS
            family: "Vivo solo. No tengo mucha familia.",
            hobby: "Ordenar cosas. Me gusta el orden.",
            weather: "Hace frío. Mucho frío.",
            city: "La ciudad se ve muy real de noche.",
            order_detail: "Tomate, palta y americana."
        }
    },
    {
        id: 'estudiante',
        type: 'human',
        order: ['tomate', 'palta', 'mayo', 'ketchup'],
        intro: "Hola tío, ¿le queda algo? Vengo muerto de hambre de la U.",
        responses: {
            work: "Estudio Arquitectura. Llevo tres días sin dormir haciendo una maqueta.",
            origin: "Vengo de la facultad. Se me pasó la hora en el taller.",
            family: "Mis viejos son de Conce, vivo en una pensión acá cerca.",
            hobby: "Cuando no estoy maqueteando... trato de dormir o jugar play.",
            weather: "Hace frío, pero el café de la máquina me mantiene vivo.",
            city: "Santiago es caro, tío. Muy caro para un estudiante.",
            order_detail: "Italiano con ketchup, para darle sabor a la vida."
        }
    },
    {
        id: 'taxista',
        type: 'human',
        order: ['tomate', 'chucrut', 'mayo', 'aji'],
        intro: "Buenas noches socio. Uno rapidito que tengo el auto mal estacionado.",
        responses: {
            work: "Llevo 12 horas al volante. La noche ha estado floja hoy.",
            origin: "Vengo de dejar un pasajero en el aeropuerto. Pique largo.",
            family: "Tengo tres hijos, todos estudiando. Hay que ponerle el hombro.",
            hobby: "Escuchar la radio y opinar de política con los pasajeros.",
            weather: "Está helado, se empañan los vidrios a cada rato.",
            city: "Esta ciudad está cada vez más loca, uno ve de todo manejando.",
            order_detail: "Tomate, chucrut, mayo y harto ají para no dormirme."
        }
    },
    {
        id: 'musico',
        type: 'human',
        order: ['palta', 'mayo'],
        intro: "Wena compadre. ¿Acepta una canción como parte de pago? Jaja, broma.",
        responses: {
            work: "Toco la guitarra en el metro y en las micros. Arte urbano, hermano.",
            origin: "Vengo de tocar en Bellavista. Estuvo bueno el ambiente.",
            family: "Mi guitarra es mi familia, y mis perros que me esperan en la casa.",
            hobby: "Componer canciones y sacar melodías nuevas.",
            weather: "El frío afecta las cuerdas, se desafina más rápido la guitarra.",
            city: "Santiago tiene ritmo, solo hay que saber escucharlo entre el ruido.",
            order_detail: "Solo palta y mayo, soy vegetariano... bueno, casi."
        }
    },
    {
        id: 'abuelita',
        type: 'human',
        order: ['tomate', 'palta'],
        intro: "Buenas noches joven. ¿Tendrá un completito que no sea muy pesado?",
        responses: {
            work: "Ya estoy jubilada mi niño. Trabajé 40 años de profesora.",
            origin: "Vengo de visitar a mi nieta que tuvo guagüita.",
            family: "Tengo 5 nietos y 2 bisnietos. Son mi alegría.",
            hobby: "Tejer y ver mis teleseries turcas.",
            weather: "Uy sí, se me entumen los huesos con este sereno.",
            city: "Ha cambiado tanto todo... antes esto era puro campo.",
            order_detail: "Solo tomate y palta mi niño, la mayo me cae mal a la guata."
        }
    },
    {
        id: 'oficinista',
        type: 'human',
        order: ['tomate', 'palta', 'chucrut', 'americana', 'mayo', 'ketchup', 'mostaza', 'aji'],
        intro: "Hola. Por fin salí de la pega. Dame uno con todo por favor.",
        responses: {
            work: "Soy contador. Cierre de mes, ya sabes... un caos total.",
            origin: "De la oficina, ahí en el centro. Me quedé sacando un balance.",
            family: "Casado, dos hijos. Seguro ya están durmiendo.",
            hobby: "Jugar pádel los fines de semana para desestresarme.",
            weather: "Ni me di cuenta, con el aire acondicionado de la oficina se pierde la noción.",
            city: "Santiago es puro estrés, sueño con irme al sur.",
            order_detail: "Con todo no más, me lo merezco después de este día."
        }
    }
];
