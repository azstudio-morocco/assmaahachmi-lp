export type Testimonial = {
  name: string;
  role: string;
  text: string;
  fullText: readonly string[];
  dir?: "rtl";
};

/** Original client quotes — French stays French, Arabic stays Arabic on all locales. */
export const testimonials: readonly Testimonial[] = [
  {
    name: "MADIHA.B",
    role: "de Casablanca, Maroc",
    text: "J'ai eu le privilège d'être accompagnée par Assmaa Hachmi à un moment clé de mon évolution professionnelle. Son coaching m'a permis de clarifier mes objectifs, de mieux identifier mes forces et de renforcer ma confiance en moi.",
    fullText: [
      "J'ai eu le privilège d'être accompagnée par Assmaa Hachmi à un moment clé de mon évolution professionnelle. Son coaching m'a permis de clarifier mes objectifs, de mieux identifier mes forces et de renforcer ma confiance en moi.",
      "L'un des moments les plus marquants de cet accompagnement a été la préparation de ma négociation salariale. Grâce à ses conseils stratégiques, sa capacité d'écoute et sa méthode, j'ai abordé cette étape avec sérénité et assurance. J'ai appris à valoriser mon parcours, mes compétences et ma contribution de manière convaincante, ce qui m'a permis d'obtenir une augmentation de salaire de 50 %.",
      "Au-delà de ce résultat, j'ai gagné en confiance, amélioré ma communication et développé une posture plus affirmée dans mon environnement professionnel. Chaque séance m'a apporté des outils concrets que j'utilise encore aujourd'hui.",
      "Assmaa allie professionnalisme, bienveillance et exigence. Son accompagnement est à la fois humain, personnalisé et résolument orienté vers des résultats concrets. Je la recommande sans hésitation à toute personne souhaitant évoluer dans sa carrière, préparer une évolution professionnelle ou apprendre à mieux valoriser son potentiel.",
    ],
  },
  {
    name: "Valérie",
    role: "Directrice, Abidjan (Côte d'Ivoire)",
    text: "J'ai eu la chance d'être accompagnée à distance par Assmaa Hachmi lors de ma prise de fonction à un poste de direction à Abidjan. Dès le début de cette nouvelle étape, son accompagnement a été un véritable levier pour réussir mon intégration et prendre mes fonctions avec sérénité.",
    fullText: [
      "J'ai eu la chance d'être accompagnée à distance par Assmaa Hachmi lors de ma prise de fonction à un poste de direction à Abidjan. Dès le début de cette nouvelle étape, son accompagnement a été un véritable levier pour réussir mon intégration et prendre mes fonctions avec sérénité.",
      "Grâce à son expertise, nous avons réalisé un profiling de mes collaborateurs et des membres de mon comité de direction. Cette analyse m'a permis de mieux comprendre les profils de chacun, d'adapter ma communication, d'anticiper certaines situations et d'instaurer rapidement des relations de travail efficaces et constructives.",
      "Assmaa m'a également aidée à optimiser ma gestion du temps et à structurer mes priorités. Les outils et méthodes qu'elle m'a transmis m'ont permis de gagner en efficacité, de mieux gérer mes responsabilités et de trouver un équilibre dans un environnement particulièrement exigeant.",
      "Son accompagnement est à la fois stratégique, humain et pragmatique. Même à distance, je me suis sentie soutenue, écoutée et guidée à chaque étape. Je recommande vivement Assmaa Hachmi à tout dirigeant ou manager qui souhaite réussir une prise de poste, renforcer son leadership et développer une organisation performante.",
    ],
  },
  {
    name: "Mehdi & Fadwa",
    role: "Couple de Casablanca, Maroc",
    dir: "rtl",
    text: "كنا نمر بفترة صعبة جدًا في حياتنا الزوجية، وكانت فكرة الطلاق هي الحل الوحيد الذي نراه أمامنا. في تلك المرحلة، بدأنا جلسات المرافقة مع أسماء الهاشمي، التي استطاعت بحيادها، وإنصاتها، وخبرتها أن تخلق مساحة آمنة للحوار بيننا.",
    fullText: [
      "كنا نمر بفترة صعبة جدًا في حياتنا الزوجية، وكانت فكرة الطلاق هي الحل الوحيد الذي نراه أمامنا. في تلك المرحلة، بدأنا جلسات المرافقة مع أسماء الهاشمي، التي استطاعت بحيادها، وإنصاتها، وخبرتها أن تخلق مساحة آمنة للحوار بيننا.",
      "ساعدتنا على فهم وجهة نظر كل واحد منا، وتحسين أسلوب التواصل، وتجاوز الكثير من سوء الفهم الذي تراكم مع مرور الوقت. كانت وسيطًا مهنيًا وإنسانيًا، ورافقتنا خطوة بخطوة لإعادة بناء الثقة بيننا.",
      "بفضل هذا العمل المشترك، استطعنا إعادة فتح باب الحوار، ومنح علاقتنا فرصة جديدة. تعلمنا كيف نصغي لبعضنا، وكيف نعبر عن احتياجاتنا باحترام، وكيف نتعامل مع الخلافات بطريقة أكثر نضجًا.",
      "نشكر أسماء الهاشمي على احترافيتها، وحكمتها، ودعمها المتواصل، وننصح كل زوجين يمران بمرحلة صعبة بالاستفادة من مرافقتها قبل اتخاذ أي قرار مصيري.",
    ],
  },
  {
    name: "Samia",
    role: "de Tanger, Maroc",
    dir: "rtl",
    text: "قبل أن أبدأ مرافقتي مع أسماء الهاشمي، كنت أشعر بأنني تائهة، مرهقة نفسيًا وجسديًا، وأعيش حالة من الضياع وعدم الوضوح. كنت أعرف أن شيئًا ما يجب أن يتغير، لكنني لم أكن أعرف من أين أبدأ.",
    fullText: [
      "قبل أن أبدأ مرافقتي مع أسماء الهاشمي، كنت أشعر بأنني تائهة، مرهقة نفسيًا وجسديًا، وأعيش حالة من الضياع وعدم الوضوح. كنت أعرف أن شيئًا ما يجب أن يتغير، لكنني لم أكن أعرف من أين أبدأ.",
      "خلال جلسات المرافقة، ساعدتني أسماء على فهم الأسباب الحقيقية وراء ما كنت أعيشه، وتحديد أولوياتي وأهدافي بطريقة واضحة وواقعية. عملنا معًا على وضع أهداف تدريجية تناسب حياتي، سواء على مستوى التغذية، أو ممارسة الرياضة، أو تبني عادات صحية وإيجابية.",
      "شيئًا فشيئًا، بدأت أستعيد طاقتي، وأشعر بالاتزان، وأصبح لدي وضوح أكبر في رؤيتي لحياتي. التغييرات لم تكن مؤقتة، بل أصبحت جزءًا من أسلوب حياتي اليومي.",
      "أشكر أسماء الهاشمي على احترافيتها، ودعمها المستمر، وقدرتها على مرافقتي بخطوات عملية أحدثت فرقًا حقيقيًا في حياتي. أنصح كل من يشعر بالضياع أو الإرهاق أو يحتاج إلى إعادة ترتيب حياته بأن يخوض هذه التجربة معها.",
    ],
  },
] as const;

export function testimonialDir(t: Testimonial): "ltr" | "rtl" {
  return t.dir ?? "ltr";
}
