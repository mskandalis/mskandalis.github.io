export const researchDirections = [
	{
		index: 'R.01',
		kind: 'Research direction',
		title: 'Neurosymbolic NLI',
		description:
			'Combining large language models with computational linguistics and logical formalisms for semantic parsing and natural language reasoning.',
		status: 'Core focus',
	},
	{
		index: 'R.02',
		kind: 'Research direction',
		title: 'Contradiction detection',
		description:
			'Robust automatic detection of textual entailment and contradictions, with special attention to French-language resources.',
		status: 'Active research',
	},
	{
		index: 'R.03',
		kind: 'Research direction',
		title: 'High-stakes language AI',
		description:
			'Bringing formal methods, reliable data, and explainable AI together for consequential application domains.',
		status: 'Applied inquiry',
	},
];

export const publications = [
	{
		year: '2025',
		role: 'Conference proceedings',
		title:
			'Neurosymbolic AI for Natural Language Inference in French: combining LLMs and theorem provers for semantic parsing and natural language reasoning',
		authors: 'Maximos Skandalis, Lasha Abzianidze, Richard Moot, Christian Retoré, and Simon Robillard.',
		venue: 'Proceedings of the 16th International Conference on Computational Semantics, pages 252–263, Düsseldorf, Germany. Association for Computational Linguistics.',
		summary: 'LLMs and theorem provers for semantic parsing and natural language reasoning.',
		href: 'https://aclanthology.org/2025.iwcs-main.21',
		linkLabel: 'ACL Anthology',
		bibtexKey: 'neurosymbolic-2025',
	},
	{
		year: '2024',
		role: 'Conference proceedings',
		title:
			'New datasets for automatic detection of textual entailment and of contradictions between sentences in French',
		authors: 'Maximos Skandalis, Richard Moot, Christian Retoré, and Simon Robillard.',
		venue: 'Proceedings of the 2024 Joint International Conference on Computational Linguistics, Language Resources and Evaluation (LREC-COLING 2024), Turin, Italy. European Language Resources Association and International Committee on Computational Linguistics.',
		summary: 'French datasets for automatic textual entailment and contradiction detection.',
		href: 'https://aclanthology.org/2024.lrec-main.1065',
		linkLabel: 'ACL Anthology',
		bibtexKey: 'datasets-2024',
	},
	{
		year: '2023',
		role: 'Conference proceedings',
		title:
			'DACCORD: un jeu de données pour la Détection Automatique d’énonCés COntRaDictoires en français',
		authors: 'Maximos Skandalis, Richard Moot, and Simon Robillard.',
		venue: 'Actes de CORIA-TALN 2023. Actes de la 30e Conférence sur le Traitement Automatique des Langues Naturelles (TALN), volume 1: travaux de recherche originaux — articles longs, pages 285–297, Paris, France. ATALA.',
		summary: 'A French dataset for automatic detection of contradictory statements.',
		href: 'https://aclanthology.org/2023.jeptalnrecital-long.22',
		linkLabel: 'ACL Anthology',
		bibtexKey: 'daccord-2023',
	},
	{
		year: '2016',
		role: 'Conference proceedings',
		title: 'Aristotle and Plato’s Philosophy of Mathematics',
		authors: 'Maximos Skandalis et al.',
		venue: 'In K. Boudouris & A. Roth (eds.), The World Congress of Philosophy: The Philosophy of Aristotle (WCP 2016), vol. VI, pp. 254–264. Athens, Greece: Ionia Publications. ISBN: 978-960-7670-90-8.',
		summary: 'A contribution to the World Congress of Philosophy proceedings on Aristotle and Plato’s philosophy of mathematics.',
		href: 'https://hal.science/hal-04658183v1',
		linkLabel: 'HAL',
		bibtexKey: 'aristotle-2016',
	},
];

export const coAuthoredPublications = [
	{
		year: '2027',
		role: 'Co-author',
		title: 'Few-Shot Learning for Low-Resource Natural Language Inference for French',
		authors: 'Colin Dievart, Reda Ammari, Tala Aljibbaoui, Maximos Skandalis, and Michael Sioutis.',
		venue: 'In Daphne Teck Ching Lai, Yun Li Lee, Chattrakul Sombattheera, Sheela Ramanna, and Mengjun Hu (eds.), Multi-disciplinary Trends in Artificial Intelligence, MIWAI 2026, Proceedings, Part I, pages 104–118. Lecture Notes in Computer Science. Singapore: Springer Nature Singapore. ISBN 978-981-92-6513-8.',
		summary: 'Few-shot learning and parameter-efficient fine-tuning for low-resource natural language inference in French.',
		href: 'https://link.springer.com/chapter/10.1007/978-981-92-6513-8_9',
		linkLabel: 'Springer',
		bibtexKey: 'miwai-2027',
	},
	{
		year: '2026',
		role: 'Co-author',
		title: 'Evidence-Constrained NLI-Based Fact Verification with LLMs with Routed Knowledge-Graph Retrieval',
		authors: 'Tala Aljibbaoui, Maximos Skandalis, and Michael Sioutis.',
		venue: 'The Second Workshop on Graph-enhanced LLMs for trustwOrthy Web data management (GLOW’26), in ISWC 2026 Workshops Joint Proceedings, CEUR Workshop Proceedings, volume 4313, Bari, Italy, 25–26 October 2026.',
		summary: 'Evidence-constrained fact verification with LLMs and routed knowledge-graph retrieval.',
		href: 'https://ceur-ws.org/Vol-4313/glow-paper3.pdf',
		linkLabel: 'CEUR-WS',
		bibtexKey: 'glow-2026',
	},
	{
		year: '2026',
		role: 'Co-author',
		title:
			'Fine-tuning avec peu d’exemples et few-shot learning avec des LLMs pour les tâches d’inférence textuelle et de détection automatique de contradictions pour le français',
		authors: 'Colin Dievart, Reda Ammari, Tala Aljibbaoui, Maximos Skandalis, and Michael Sioutis.',
		venue: 'Université de Montpellier, 2026.',
		summary: 'Few-shot learning with LLMs for textual inference and automatic contradiction detection in French.',
		href: 'https://hal.science/hal-05649167',
		linkLabel: 'HAL',
		bibtexKey: 'few-shot-2026',
	},
	{
		year: '2026',
		role: 'Co-author',
		title: 'Global PIQA: Evaluating Commonsense Reasoning Across 100+ Languages and Cultures',
		authors:
			'Tyler A. Chang, Catherine Arnett, and Authors at the 5th Multilingual Representation Learning Workshop.',
		venue: 'arXiv:2510.24081. Submitted to NeurIPS 2026.',
		summary: 'A multilingual and multicultural evaluation of commonsense reasoning.',
		href: 'https://arxiv.org/abs/2510.24081',
		linkLabel: 'arXiv',
		bibtexKey: 'global-piqa-2026',
	},
];

export const education = [
	{
		year: 'PhD',
		level: 'Completed degree',
		title: 'PhD, Computer Science and AI',
		detail: 'LIRMM, CNRS & University of Montpellier, France. PhD awarded the European Doctorate label.',
		href: 'https://theses.fr/s355752',
		linkLabel: 'Thesis record',
		slidesHref: '/documents/PhD_defence_slides_Maximos_Skandalis.pdf',
	},
	{
		year: 'MSc',
		title: 'Mathematical Logic and Theoretical Computer Science',
		detail: 'Paris Cité University, France.',
	},
	{
		year: 'MA',
		title: 'History and Philosophy of Science',
		detail: 'École normale supérieure de Paris (ENS Ulm), France.',
	},
	{
		year: 'Ptychio',
		level: '4-year undergraduate degree',
		title: 'Classics and Linguistics',
		detail: 'Aristotle University of Thessaloniki, Greece.',
	},
];

export const seasonalSchools = [
	{
		period: '2025.12',
		title: '153rd IHEDN Youth Cycle',
		detail: '15–19 December 2025, Military School of Paris. First non-French EU citizen accepted; final grade: 20 out of 20.',
		href: 'https://ihedn.fr/wp-content/uploads/2026/01/Liste-auditeurs-153e-CJ.pdf',
		linkLabel: 'List of auditors',
	},
	{
		period: '2025.03',
		title: '2nd ELLIS Winter School on Foundation Models (FoMo 2025)',
		detail: '18–21 March 2025, Amsterdam, the Netherlands.',
	},
	{
		period: '2021.07–08',
		title: '32nd European Summer School in Logic, Language and Information (ESSLLI)',
		detail: '26 July–13 August 2021, online.',
	},
];

export const honoursAwardsScholarships = [
	{
		period: '2025',
		title: 'Erasmus+ Scholarship',
		detail: 'Mobility Grant for a research stay at Utrecht University, the Netherlands.',
	},
	{
		period: '2022-2025',
		title: 'PhD fellowship, Defence Innovation Agency (AID)',
		detail: 'Fellowship from the Defence Innovation Agency of the General Directorate of Armament (DGA), French Ministry of the Armed Forces; one of the three most prestigious national PhD scholarships.',
	},
	{
		period: '2022-2025',
		title: 'PhD fellowship, Cybersecurity Institute of Occitanie (ICO)',
		detail: 'Doctoral fellowship.',
	},
	{
		period: '2018-2019',
		title: 'Scholarship of the French Government (BGF)',
		detail: 'Awarded during study for the first Master’s degree.',
	},
	{
		period: '2015',
		title: 'FFRM 2015 participation stipend',
		detail: 'Stipend for conference participation.',
	},
];

export const researchPresentations = [
	{
		date: '2025.12.05',
		format: 'Oral presentation',
		title: 'Apprentissage profond et méthodes formelles pour la détection automatique d’énoncés contradictoires',
		detail: 'Application à la détection de désinformations. 2025 Annual Scientific Day of the ICO Key Challenge, Toulouse, France. Cybersecurity Institute of Occitanie.',
		href: 'https://www.ico-occitanie.fr/wp-content/uploads/2025/07/Programme-Journee-ICO-2025-C.pdf#page=6',
		linkLabel: 'Event programme',
	},
	{
		date: '2025.11.17',
		format: 'Oral presentation',
		title: 'Qualité des données et approches neurosymboliques pour les tâches d’inférence textuelle et de détection automatique de contradictions',
		detail: 'First Thematic Workshop of the RECAST working group, ENS Paris, France.',
		href: 'https://gt-recast.github.io/events/2025-11-17.html',
		linkLabel: 'Event programme',
	},
	{
		date: '2025.06.06',
		format: 'Poster presentation',
		title: 'Hybrid AI with LLMs and Theorem Provers for Semantic Parsing and Natural Language Inference for French',
		detail: 'Young Researchers’ Day of the MIPS Cluster, in coordination with Doctoral School I2S, Montpellier, France.',
	},
	{
		date: '2025.03.20',
		format: 'Poster presentation',
		title: 'Hybrid AI with LLMs and Theorem Provers for Semantic Parsing and Natural Language Inference for French',
		detail: 'ELLIS Winter School on Foundation Models (FoMo 2025), Amsterdam, the Netherlands. ELLIS Unit Amsterdam, University of Amsterdam.',
		href: 'https://hal.science/hal-05002405v1',
		linkLabel: 'HAL',
		bibtexKey: 'fomo-2025',
	},
	{
		date: '2024.07.12',
		format: 'Oral presentation',
		title: 'Détection des désinformations et détection automatique d’inférences textuelles et de contradictions: nouveaux jeux de données pour le français et l’intérêt des approches hybrides et logiques',
		detail: '2024 Annual Scientific Day of the ICO Key Challenge, Montpellier, France. Cybersecurity Institute of Occitanie.',
		href: 'https://www.ico-occitanie.fr/wp-content/uploads/2024/06/Journee-ICO-12-juillet-2024-Maximos-Skandalis.pdf',
		linkLabel: 'Slides',
	},
	{
		date: '2024.06.21',
		format: 'Poster presentation',
		title: 'New Datasets for Automatic Detection of Textual Entailment and of Contradictions between Sentences in French',
		detail: 'Young Researchers’ Day of the MIPS Cluster, in coordination with Doctoral School I2S, Montpellier, France.',
	},
	{
		date: '2023.11.13',
		format: 'Oral presentation',
		title: 'Apprentissage profond et méthodes formelles pour la détection automatique d’énoncés contradictoires',
		detail: 'Application à la détection de désinformations. Journée sur la recherche en Traitement Automatique des Langues pour la Défense, Bruz-Rennes, France. DGA Maîtrise de l’Information.',
	},
	{
		date: '2015.10.07–10',
		format: 'Poster presentation',
		title: 'Animals’ Consciousness and Human Self-Consciousness',
		detail: 'FENS Featured Regional Meeting 2015, Thessaloniki, Greece.',
		href: 'https://doi.org/10.14293/P2199-8442.1.SOP-LIFE.PCZST5.v1',
		linkLabel: 'DOI',
	},
];

export const publicOutreach = [
	{
		date: '2026.01.23',
		title: 'Representation of Doctoral School 166: Information, Structures and Systems (I2S)',
		detail: 'Testimonials by doctoral students from the seven Doctoral Schools associated with the Doctoral College. Welcome Day for PhD Candidates, Doctoral College of the University of Montpellier.',
	},
	{
		date: '2024.05.28',
		title: 'Cordées de la Réussite',
		titleLanguage: 'fr',
		detail: 'Hosted two first-year high school students interested in computer science at LIRMM as part of this University of Montpellier programme. Activities included a tour of the facilities and presentations of academic programmes and research projects.',
	},
	{
		date: '2024.01.19',
		title: 'Representation of Doctoral School 166: Information, Structures and Systems (I2S)',
		detail: 'Testimonials by doctoral students from the seven Doctoral Schools associated with the Doctoral College. Welcome Day for PhD Candidates, Doctoral College of the University of Montpellier.',
	},
];

export const researchProfiles = [
	{
		label: 'Google Scholar',
		href: 'https://scholar.google.gr/citations?user=QeKFlyQAAAAJ',
		logoSrc: 'https://scholar.google.gr/favicon.ico',
		logoAlt: 'Google Scholar mark',
	},
	{
		label: 'ACL Anthology',
		href: 'https://aclanthology.org/people/maximos-skandalis',
		logoSrc: 'https://aclanthology.org/aclicon.ico',
		logoAlt: 'ACL Anthology mark',
	},
	{
		label: 'HAL',
		href: 'https://hal.science/search/index/q/*/authIdHal_s/maximos-skandalis',
		logoSrc: 'https://hal.science/favicon.ico',
		logoAlt: 'HAL mark',
	},
	{
		label: 'DBLP',
		href: 'https://dblp.org/pid/372/2359.html',
		logoSrc: 'https://dblp.org/img/dblp.icon.192x192.png',
		logoAlt: 'DBLP mark',
	},
	{
		label: 'Semantic Scholar',
		href: 'https://www.semanticscholar.org/author/Maximos-Skandalis/2257975631',
		logoSrc: 'https://cdn.semanticscholar.org/6ff0b6e01240bdce/img/favicon-196x196.png',
		logoAlt: 'Semantic Scholar mark',
	},
	{
		label: 'arXiv',
		href: 'https://arxiv.org/a/skandalis_m_1',
		logoSrc: 'https://arxiv.org/favicon.ico',
		logoAlt: 'arXiv mark',
	},
];

export const researchRepositories = [
	{
		label: 'Hugging Face',
		href: 'https://huggingface.co/maximoss',
		logoSrc: 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg',
		logoAlt: 'Hugging Face mark',
	},
	{
		label: 'GitHub',
		href: 'https://github.com/mskandalis',
		logoSrc: 'https://github.githubassets.com/favicons/favicon.svg',
		logoAlt: 'GitHub mark',
	},
];

export const teachingGroups = [
	{
		label: 'Lectures',
		frenchLabel: 'Cours magistraux',
		assignments: [
			{
				year: '2025-2026',
				title: 'Logic for AI and Software Engineering',
				programme: 'Master 1 Computer Science',
				hours: '4.5 h',
				institution: 'Department of Computer Science, Faculty of Sciences, University of Montpellier.',
			},
			{
				year: '2024-2025',
				title: 'Formal Languages, Automata, and Regular Expressions',
				programme: '4th Year Computer Engineering',
				hours: '5 h',
				institution: 'DevOps Department, Polytech Montpellier.',
			},
			{
				year: '2023-2024',
				title: 'Object-Oriented Design & Programming 1',
				programme: '3rd Year Computer Engineering',
				hours: '7.5 h',
				institution: 'Department of Computer Science & Management, Polytech Montpellier.',
			},
		],
	},
	{
		label: 'Tutorials',
		frenchLabel: 'Travaux dirigés',
		assignments: [
			{
				year: '2025-2026',
				title: 'Programming in C',
				programme: 'L1 Mathematics / Dual L1 Computer Science & Mathematics',
				hours: '37.5 h',
				institution: 'Department of Computer Science, Faculty of Sciences, University of Montpellier.',
			},
			{
				year: '2025-2026',
				title: 'Event-Driven Programming',
				programme: 'L1 Computer Science CMI',
				hours: '30 h',
				institution: 'Department of Computer Science, Faculty of Sciences, University of Montpellier.',
			},
			{
				year: '2025-2026',
				title: 'Software Engineering Workshops',
				programme: 'L3 Computer Science / Dual L3 Computer Science & Mathematics',
				hours: '33 h',
				institution: 'Department of Computer Science, Faculty of Sciences, University of Montpellier.',
			},
			{
				year: '2025-2026',
				title: 'Web Programming',
				programme: 'L2 Computer Science',
				hours: '21 h',
				institution: 'Department of Computer Science, Faculty of Sciences, University of Montpellier.',
			},
			{
				year: '2025-2026',
				title: 'Functional Programming',
				programme: 'L1 Computer Science',
				hours: '30 h',
				institution: 'Department of Computer Science, Faculty of Sciences, University of Montpellier.',
			},
			{
				year: '2024-2025',
				title: 'Formal Languages, Automata, and Regular Expressions',
				programme: '3rd Year Computer Engineering',
				hours: '6 h',
				institution: 'Department of Computer Science & Management, Polytech Montpellier.',
			},
			{
				year: '2024-2025',
				title: 'Formal Languages, Automata, and Regular Expressions',
				programme: '4th and 5th Year Computer Engineering',
				hours: '19.5 h',
				institution: 'DevOps Department, Polytech Montpellier.',
			},
			{
				year: '2023-2024',
				title: 'Object-Oriented Design & Programming 1',
				programme: '3rd Year Computer Engineering',
				hours: '6 h',
				institution: 'Department of Computer Science & Management, Polytech Montpellier.',
			},
			{
				year: '2023-2024',
				title: 'Formal Languages, Automata, and Regular Expressions',
				programme: '3rd Year Computer Engineering',
				hours: '9 h',
				institution: 'Department of Computer Science & Management, Polytech Montpellier.',
			},
		],
	},
	{
		label: 'Practical sessions',
		frenchLabel: 'Travaux pratiques',
		assignments: [
			{
				year: '2025-2026',
				title: 'Algorithmics PeiP',
				programme: 'L1',
				hours: '15 h',
				institution: 'Polytech Montpellier.',
			},
			{
				year: '2024-2025',
				title: 'Use of Computer Systems PeiP',
				programme: 'L1',
				hours: '13.5 h',
				institution: 'Polytech Montpellier.',
			},
			{
				year: '2023-2024',
				title: 'Algorithmics PeiP',
				programme: 'L1',
				hours: '7.5 h',
				institution: 'Polytech Montpellier.',
			},
			{
				year: '2023-2024',
				title: 'Algorithmics 1 (Python)',
				programme: 'L1 Mathematics',
				hours: '15 h',
				institution: 'Department of Computer Science, Faculty of Sciences, University of Montpellier.',
			},
		],
	},
];

export const supervisionProjects = [
	{
		year: '2025-2026',
		title: 'M1 internship: GraphRAG for NLI-based fact-checking with LLMs',
		detail: 'Research internship supervision.',
	},
	{
		year: '2025-2026',
		title: 'M1 TER: Few-shot learning for natural language inference in French',
		detail: 'Research project supervision. My interns received the highest mark of the year in their Master’s programme for the internship.',
	},
	{
		year: '2025-2026',
		title: 'M1 CMI TER: Spatio-temporal reasoning capabilities of large language models',
		detail: 'Co-supervision of a research project on assessing LLM reasoning capabilities.',
	},
	{
		year: '2024-2025',
		title: 'M1 TER: Few-shot learning for natural language inference in French',
		detail: 'Research project supervision.',
	},
	{
		year: '2023-2024',
		title: 'L3 internship: Few-shot learning for natural language inference in French',
		detail: 'Internship project supervision.',
	},
];

export const responsibilityItems = [
	{
		period: 'Doctoral research',
		category: 'Research',
		title: 'Doctoral researcher in artificial intelligence',
		detail:
			'Conducted doctoral research at LIRMM, CNRS & University of Montpellier on neurosymbolic natural language inference and contradiction detection.',
	},
	{
		period: '2023-2026',
		category: 'Teaching',
		title: 'University teaching',
		detail:
			'272 teaching hours across lectures, tutorials, and practical sessions at the Faculty of Sciences and Polytech Montpellier.',
		href: '/teaching/',
		linkLabel: 'Teaching record',
	},
	{
		period: '2023-2026',
		category: 'Supervision',
		title: 'Student research supervision',
		detail:
			'Supervising and co-supervising M1 internships, M1 research projects, and an L3 internship in natural language inference and LLM reasoning.',
		href: '/teaching/#supervision',
		linkLabel: 'Supervision record',
	},
	{
		period: 'Doctoral research',
		category: 'Funding',
		title: 'Public-interest research remit',
		detail:
			'Doctoral research funded by the French Ministry of the Armed Forces through the Defence Innovation Agency and by the Cybersecurity Institute of Occitanie.',
	},
];

export type FrenchOrdinalTitle = {
	edition: string;
	ordinalSuffix: string;
	name: string;
	trailingText: string;
};

const pfia2027Title: FrenchOrdinalTitle = {
	edition: '20',
	ordinalSuffix: 'ème',
	name: 'Plate-Forme Intelligence Artificielle',
	trailingText: '(PFIA) 2027',
};

export const organisationalResponsibilities = [
	{
		period: '2027.06–07',
		category: 'Organising committee',
		title: `${pfia2027Title.edition}${pfia2027Title.ordinalSuffix} ${pfia2027Title.name} ${pfia2027Title.trailingText}`,
		frenchOrdinalTitle: pfia2027Title,
		detail: 'Member of the organising committee. Montpellier, 28 June–2 July 2027.',
		links: [{ label: 'Organisation', href: 'https://pfia2027.lirmm.fr/organization.html' }],
	},
	{
		period: '2026.05',
		category: 'Programme committee',
		title: 'NLP4Ecology @ LREC 2026',
		detail: 'Member of the programme committee. Palma, 12 May 2026.',
		links: [
			{
				label: 'Programme committee',
				href: 'https://lrec-conf.org/proceedings/lrec2026/workshops/nlp4ecology/2026.nlp4ecology-1.0.pdf#page=5',
			},
			{ label: 'Workshop', href: 'https://nlp4ecology2026.di.unito.it/' },
		],
	},
	{
		period: '2025.03',
		category: 'Programme committee',
		title: 'NLP4Ecology @ NoDaLiDa/BalticHLT 2025',
		detail: 'Member of the programme committee. Tallinn, 2 March 2025.',
		links: [
			{ label: 'Programme committee', href: 'https://aclanthology.org/2025.nlp4ecology-1.0.pdf#page=6' },
			{ label: 'Workshop', href: 'https://econlpws2025.di.unito.it/' },
		],
	},
	{
		period: '2024.10',
		category: 'Local organisation',
		title: 'Temporal Representation and Reasoning (TIME) 2024',
		detail: 'Co-chair of the local organising committee. Montpellier, 28-30 October 2024.',
		links: [{ label: 'Organisation', href: 'https://www.lirmm.fr/time2024/#Organization' }],
	},
	{
		period: '2024-',
		category: 'Community',
		title: 'I2S Doctoral School Alumni Network',
		detail: 'Founder and coordinator.',
		links: [{ label: 'LinkedIn group', href: 'https://www.linkedin.com/groups/12995355' }],
	},
];

export const reviewingAssignments = [
	{
		period: '2026',
		category: 'Peer review',
		title: '2nd Workshop NLP4Ecology @ LREC 2026',
		detail: 'Completed 2 reviews.',
	},
	{
		period: '2025',
		category: 'Peer review',
		title: '1st Workshop NLP4Ecology @ NoDaLiDa/BalticHLT 2025',
		detail: 'Completed 2 reviews.',
	},
	{
		period: '2026',
		category: 'Peer review',
		title: 'CSL 2026',
		detail: 'Completed 1 review.',
	},
];

export const collectiveResponsibilities = [
	{
		period: '2023-2026',
		category: 'Elected role',
		title: 'LIRMM Laboratory Council',
		detail: 'Elected PhD student representative.',
		links: [{ label: 'LIRMM', href: 'https://www.lirmm.fr/' }],
	},
	{
		period: '2024-2026',
		category: 'Elected role',
		title: 'Information, Structures and Systems (I2S) Doctoral School Council',
		detail: 'Elected PhD student representative.',
		links: [{ label: 'I2S Doctoral School', href: 'https://edi2s.umontpellier.fr/' }],
	},
	{
		period: '2024-2026',
		category: 'Student representation',
		title: 'Mathematics, Computer Science, Physics and Systems (MIPS) Cluster Council',
		detail: 'PhD student representative at the University of Montpellier.',
		links: [{ label: 'MIPS cluster', href: 'https://www.umontpellier.fr/en/recherche/poles-de-recherche/pole-mips' }],
	},
	{
		period: '2024-2026',
		category: 'Student representation',
		title: 'Doctoral College (CDUM) Council',
		detail: 'PhD student representative at the University of Montpellier.',
		links: [{ label: 'Doctoral College', href: 'https://collegedoctoral.umontpellier.fr/en/accueil-college-doctoral-de-luniversite-de-montpellier-en' }],
	},
	{
		period: '2023-2026',
		category: 'Academic service',
		title: 'HRS4R Strategic Group, University of Montpellier',
		detail: 'Member of the HRS4R strategic group.',
		links: [
			{
				label: 'HRS4R renewal report',
				href: 'https://www.umontpellier.fr/wp-content/uploads/2024/11/1-EN_UM_HRS4R_renewal_report_2024.pdf#page=76',
			},
		],
	},
];

export const memberships = [
	{ period: '2026-', title: 'Association for Computing Machinery (ACM)', detail: 'Lifetime Professional Member.' },
	{ period: '2025-', title: 'French Institute for Higher National Defence Studies (IHEDN)', detail: 'Auditor.' },
	{ period: '2020-', title: 'International Association for Computing and Philosophy (IACAP)', detail: 'Permanent member.' },
	{ period: '2021-', title: 'Association for Logic, Language and Information (FoLLI)', detail: 'Member.' },
	{ period: '2021-', title: 'International Association for Ontology and its Applications (IAOA)', detail: 'Individual member.' },
	{ period: '2022-', title: 'Proof Society', detail: 'Member.' },
	{ period: '2024-', title: 'Proof-theoretic Semantics (PTS) Network', detail: 'Member.' },
	{ period: '2025-', title: 'Aristotelian Society', detail: 'Lifetime member.' },
	{ period: '2022-2027', title: 'ATALA (Association pour le Traitement Automatique des Langues)', detail: 'Individual member.' },
	{ period: '2022-2026', title: 'French Computer Science Society (SIF)', detail: 'Member.' },
	{ period: '2023-2025', title: 'French Mathematical Society (SMF)', detail: 'Member.' },
	{ period: '2024-2026', title: 'ELRA Language Resources Association', detail: 'Member.' },
	{ period: '2022-2027', title: 'Philosophy of Physics Society', detail: 'Member.' },
	{ period: '2018-', title: 'The Pond: Philosophy of Science Around the Mediterranean', detail: 'Member.' },
	{ period: '2016-2028', title: 'European Philosophy of Science Association', detail: 'Student member.' },
	{ period: '2015-', title: 'Diazoma', detail: 'Associate member of the nonprofit association for the restoration of ancient theatres in Greece.' },
];

export const newsItems = [
	{
		date: '2025.12',
		title: 'Deep learning and formal methods for contradiction detection',
		status: 'ICO annual scientific day',
		detail: 'Oral presentation at the 2025 Annual Scientific Day of the ICO Key Challenge in Toulouse, France.',
		href: 'https://www.ico-occitanie.fr/wp-content/uploads/2025/07/Programme-Journee-ICO-2025-C.pdf#page=6',
	},
	{
		date: '2025.11',
		title: 'Data quality and neurosymbolic approaches to textual inference',
		status: 'RECAST thematic workshop',
		detail: 'Oral presentation at the first thematic workshop of the RECAST working group at ENS Paris.',
		href: 'https://gt-recast.github.io/events/2025-11-17.html',
	},
];