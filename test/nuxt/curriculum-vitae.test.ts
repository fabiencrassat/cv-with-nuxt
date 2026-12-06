import { expect, it } from 'vitest';
import CurriculumVitae, { Tools } from '../../app/lib/curriculumVitae';

it('localizes nested experience values from their nearest translation fields', () => {
  const curriculum = new CurriculumVitae('en');

  expect(curriculum.getLastJob())
    .toBe('Senior Software & AI Engineer\nDeveloper Productivity | Product Engineering | Innovation');
  expect(curriculum.getPresentation()).toBe(
    'Senior Software & AI Engineer with 20 years of experience across software development, architecture, DevOps and technical leadership.\n'
    + 'Passionate about building innovative products, automation and developer experience, I design and develop solutions that improve user experience and engineering productivity, leveraging agentic AI and modern software engineering practices.\n'
    + 'My combined background in software engineering and technical coaching enables me to contribute across the entire product development lifecycle, from rapid experimentation to production, while fostering knowledge sharing and technical excellence.',
  );

  const experiences = curriculum.getExperiences();
  const experience = experiences.ReacteevBPSSCraftCoach as {
    tags: string[];
    achievements: { title: string; details: string[] }[];
    impacts: { metric: string; description: string }[];
  };

  expect(experience.tags).toEqual([
    'Methods & training',
    'Agile transformation',
    'Strategy & OKRs',
  ]);
  expect(experience.achievements[0]!.title)
    .toBe('Increased interaction between colleagues in Paris, Chennai (India) and Lisbon (Portugal)');
  expect(experience.achievements[0]!.details[0])
    .toBe('Stronger collaboration through daily exchanges');
  expect(experience.impacts[0]).toEqual({
    metric: '2 business areas',
    description: 'Facilitated their Agile@Scale transformation to improve effectiveness and innovation.',
  });

  const reacteevCloud = experiences.ReacteevDevOpsKubernetes as {
    version: string;
    date: string;
    job: string;
    summary: string;
    tags: string[];
    duration: string;
    achievements: { title: string; details: string[] }[];
    impacts: { metric: string; description: string }[];
  };
  expect(reacteevCloud.version).toBe('V2');
  expect(reacteevCloud.date).toBe('2017 - 2025');
  expect(reacteevCloud.job).toBe('Cloud Operations Manager');
  expect(reacteevCloud.summary).toContain('Scaleway');
  expect(reacteevCloud.tags).toEqual([
    'Kubernetes/Helm/Docker',
    'Infrastructure as Code',
    'GitLab CI/CD',
    'Observability',
  ]);
  expect(reacteevCloud.duration).toBe('8 years');
  expect(reacteevCloud.achievements[2]!.title).toBe('Strengthened monitoring and observability');
  expect(reacteevCloud.impacts).toEqual([
    {
      metric: '100%',
      description: 'Deployments, updates and monitoring automated through CI/CD, Helm and AI agents',
    },
    {
      metric: '3 key pillars',
      description: 'Security (Traefik + M365), observability (Grafana) and scalable architecture (microservices)',
    },
    {
      metric: '≈ 30',
      description: 'Kubernetes namespaces administered at Reacteev',
    },
  ]);

  const frenchExperiences = new CurriculumVitae('fr').getExperiences();
  expect(new CurriculumVitae('fr').getLastJob())
    .toBe('Ingénieur logiciel senior & IA\nProductivité des développeurs | Ingénierie produit | Innovation');
  expect(new CurriculumVitae('fr').getPresentation()).toBe(
    'Ingénieur logiciel senior avec 20 ans d\'expérience, combinant développement, architecture logicielle, DevOps et leadership technique.\n'
    + 'Passionné par la création de produits, l\'innovation et l\'automatisation, je conçois et développe des solutions qui améliorent l\'expérience utilisateur et la productivité des équipes d\'ingénierie, notamment grâce à l\'intelligence artificielle agentique.\n'
    + 'Ma double expérience d\'ingénieur et de coach technique me permet d\'intervenir sur l\'ensemble du cycle de création d\'un produit, de l\'expérimentation à son industrialisation, tout en favorisant la transmission des connaissances et la collaboration.',
  );
  const reacteevCloudFrench = frenchExperiences.ReacteevDevOpsKubernetes as {
    impacts: { metric: string; description: string }[];
  };
  expect(reacteevCloudFrench.impacts[2]).toEqual({
    metric: '≈ 30',
    description: 'Namespaces Kubernetes administrés chez Reacteev',
  });

  const reacteevIaAutomation = experiences.ReacteevIaAutomation as {
    version: string;
    summary: string;
    duration: string;
    achievements: { title: string; details: string[] }[];
    impacts: { metric: string; description: string }[];
  };
  expect(reacteevIaAutomation.version).toBe('V2');
  expect(reacteevIaAutomation.duration).toBe('18 months');
  expect(reacteevIaAutomation.summary).toContain('AI-powered automation');
  expect(reacteevIaAutomation.achievements).toHaveLength(2);
  expect(reacteevIaAutomation.achievements[0]!.details[0])
    .toContain('AI analysis of PDF or Word CVs');
  expect(reacteevIaAutomation.impacts).toEqual([
    {
      metric: '90%',
      description: 'Time to produce an AI-generated skills dossier. From 2-3 hours down to 15 minutes.',
    },
  ]);
  const frenchExperiencesForIaAutomation = new CurriculumVitae('fr').getExperiences();
  const reacteevIaAutomationFrench = frenchExperiencesForIaAutomation.ReacteevIaAutomation as {
    duration: string;
    impacts: { metric: string; description: string }[];
  };
  expect(reacteevIaAutomationFrench.duration).toBe('18 mois');
  expect(reacteevIaAutomationFrench.impacts[0]).toEqual({
    metric: '90\u00A0%',
    description: 'Temps de production d’un dossier de compétences grâce à l’IA. De 2-3 heures à 15 minutes.',
  });

  const reacteevBnppRiskIaDev = experiences.ReacteevBnppRiskIADev as {
    version: string;
    client: string;
    achievements: { title: string; details: string[] }[];
    impacts: { metric: string; description: string }[];
  };
  expect(reacteevBnppRiskIaDev.version).toBe('V2');
  expect(reacteevBnppRiskIaDev.client).toBe('BNPP Risk');
  expect(reacteevBnppRiskIaDev.achievements[0]!.details[0])
    .toContain('Jython/Python 2 and Java to Python 3.11');
  expect(reacteevBnppRiskIaDev.impacts).toEqual([
    {
      metric: '2.5M',
      description: 'Lines of code involved in an AI migration project',
    },
  ]);
  const frenchExperiencesForBnppRisk = new CurriculumVitae('fr').getExperiences();
  const reacteevBnppRiskIaDevFrench = frenchExperiencesForBnppRisk.ReacteevBnppRiskIADev as {
    impacts: { metric: string; description: string }[];
  };
  expect(reacteevBnppRiskIaDevFrench.impacts[0]).toEqual({
    metric: '2,5 M',
    description: 'Lignes de code concernées par un projet de migration IA',
  });

  const bnppRisk = experiences.ReacteevBnppRiskCoach as {
    version: string;
    client: string;
    tags: string[];
    duration: string;
    achievements: { title: string; details: string[] }[];
    impacts: { metric: string; description: string }[];
  };
  expect(bnppRisk.version).toBe('V2');
  expect(bnppRisk.client).toBe('BNPP Risk');
  expect(bnppRisk.tags).toEqual([
    'Agile at scale',
    'CoE implementation',
    'Team coaching',
  ]);
  expect(bnppRisk.duration).toBe('3 months');
  expect(bnppRisk.achievements[0]!.details).toContain(
    'Defined KPIs to measure the effectiveness of the services provided',
  );
  expect(bnppRisk.impacts).toEqual([
    {
      metric: '4 sites',
      description: 'International sites supported and coached',
    },
    {
      metric: '300 participants',
      description: 'Participants in the BNPP Risk Agile@Scale community',
    },
  ]);

  const cardifLux = experiences.ReacteevCardifLuxUlysseCoachTech as {
    version: string;
    client: string;
    job: string;
    summary: string;
    tags: string[];
    duration: string;
    achievements: { title: string; details: string[] }[];
    impacts: { metric: string; description: string }[];
  };
  expect(cardifLux.version).toBe('V2');
  expect(cardifLux.client).toBe('CARDIF LUX VIE');
  expect(cardifLux.job).toBe('Project Management Auditor');
  expect(cardifLux.summary).toContain('strategic project management');
  expect(cardifLux.tags).toEqual(['Audit', 'Project management', 'Strategy']);
  expect(cardifLux.duration).toBe('3 months');
  expect(cardifLux.achievements[0]!.title).toBe('Assessment and diagnosis');
  expect(cardifLux.achievements[2]!.details[1])
    .toBe('Strengthened quality governance practices.');
  expect(cardifLux.impacts).toEqual([
    {
      metric: 'Alignment',
      description: 'Strategic alignment across the organisation, reducing identified friction points',
    },
    {
      metric: 'Satisfaction',
      description: 'Stakeholder satisfaction through greater transparency and high-quality deliverables',
    },
  ]);

  const louboutin = experiences.ReacteevLouboutin as {
    version: string;
    client: string;
    job: string;
    summary: string;
    tags: string[];
    duration: string;
    achievements: { title: string; details: string[] }[];
    impacts: { metric: string; description: string }[];
  };
  expect(louboutin.version).toBe('V2');
  expect(louboutin.client).toBe('LOUBOUTIN');
  expect(louboutin.job).toBe('Senior Scrum Master SAFe');
  expect(louboutin.summary).toContain('self-organisation');
  expect(louboutin.tags).toEqual(['SAFe', 'Kanban, Scrum', 'Team coaching']);
  expect(louboutin.duration).toBe('13 months');
  expect(louboutin.achievements[0]!.details).toContain(
    'Introduced the Scrum framework and trained the team to write INVEST user stories',
  );
  expect(louboutin.impacts).toEqual([
    {
      metric: '4',
      description: 'Program Increments facilitated with the team',
    },
    {
      metric: '+100%',
      description: 'more Story Points in the development team’s velocity',
    },
  ]);

  const societeGenerale = experiences.ReacteevSocieteGeneral as {
    version: string;
    client: string;
    job: string;
    summary: string;
    tags: string[];
    duration: string;
    achievements: { title: string; details: string[] }[];
    testimonials: { person: string; position: string; quote: string }[];
  };
  expect(societeGenerale.version).toBe('V2');
  expect(societeGenerale.client).toBe('SOCIÉTÉ GÉNÉRALE');
  expect(societeGenerale.job).toBe('GTS Agile Coach');
  expect(societeGenerale.summary).toContain('three functional teams');
  expect(societeGenerale.tags).toEqual(['Methods, training', 'Team coaching', 'SAFe']);
  expect(societeGenerale.duration).toBe('3 months');
  expect(societeGenerale.achievements[0]!.details).toContain(
    'Joined the team for its first PI Planning',
  );
  expect(societeGenerale.testimonials[0]).toEqual({
    person: 'Lamine B.',
    position: 'Software Engineer, DBaaS GTS/PAS/DVF',
    quote: '“Fabien is an excellent coach with a holistic view of how a team works. He brings valuable experience across a range of topics and can guide the team through engaging challenges that deepen its thinking.”',
  });

  const enablon = experiences.Enablon as {
    version: string;
    client: string;
    job: string;
    duration: string;
    achievements: { title: string; details: string[] }[];
    impacts: { metric: string; description: string }[];
  };
  expect(enablon.version).toBe('V2');
  expect(enablon.client).toBe('ENABLON');
  expect(enablon.job).toBe('Senior Scrum Master/Tech Lead');
  expect(enablon.duration).toBe('8 years');
  expect(enablon.achievements[1]!.details[0])
    .toContain('Git-like source control system');
  expect(enablon.impacts).toEqual([
    {
      metric: '+40',
      description: 'Members of distributed teams coordinated',
    },
    {
      metric: 'Excellence',
      description: 'Technical excellence & customer satisfaction',
    },
  ]);

  const pmi = experiences.ReacteevPhilippeMorisInternational as {
    version: string;
    client: string;
    job: string;
    summary: string;
    tags: string[];
    duration: string;
    achievements: { title: string; details: string[] }[];
    testimonials: { person: string; position: string; quote: string }[];
  };
  expect(pmi.version).toBe('V2');
  expect(pmi.client).toBe('PHILIP MORRIS INTERNATIONAL');
  expect(pmi.job).toBe('Lean Innovation Coach');
  expect(pmi.summary).toContain('3 business teams');
  expect(pmi.tags).toEqual(['Lean', 'Innovation', 'Strategy & Product']);
  expect(pmi.duration).toBe('3 months');
  expect(pmi.achievements[0]!.title).toBe('Implemented the Lean Innovation methodology');
  expect(pmi.testimonials[0]).toEqual({
    person: 'Virginie A.',
    position: 'Senior Project Manager, Market Research',
    quote: '“Fabien took his consulting mission with our team at heart, opening up new perspectives for us and guiding us on the path to this new, lean way of working.”',
  });

  const groupeRenault = experiences.ReacteevGroupeRenault as {
    version: string;
    client: string;
    job: string;
    summary: string;
    tags: string[];
    duration: string;
    achievements: { title: string; details: string[] }[];
    impacts: { metric: string; description: string }[];
  };
  expect(groupeRenault.version).toBe('V2');
  expect(groupeRenault.client).toBe('GROUPE RENAULT');
  expect(groupeRenault.job).toBe('Lean Coach');
  expect(groupeRenault.summary).toContain('customer purchase journey');
  expect(groupeRenault.tags).toEqual(['Lean', 'Innovation', 'Customer journeys']);
  expect(groupeRenault.duration).toBe('4 months');
  expect(groupeRenault.achievements[0]!.title).toBe('Process diagnosis and improvement');
  expect(groupeRenault.impacts).toEqual([
    {
      metric: '+15%',
      description: 'Customer satisfaction measured through post-purchase surveys',
    },
    {
      metric: '20%',
      description: 'Reduction in customer journey time',
    },
  ]);

  const thales = experiences.ReacteevThales as {
    client: string;
    tags: string[];
    duration: string;
    achievements: { title: string; details: string[] }[];
    testimonials: { person: string; position: string; quote: string }[];
  };
  expect(thales.client).toBe('THALES Global Services');
  expect(thales.tags).toEqual(['Scrum', 'PaaS', 'Agile implementation']);
  expect(thales.duration).toBe('6 months');
  expect(thales.achievements[0]!.title)
    .toBe('Implemented the IT department transformation');
  expect(thales.achievements[1]!.details[1])
    .toBe('Created a CI/CD pipeline with Cloud Foundry, Kubernetes, Rancher, Jenkins and VMWare');
  expect(thales.testimonials[0]).toEqual({
    person: 'Mehdi M.',
    position: 'IS/IT Solution Architect',
    quote: '“Fabien joined the transformation project at a critical stage to support us in implementing the Agile methodology. He quickly understood our internal processes and constraints and adapted his approach to the Group’s requirements.”',
  });

  const renaultDigital = experiences.ReacteevRenaultDigital as {
    client: string;
    tags: string[];
    duration: string;
    achievements: { title: string; details: string[] }[];
    testimonials: { person: string; position: string; quote: string }[];
  };
  expect(renaultDigital.client).toBe('RENAULT Digital');
  expect(renaultDigital.tags).toEqual([
    'Big Data, API, Web',
    'Kanban, Scrum',
    'Jenkins/GitLab CI/CD',
  ]);
  expect(renaultDigital.duration).toBe('18 months');
  expect(renaultDigital.achievements[0]!.title)
    .toBe('Coached 4 teams working with Big Data and Web technologies');
  expect(renaultDigital.achievements[1]!.details[1])
    .toBe('Reduced time to production by 50%');
  expect(renaultDigital.testimonials[0]).toEqual({
    person: 'Erwan D.',
    position: 'Product Owner, Enrichment Office',
    quote: '“Fabien supported us effectively throughout our product work. He adapts to the situation and approaches topics with openness and strong listening skills. His experience as a developer gives him credibility, and his advice is carefully considered.”',
  });
});

it('returns localized skill groups with the requested competencies', () => {
  const englishSkills = new CurriculumVitae('en').getSkills();
  const frenchSkills = new CurriculumVitae('fr').getSkills();

  expect(Object.values(englishSkills).map(group => group.label)).toEqual(expect.arrayContaining([
    'Software Engineering',
    'Agentic AI & Automation',
    'DevOps, Cloud & Developer Experience',
    'Product & Innovation',
    'Technical Leadership',
    'Risk, Governance & Business Processes',
    'Software & Design Tools',
  ]));
  expect(Object.values(frenchSkills).map(group => group.label)).toEqual(expect.arrayContaining([
    'Ingénierie logicielle',
    'IA agentique et automatisation',
    'DevOps, Cloud et expérience développeur',
    'Produit et innovation',
    'Leadership technique',
    'Risques, gouvernance et processus métier',
    'Outils logiciels et de conception',
  ]));

  const allEnglishSkills = Object.values(englishSkills)
    .flatMap(group => group.items.map(skill => skill.label));
  expect(allEnglishSkills).toEqual(expect.arrayContaining([
    'Python',
    'TypeScript',
    'ReactJS',
    'Web Development',
    'Shell',
    'Software Architecture',
    'Java',
    'HTML',
    'CSS',
    'JavaScript',
    'Node.js',
    'Vue.js',
    'Enablon',
    'LangGraph',
    'LLM',
    'AI agents',
    'Cursor',
    'Claude Cowork',
    'Kubernetes',
    'Helm',
    'GitLab',
    'GitHub',
    'Git',
    'Jenkins',
    'CI/CD',
    'VS Code',
    'Lean Startup',
    'UX',
    'Prototyping',
    'Automation',
    'Product Ownership',
    'Product Strategy and Innovation',
    'Project Management and Delivery',
    'Pre-sales and Customer Relations',
    'Coaching',
    'Mentoring',
    'Training',
    'Craftsmanship',
    'Collaboration',
    'Coaching and transformation',
    'Training and Education',
    'Hierarchical Management',
    'Project Management and Delivery',
    'Software Solution Architecture',
    'Software Project Management',
    'Software Design',
    'Enterprise Software',
    'Agile',
    'Scrum',
    'Kanban',
    'C',
    'Database (Access, PL/SQL, Oracle)',
    'Visual Basic',
    'Assembler',
    'TeX',
    'MediaWiki',
    'Symfony 2',
    'Meteor',
    'jQuery',
    'Computer Networking',
    'Prolog',
    'Interpreters (Lex, Yacc)',
    'Word',
    'Excel',
    'PowerPoint',
    'Photoshop CS',
    'Maple',
    'MATLAB',
    'LabVIEW',
    'LabCVI',
    'Aphelion',
    'AutoCAD',
    'Quark',
    'Illustrator CS',
    'PSpice',
    'Microsoft Windows',
    'Risk Governance',
    'Internal and Continuous Control',
    'Audit',
    'Business Continuity Plans',
    'Action Plans',
    'Approval Processes',
    'Incident Management',
    'Delegation of Authorities and Signatures',
  ]));
  expect(Object.values(frenchSkills).flatMap(group => group.items.map(skill => skill.label)))
    .toEqual(expect.arrayContaining([
      'Développement Web',
      'Agents IA',
      'Prototypage',
      'Automatisation',
      'Mentorat',
      'Coaching et transformation',
      'Formation et pédagogie',
      'Gouvernance des risques',
      'Contrôle interne et permanent',
      'Plans de continuité d’activité',
      'Délégation des autorisations et des signatures',
    ]));
  expect(englishSkills.softwareEngineering?.items[0]).toEqual({ label: 'Python' });
});

it('covers localized, array, cross-reference and plain values', () => {
  const curriculum = new CurriculumVitae('fr');

  expect(Tools.localizeValue(curriculum, null, 'fr')).toBeNull();
  expect(Tools.localizeValue(curriculum, undefined, 'fr')).toBeUndefined();
  expect(Tools.localizeValue(curriculum, 'plain', 'fr')).toBe('plain');
  expect(Tools.localizeValue(curriculum, { fr: 'bonjour', en: 'hello' }, 'fr')).toBe('bonjour');
  expect(Tools.localizeValue(curriculum, [{ fr: 'un', en: 'one' }], 'fr')).toEqual(['un']);
  expect(Tools.localizeValue(curriculum, { label: 'unchanged' }, 'fr')).toEqual({
    label: 'unchanged',
  });
  expect(Tools.localizeValue(
    curriculum,
    { crossref: 'curriculumVitae.identity.myself.fullName' },
    'fr',
  )).toBe('Fabien Crassat');

  expect(Tools.getCrossRefValue(curriculum, { name: 'plain' }))
    .toEqual({ name: 'plain' });
  expect(Tools.getLangValue('plain', 'fr')).toBe('plain');
  expect(Tools.getLangValue({ fr: 'bonjour', en: 'hello' }, 'fr')).toBe('bonjour');
  expect(Tools.getLangValue({ fr: 'bonjour' } as { fr: string; en: string }, 'fr')).toBe('bonjour');
  expect(Tools.getLangValue({ en: 'hello' } as { fr: string; en: string }, 'en')).toBe('hello');
});
