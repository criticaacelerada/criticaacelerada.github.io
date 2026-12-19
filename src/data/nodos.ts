export type NodeProfile = {
    slug: string;
    code: string;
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
            "Investigador radicado en México, ingeniero químico y economista, actualmente cursa la Maestría en Ciencias Económicas. Es integrante del Laboratorio de Estudios sobre Empresas Transnacionales del Instituto de Investigaciones Económicas (IIEc) de la Universidad Nacional Autónoma de México (UNAM) y editor de Crítica Acelerada. Sus líneas de investigación abordan la colapsología, el aceleracionismo crítico, la economía política de los datos y el ecomarxismo, con especial atención a las transformaciones del capitalismo contemporáneo y a sus dimensiones tecnológicas, ecológicas y sociales.",



        parallel: {
            title: "CRÍTICA ACELERADA",
            description:
                "En sus ratos libres se entrega a la escritura experimental, un cruce de neobarroco, dieselpunk y cyberpunk donde la disociación encuentra su forma.",
        },
    },

    {
        slug: "diego-gimenez-vila",

        code: "CA / COLABORACIÓN",
        name: "DIEGO GIMÉNEZ VILA (DAGA)",
        role: "COLABORADOR",
        status: "ACTIVO",
        location: "VALENCIA · ESPAÑA",

        aliases: [
            "Diego Giménez Vila",
            "Daga",
            "DAGA",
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
            "Diego Giménez Vila (Daga) es doctorando en Filosofía por la Universidad de Valencia, España. Es creador del canal de YouTube Indagando, un espacio en el que comparte análisis, reflexiones y comentarios sobre las lecturas que acompañan su proceso de formación e investigación. Su trabajo se caracteriza por una defensa del eclecticismo y la libertad de pensamiento, entendidos como herramientas fundamentales frente al dogmatismo y como vías para una búsqueda abierta de sentido.",

        parallel: {
            title: "INDAGANDO",
            description:
                "Proyecto audiovisual de investigación, conversación y experimentación filosófica.",
        },
    },
];

export const getNodeBySlug = (slug: string) =>
    nodes.find((node) => node.slug === slug);