export type NodeProfile = {
    slug: string;
    code?: string;
    name: string;
    role: string;
    status: "ACTIVO";
    location?: string;
    fields: string[];
    professional: string;

    // Nombres con los que este nodo puede aparecer en los metadatos de CA.
    aliases: string[];

    youtube?: {
        handle: string;
        label: string;
        url: string;
    };

    parallel?: {
        title: string;
        description: string;
        url?: string;
        label?: string;
    };
};

export const nodes: NodeProfile[] = [
    {
        // Se conserva el slug original para no romper
        // perfiles, enlaces, créditos ni trazas existentes.
        slug: "oliver-carmenez",

        code: "CA / EDICIÓN",
        name: "S. Oliver Carménez",
        role: "EDICIÓN E INVESTIGACIÓN",
        status: "ACTIVO",

        aliases: [
            "S. Oliver Carménez",
            "S. Oliver Carménez (Virgo Nocturno)",
            "Oliver Carménez",
            "Oliver Carmenez",
            "Oliver Carmenez (Virgo Nocturno)",
            "Samuel Oliver",
            "SAMUEL OLIVER",
            "OLIVER CARMENEZ (Virgo Nocturno)",
        ],

        fields: [
            "ECONOMÍA POLÍTICA DE LOS DATOS",
            "TECNOLOGÍA Y SISTEMAS COMPLEJOS",
            "TRAYECTORIA DEL CAPITALISMO",
            "ACELERACIONISMO Y COLAPSOLOGÍA",
            "ECONOMÍA ECOLÓGICA Y ECOLOGÍA POLÍTICA",
        ],

        professional:
            "Editor de Crítica Acelerada. Ingeniero químico y economista radicado en México. Su trabajo cruza la crítica del valor, la economía política de los datos, la cibernética y el materialismo maquínico para examinar el desgaste estructural del capital y la técnica en el siglo XXI, fuera de la denuncia moral y la consigna política.",



        parallel: {
            title: "CRÍTICA ACELERADA",
            description:
                "En sus ratos libres se entrega a la escritura experimental, un cruce de neobarroco, dieselpunk y cyberpunk donde la disociación encuentra su forma.",
        },
    },

    {
        slug: "diego-gimenez-vila",

        name: "DAGA",
        role: "Nodo de exégesis",
        status: "ACTIVO",
        location: "VALENCIA · ESPAÑA",

        aliases: [
            "DAGA",
            "Daga",
            "Diego Giménez Vila",
            "Diego Giménez Vila (Daga)",
            "DIEGO GIMÉNEZ VILA (DAGA)",
        ],

        youtube: {
            handle: "in-dagando",
            label: "INDAGANDO",
            url: "https://www.youtube.com/@in-dagando",
        },

        fields: [
            "FILOSOFÍA DE LA TECNOLOGÍA",
            "CIBERNÉTICA",
            "CAPITALISMO",
            "ECONOMÍA",
            "SISTEMAS COMPLEJOS",
            "ONTOLOGÍA",
        ],

        professional:
            "DAGA es doctorando en Filosofía por la Universidad de Valencia, España. Es creador del canal de YouTube Indagando, un espacio en el que comparte análisis, reflexiones y comentarios sobre las lecturas que acompañan su proceso de formación e investigación. Su trabajo se caracteriza por una defensa del eclecticismo y la libertad de pensamiento, entendidos como herramientas fundamentales frente al dogmatismo y como vías para una búsqueda abierta de sentido.",

        parallel: {
            title: "INDAGANDO",
            description:
                "Proyecto audiovisual de investigación, conversación y experimentación filosófica.",
        },
    },
];

export const getNodeBySlug = (slug: string) =>
    nodes.find((node) => node.slug === slug);