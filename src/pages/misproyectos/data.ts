
export interface Proyecto {
  id: number;
  nomen: string;
  imago: string;
  quote: string;
  descriptione: string;
}

export const proyectos = [
  {
    id: 0,
    nomen: "Cómic",
    imago: "miniaturaComic.jpg",
     images: [
      '/imagines/proyectos/comcFinal.jpg',
      '/imagines/proyectos/entintadocómic.jpg',
      '/imagines/proyectos/procesoComic1.jpg',
      '/imagines/proyectos/procesoComic2.jpg',
      '/imagines/proyectos/procesoComic3.jpg',
      '/imagines/proyectos/comcFinal.jpg',
      '/imagines/proyectos/entintadocómic.jpg',
      '/imagines/proyectos/procesoComic1.jpg',
      '/imagines/proyectos/procesoComic2.jpg',
      '/imagines/proyectos/procesoComi.jpg'
    ],
    descriptione: "Para este proyecto hice un cómic acerca de una anécdota personal. Combiné la técnica analógica y la digital, haciendo así el entintado a mano y el color en digital. Durante el proceso aprendí a sintetizar y encontrar la mejor manera de representar situaciones, expresiones, movimiento, espacios y personajes."
  },

  {
    id: 1,
    nomen: "Ilustración narrativa",
    imago: "miniaturaCas.jpg",
     images: [
      '/imagines/proyectos/Cienaños1.jpg',
      '/imagines/proyectos/Cienaños2.jpg',
      '/imagines/proyectos/Cienaños3.jpg',
      '/imagines/proyectos/Cienaños4.jpg',
      '/imagines/proyectos/Cienaños5.jpg',
      '/imagines/proyectos/Cienaños6.jpg',
      '/imagines/proyectos/Cienaños7.jpg',
      '/imagines/proyectos/Cienaños8.jpg',
      '/imagines/proyectos/Cienaños9.jpg',
      '/imagines/proyectos/Cienaños10.jpg',
      '/imagines/proyectos/Cienaños11.jpg',
      '/imagines/proyectos/Cienaños1.jpg',
      '/imagines/proyectos/Cienaños2.jpg',
      '/imagines/proyectos/Cienaños3.jpg',
      '/imagines/proyectos/Cienaños4.jpg',
      '/imagines/proyectos/Cienaños5.jpg',
      '/imagines/proyectos/Cienaños6.jpg',
      '/imagines/proyectos/Cienaños7.jpg',
      '/imagines/proyectos/Cienaños8.jpg',
      '/imagines/proyectos/Cienaños9.jpg',
      '/imagines/proyectos/Cienaños10.jpg',
       '/imagines/proyectos/Cienaños11.jpg'
    ],
    quote: "Cuando te atrape, te sacaré los ojos y te los meteré en los pantalones para que puedas ver cómo te pateo, ¿de acuerdo? ¡A continuación usaré tu lengua para pintar mi barco!",
    descriptione: "Es un hombre áspero y malhumorado, generalmente malicioso y desagradable con la mayoría de los clientes que entran en su bar o en el Kwik e Mart."
  },
  
  {
    id: 2,
    nomen: "36 days of type",
    imago: "miniaturaLetras.jpg",
    images: [
      '/imagines/proyectos/Letras1.jpg',
      '/imagines/proyectos/Letras2.jpg',
      '/imagines/proyectos/Letras3.jpg',
      '/imagines/proyectos/Letras1.jpg',
      '/imagines/proyectos/Letras2.jpg',
      '/imagines/proyectos/Letras3.jpg'
    ],
    quote: "¿Recuerdas la ocasión cuando se comió mi pez dorado? Y mentiste y dijiste que nunca tuve un pez dorado. Entonces, ¿por qué tomé el cuenco, Bart? ¿Por qué tuve el cuenco?",
    descriptione: "El mejor amigo de Bart Simpson, y también es el hijo de Kirk y Luann Van Houten. Milhouse es algo torpe, exige comida basura, y suele recibir el repudio tanto de los adultos como de otros niños de la primaria, sin embargo es un compañero leal para Bart."
  },
  
  {
    id: 3,
    nomen: "Cartel teatral",
     images: [
      '/imagines/proyectos/Siete1.jpg',
      '/imagines/proyectos/Siete2.jpg',
      '/imagines/proyectos/Siete3.jpg',
      '/imagines/proyectos/Siete1.jpg',
      '/imagines/proyectos/Siete2.jpg',
      '/imagines/proyectos/Siete3.jpg'
     
    ],
    imago: "miniaturaSiete.jpg",
    quote: "¡Ah! El licor dulce alivia el dolor",
    descriptione: "Está asociado principalmente a la industria del entretenimiento, y usualmente se presenta como un actor en búsqueda de su próximo gran trabajo. Aparece comúnmente en escenas de introducción de películas o programas de TV, en los que habla de sus demostrados logros precedidos por ¿alguien se acuerda de mí en…?"
  },
  
  {
    id: 4, 
    nomen: "Maquetación artículo",
    imago: "Articulo1.jpg",
     images: [
      '/imagines/proyectos/Articulo1.jpg',
      '/imagines/proyectos/Articulo2.jpg',
      '/imagines/proyectos/Articulo3.jpg',
      '/imagines/proyectos/Articulo4.jpg',
      '/imagines/proyectos/Articulo1.jpg',
      '/imagines/proyectos/Articulo2.jpg',
      '/imagines/proyectos/Articulo3.jpg',
      '/imagines/proyectos/Articulo4.jpg',
      
     
    ],
    quote: "¡En teoría, el comunismo funciona! En teoria",
    descriptione: "Esposo de Marge Simpson y padre de tres hijos: Bart, Lisa y Maggie. Trabaja como auxiliar de mantenimiento en la planta de la fábrica nuclear de Springfield. Homer se caracteriza por ser perezoso, soñador, ocasionalmente torpe, amante de la cerveza."
  },
  
  {
    id: 5,
    nomen: "Diseño de packaging",
    imago: "miniaturaChocolate.jpg",
     images: [
      '/imagines/proyectos/Chocolate1.jpg',
      '/imagines/proyectos/Chocolate2.jpg',
      '/imagines/proyectos/Chocolate3.jpg',
      '/imagines/proyectos/Chocolate4.jpg',
      '/imagines/proyectos/Chocolate1.jpg',
      '/imagines/proyectos/Chocolate2.jpg',
      '/imagines/proyectos/Chocolate3.jpg',
      '/imagines/proyectos/Chocolate4.jpg',
     
    ],
    quote: "¿Inflamable significa inflamable? ¡Qué país!",
    descriptione: "Doctor ignorante y descuidado. Su verdadero nombre es Nick Riviera y se presenta como nacido en Cuba. Estudió medicina por correo en la Universidad de Costa Rica, título conseguido casi sin estudiar. Como médico, es incompetente, descuidado y más preocupado por salvar su propio pellejo que por tratar a sus pacientes con el cuidado y respeto que merecen"
  },

  {
    id: 6,
    nomen: "Ilustración personal",
    imago: "ilustracionMorada2.jpg",
     images: [
      '/imagines/proyectos/ilustracionMorada1.jpg',
      '/imagines/proyectos/ilustracionMorada2.jpg',
      '/imagines/proyectos/ilustracionMorada3.jpg',
      '/imagines/proyectos/ilustracionMorada1.jpg',
      '/imagines/proyectos/ilustracionMorada2.jpg',
      '/imagines/proyectos/ilustracionMorada3.jpg',
    ],
    quote: "¿Inflamable significa inflamable? ¡Qué país!",
    descriptione: "Doctor ignorante y descuidado. Su verdadero nombre es Nick Riviera y se presenta como nacido en Cuba. Estudió medicina por correo en la Universidad de Costa Rica, título conseguido casi sin estudiar. Como médico, es incompetente, descuidado y más preocupado por salvar su propio pellejo que por tratar a sus pacientes con el cuidado y respeto que merecen"
  }
];


