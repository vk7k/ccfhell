// Ingredientes disponibles: 'tomate', 'palta', 'chucrut', 'americana', 'mayo', 'ketchup', 'mostaza', 'aji'

const ENTITIES_DB = [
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
    }
];
