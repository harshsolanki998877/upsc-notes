import type { Subject, SubjectState, SubjectContent, Database } from "../types";

export const polityChapters = [
"Historical Background",
"Making of the Constitution",
"Concept of Constitution",
"Salient Features of the Constitution",
"Preamble of the Constitution",
"Union and its Territory",
"Citizenship",
"Fundamental Rights",
"Directive Principles of State Policy",
"Fundamental Duties",
"Amendment of the Constitution",
"Basic Structure of the Constitution",
"Parliamentary System",
"Federal System",
"Centre–State Relations",
"Inter-State Relations",
"Emergency Provisions",
"President",
"Vice-President",
"Prime Minister",
"Central Council of Ministers",
"Cabinet Committees",
"Parliament",
"Parliamentary Committees",
"Parliamentary Group",
"Supreme Court",
"Judicial Review",
"Judicial Activism",
"Public Interest Litigation",
"Governor",
"Chief Minister",
"State Council of Ministers",
"State Legislature",
"High Court",
"Subordinate Courts",
"Tribunals",
"National Consumer Disputes Redressal Commission",
"Lok Adalat and Other Courts",
"Panchayati Raj",
"Municipalities",
"Union Territories",
"Scheduled and Tribal Areas",
"Election Commission",
"Union Public Service Commission",
"State Public Service Commission",
"Finance Commission",
"Goods and Services Tax Council",
"National Commission for SCs",
"National Commission for STs",
"National Commission for BCs",
"Special Officer for Linguistic Minorities",
"Comptroller and Auditor General of India",
"Attorney General of India",
"Advocate General of the State",
"Constitutional Prescriptions",
"NITI Aayog",
"National Human Rights Commission",
"State Human Rights Commission",
"National Commission for Women",
"National Commission for Protection of Child Rights",
"National Commission for Minorities",
"Central Information Commission",
"State Information Commission",
"Central Vigilance Commission",
"Central Bureau of Investigation",
"Lokpal and Lokayuktas",
"National Investigation Agency",
"National Disaster Management Authority",
"Bar Council of India",
"Law Commission of India",
"Delimitation Commission of India",
"Co-operative Societies",
"Official Language",
"Public Services",
"Rights and Liabilities of the Government",
"Special Provisions Relating to Certain Classes",
"Special Provisions for Some States",
"Political Parties",
"Role of Regional Parties",
"Elections",
"Election Laws",
"Electoral Reforms",
"Voting Behaviour",
"Coalition Government",
"Anti-Defection Law",
"Pressure Groups",
"National Integration",
"Foreign Policy",
"National Commission to Review the Working of the Constitution",
"Landmark Judgements and their Impact",
"Important Doctrines of Constitutional Interpretation",
"World Constitutions"
];

export const polityGroups = [
 {name:"PART 1 – CONSTITUTIONAL FOUNDATIONS",start:1,end:12},
 {name:"PART 2 – SYSTEM OF GOVERNMENT & FEDERALISM",start:13,end:17},
 {name:"PART 3 – UNION EXECUTIVE & PARLIAMENT",start:18,end:25},
 {name:"PART 4 – JUDICIARY",start:26,end:29},
 {name:"PART 5 – STATE & LOCAL GOVERNMENT",start:30,end:42},
 {name:"PART 6 – CONSTITUTIONAL BODIES",start:43,end:55},
 {name:"PART 7 – NON-CONSTITUTIONAL BODIES",start:56,end:71},
 {name:"PART 8 – OTHER CONSTITUTIONAL TOPICS",start:72,end:77},
 {name:"PART 9 – POLITICAL PROCESSES & ELECTIONS",start:78,end:86},
 {name:"PART 10 – MISCELLANEOUS & ADVANCED TOPICS",start:87,end:92}
];

export const economyData = [
{
 name:"Introduction to Economics",
 topics:[
 "Meaning and scope of Economics",
 "Microeconomics and Macroeconomics",
 "Types of economy: Capitalist, Socialist and Mixed",
 "Economic activities and economic agents",
 "Factors of production",
 "Demand, Supply and Market",
 "Opportunity cost and trade-offs"
 ]
},
{
 name:"Evolution of the Indian Economy",
 topics:[
 "Indian economy before British rule",
 "Indian economy under British rule",
 "Indian economy at Independence",
 "Economic development from 1947 to 1991",
 "Planning Commission and Five-Year Plans",
 "Economic reforms of 1991",
 "LPG: Liberalisation, Privatisation and Globalisation"
 ]
},
{
 name:"National Income Accounting",
 topics:[
 "GDP, GNP, NDP and NNP",
 "Nominal GDP and Real GDP",
 "GDP deflator",
 "Gross Value Added (GVA)",
 "Per capita income",
 "Methods of calculating national income",
 "Base year and national income estimation",
 "Green GDP"
 ]
},
{
 name:"Economic Growth and Development",
 topics:[
 "Economic growth vs economic development",
 "Indicators of development",
 "Human Development Index (HDI)",
 "Multidimensional Poverty Index (MPI)",
 "Inclusive and sustainable development",
 "Structural transformation of the economy",
 "Demographic dividend",
 "Regional inequalities"
 ]
},
{
 name:"Money and Money Supply",
 topics:[
 "Evolution and functions of money",
 "Types of money",
 "Fiat money and legal tender",
 "Money supply and monetary aggregates",
 "Money multiplier",
 "Liquidity and velocity of money",
 "Digital currency and CBDC",
 "Cryptocurrency"
 ]
},
{
 name:"Banking System in India",
 topics:[
 "Evolution of banking in India",
 "RBI and its functions",
 "Commercial banks",
 "Public and private sector banks",
 "Regional Rural Banks (RRBs)",
 "Cooperative banks",
 "Small Finance Banks",
 "Payments Banks",
 "Non-Banking Financial Companies (NBFCs)",
 "Priority Sector Lending",
 "Non-Performing Assets (NPAs)",
 "Basel norms and bank regulation",
 "Financial inclusion"
 ]
},
{
 name:"Monetary Policy",
 topics:[
 "Meaning and objectives",
 "Monetary Policy Committee (MPC)",
 "Repo Rate and Standing Deposit Facility",
 "Marginal Standing Facility",
 "Cash Reserve Ratio (CRR)",
 "Statutory Liquidity Ratio (SLR)",
 "Open Market Operations (OMO)",
 "Bank Rate",
 "Quantitative and qualitative tools",
 "Inflation targeting",
 "Monetary policy transmission"
 ]
},
{
 name:"Inflation and Business Cycles",
 topics:[
 "Meaning and types of inflation",
 "Demand-pull and cost-push inflation",
 "CPI and WPI",
 "Core inflation",
 "Stagflation and deflation",
 "Disinflation and reflation",
 "Effects of inflation",
 "Inflation control measures",
 "Business cycles: Boom, Recession, Depression and Recovery"
 ]
},
{
 name:"Financial Markets",
 topics:[
 "Money Market",
 "Capital Market",
 "Primary and Secondary Markets",
 "Stock exchanges",
 "Bonds and debentures",
 "Treasury Bills and Commercial Papers",
 "Mutual Funds",
 "SEBI and its functions",
 "Insurance and IRDAI",
 "Pension sector and PFRDA",
 "Financial technology (FinTech)",
 "Digital payments and UPI"
 ]
},
{
 name:"Government Budgeting",
 topics:[
 "Meaning and objectives of the Budget",
 "Constitutional provisions related to the Budget",
 "Budget-making process",
 "Revenue and Capital Budget",
 "Revenue Receipts and Capital Receipts",
 "Revenue Expenditure and Capital Expenditure",
 "Outcome Budgeting",
 "Gender Budgeting",
 "Zero-Based Budgeting"
 ]
},
{
 name:"Fiscal Policy and Public Finance",
 topics:[
 "Meaning and objectives of fiscal policy",
 "Fiscal deficit",
 "Revenue deficit",
 "Primary deficit",
 "Effective revenue deficit",
 "Public debt",
 "Deficit financing",
 "FRBM Act, 2003",
 "Fiscal consolidation",
 "Crowding-in and Crowding-out",
 "Fiscal federalism"
 ]
},
{
 name:"Taxation in India",
 topics:[
 "Direct and Indirect Taxes",
 "Income Tax and Corporate Tax",
 "Goods and Services Tax (GST)",
 "GST Council",
 "CGST, SGST, IGST and UTGST",
 "Input Tax Credit",
 "Customs Duty",
 "Tax buoyancy and tax elasticity",
 "Progressive and regressive taxation",
 "Tax reforms and tax evasion"
 ]
},
{
 name:"External Sector and International Trade",
 topics:[
 "Balance of Payments (BoP)",
 "Current Account and Capital Account",
 "Balance of Trade",
 "Current Account Deficit (CAD)",
 "Foreign Exchange Reserves",
 "Exchange Rate: Fixed and Flexible",
 "Appreciation and Depreciation",
 "Devaluation and Revaluation",
 "Convertibility of Rupee",
 "Foreign Direct Investment (FDI)",
 "Foreign Portfolio Investment (FPI)",
 "External Commercial Borrowings",
 "Foreign Trade Policy",
 "Tariffs and Non-Tariff Barriers"
 ]
},
{
 name:"International Financial Institutions",
 topics:[
 "International Monetary Fund (IMF)",
 "World Bank Group",
 "World Trade Organization (WTO)",
 "Asian Development Bank (ADB)",
 "Asian Infrastructure Investment Bank (AIIB)",
 "New Development Bank (NDB)",
 "G20 and BRICS",
 "Special Drawing Rights (SDRs)"
 ]
},
{
 name:"Agriculture and Rural Economy",
 topics:[
 "Role of agriculture in the Indian economy",
 "Cropping patterns",
 "Types of farming",
 "Irrigation systems",
 "Minimum Support Price (MSP)",
 "Commission for Agricultural Costs and Prices (CACP)",
 "Agricultural subsidies",
 "Fertiliser and food subsidies",
 "Public Distribution System (PDS)",
 "National Food Security Act",
 "Buffer stocks and food security",
 "Agricultural marketing and APMC",
 "e-NAM",
 "Agricultural credit and crop insurance",
 "Farmer Producer Organisations (FPOs)",
 "Agricultural technology and e-technology",
 "Animal husbandry, dairy and fisheries",
 "Food processing industries",
 "Land reforms in India"
 ]
},
{
 name:"Industrial Development",
 topics:[
 "Industrial development after Independence",
 "Industrial Policy Resolution, 1956",
 "New Industrial Policy, 1991",
 "Manufacturing sector",
 "Micro, Small and Medium Enterprises (MSMEs)",
 "Make in India",
 "Production Linked Incentive (PLI)",
 "Startup India",
 "Ease of Doing Business",
 "Industrial corridors",
 "Special Economic Zones (SEZs)",
 "Public Sector Enterprises (PSEs)",
 "Disinvestment and Privatisation",
 "Labour reforms",
 "Industrial growth and challenges"
 ]
},
{
 name:"Infrastructure and Investment Models",
 topics:[
 "Meaning and importance of infrastructure",
 "Energy infrastructure",
 "Roads and highways",
 "Railways",
 "Ports and shipping",
 "Airports",
 "Inland waterways",
 "Digital infrastructure",
 "Urban infrastructure",
 "Public-Private Partnership (PPP)",
 "BOT, BOOT, BOO and HAM models",
 "National Infrastructure Pipeline",
 "National Monetisation Pipeline",
 "Logistics and supply-chain management"
 ]
},
{
 name:"Poverty, Unemployment and Inclusive Growth",
 topics:[
 "Meaning and measurement of poverty",
 "Poverty estimation in India",
 "Absolute and relative poverty",
 "Multidimensional poverty",
 "Unemployment and its types",
 "Disguised and seasonal unemployment",
 "Structural and cyclical unemployment",
 "Labour Force Participation Rate (LFPR)",
 "Worker Population Ratio (WPR)",
 "Periodic Labour Force Survey (PLFS)",
 "Gig economy and platform workers",
 "Skill development",
 "Inclusive growth",
 "Financial inclusion",
 "Regional and social inequalities",
 "Social security and welfare programmes"
 ]
},
{
 name:"Human Development and Sustainable Economy",
 topics:[
 "Demographic dividend",
 "Population and economic development",
 "Health and education",
 "Human capital formation",
 "Gender inequality",
 "Sustainable development",
 "Sustainable Development Goals (SDGs)",
 "Green economy",
 "Circular economy",
 "Carbon markets and green finance",
 "Renewable energy and energy security",
 "Climate finance"
 ]
},
{
 name:"Economic Survey and Union Budget",
 topics:[
 "Important Economic Survey findings",
 "Union Budget highlights",
 "GDP growth estimates",
 "Inflation trends",
 "Fiscal deficit and public debt",
 "Employment and unemployment data",
 "Agriculture and manufacturing trends",
 "External sector developments",
 "Government expenditure and schemes",
 "Important committees and reports",
 "Important economic indices"
 ]
},
{
 name:"Government Schemes and Economic Initiatives",
 topics:[
 "PM-KISAN",
 "PM Fasal Bima Yojana",
 "PM Jan Dhan Yojana",
 "MUDRA Yojana",
 "Stand-Up India",
 "PM SVANidhi",
 "Atmanirbhar Bharat",
 "PM Gati Shakti",
 "National Logistics Policy",
 "Skill India",
 "Employment-linked schemes",
 "Digital India",
 "Important new economic schemes"
 ]
},
{
 name:"Important Economic Concepts, Reports and Data",
 topics:[
 "NITI Aayog reports",
 "RBI reports",
 "IMF and World Bank reports",
 "Periodic Labour Force Survey",
 "National Statistical Office data",
 "Important economic indices",
 "Rankings and international comparisons",
 "Important economic committees",
 "Latest economic terminology"
 ]
}
];

export const economyGroups =[
 {name:"PART 1 – ECONOMY FUNDAMENTALS",start:1,end:4},
 {name:"PART 2 – MONEY, BANKING AND FINANCIAL SYSTEM",start:5,end:9},
 {name:"PART 3 – PUBLIC FINANCE AND GOVERNMENT BUDGET",start:10,end:12},
 {name:"PART 4 – EXTERNAL SECTOR",start:13,end:14},
 {name:"PART 5 – INDIAN ECONOMY: SECTORS",start:15,end:17},
 {name:"PART 6 – SOCIAL AND DEVELOPMENTAL ECONOMY",start:18,end:19},
 {name:"PART 7 – CURRENT AFFAIRS AND ECONOMIC DOCUMENTS",start:20,end:22}
];

export const additionalSubjects: Record<Exclude<Subject, "polity" | "economy">, SubjectContent> = {
  currentAffairs: {
    title: "CURRENT AFFAIRS", shortTitle: "Current Affairs", description: "Monthly Current Affairs | Prelims + Mains",
    chapters: ["National Affairs & Government Policies", "Polity & Governance Current Affairs", "Economy & Banking Current Affairs", "International Relations & Summits", "Environment & Climate Change", "Science & Technology", "Defence & Security", "Social Issues, Health & Education", "Reports, Indices & Rankings", "Important Places in News", "Awards, Sports & Personalities", "Government Schemes & Initiatives"],
    groups: [{name:"MONTHLY CURRENT AFFAIRS CATEGORIES",start:1,end:12}],
    topics: [
      ["New government policies and programmes", "Cabinet decisions and legislation", "Important national developments"],
      ["Supreme Court and High Court judgements", "Constitutional and statutory bodies", "Parliamentary developments and committees", "Federalism and governance"],
      ["RBI policy and financial sector", "Union Budget and Economic Survey", "GDP, inflation, employment and trade", "Taxation, banking and financial inclusion"],
      ["Bilateral relations and agreements", "UN, G20, BRICS, SCO and other groupings", "International organisations and reports", "Neighbourhood and major-power relations"],
      ["Climate conventions and COP meetings", "Biodiversity and protected areas", "Pollution, conservation and renewable energy", "Environmental laws and institutions"],
      ["Space, defence and nuclear technology", "Artificial intelligence and emerging technologies", "Biotechnology and health research", "Important scientific missions"],
      ["Military exercises and defence acquisitions", "Border management and internal security", "Cybersecurity and organised crime", "Defence production and indigenisation"],
      ["Health and nutrition initiatives", "Education and skill development", "Women, children and vulnerable groups", "Poverty, inclusion and social justice"],
      ["Government and international reports", "Economic and social indices", "Rankings and their publishing organisations"],
      ["National parks, wildlife sanctuaries and wetlands", "Rivers, mountains, passes and strategic locations", "Places linked to news and heritage"],
      ["National and international awards", "Important sports tournaments", "Books, authors and notable personalities"],
      ["Central government schemes", "Eligibility, ministry and objectives", "Recent changes and implementation"],
    ]
  },
  modernHistory: {
    title: "MODERN INDIAN HISTORY", shortTitle: "Modern History", description: "Modern India | Prelims + Mains",
    chapters: ["Advent of Europeans in India", "Expansion of British Rule", "Economic Impact of British Rule", "Socio-Religious Reform Movements", "Revolt of 1857", "Rise of Indian Nationalism", "Formation of Indian National Congress", "Moderates and Extremists", "Partition of Bengal & Swadeshi Movement", "Revolutionary Activities", "Home Rule Movement", "Gandhian Era: Early Movements", "Non-Cooperation Movement", "Civil Disobedience Movement", "Quit India Movement", "Subhas Chandra Bose & INA", "Peasant, Tribal and Workers' Movements", "Constitutional Developments under British Rule", "Towards Independence and Partition", "Governor-Generals, Viceroys and Important Acts"],
    groups: [{name:"PART 1 – BRITISH EXPANSION & COLONIAL RULE",start:1,end:5},{name:"PART 2 – RISE OF NATIONALISM",start:6,end:11},{name:"PART 3 – GANDHIAN & MASS MOVEMENTS",start:12,end:17},{name:"PART 4 – CONSTITUTIONAL DEVELOPMENT & INDEPENDENCE",start:18,end:20}],
    topics: [
      ["Portuguese, Dutch, English, French and Danish", "Carnatic Wars", "Battle of Plassey and Buxar"],
      ["Subsidiary Alliance", "Doctrine of Lapse", "Anglo-Mysore, Anglo-Maratha and Anglo-Sikh wars"],
      ["Drain of Wealth theory", "Deindustrialisation and decline of handicrafts", "Land revenue systems: Permanent, Ryotwari, Mahalwari"],
      ["Brahmo Samaj and Arya Samaj", "Prarthana Samaj and Ramakrishna Mission", "Aligarh and Deoband movements", "Women reform and education"],
      ["Causes, centres and leaders", "Nature and consequences", "Reasons for failure"],
      ["Political associations before INC", "Economic critique of colonialism", "Role of press and education"],
      ["A.O. Hume and first session", "Early demands and objectives", "Important sessions and presidents"],
      ["Surat Split, 1907", "Methods of Moderates and Extremists", "Contributions of Tilak, Lajpat Rai and Bipin Pal"],
      ["Partition of Bengal, 1905", "Swadeshi and Boycott", "Annulment of partition and capital shift"],
      ["Major revolutionary groups", "Kakori, HSRA and Chittagong Armoury Raid", "Ghadar Movement"],
      ["Tilak and Annie Besant", "Home Rule Leagues", "Lucknow Pact, 1916"],
      ["Champaran, Kheda and Ahmedabad", "Rowlatt Act and Jallianwala Bagh", "Khilafat Movement"],
      ["Programme and spread", "Chauri Chaura and withdrawal", "Swaraj Party"],
      ["Simon Commission and Nehru Report", "Dandi March and Salt Satyagraha", "Round Table Conferences"],
      ["Cripps Mission", "Do or Die call", "Parallel governments"],
      ["Azad Hind Government", "INA campaigns and trials", "Role in final phase of freedom struggle"],
      ["Indigo, Pabna and Deccan uprisings", "Munda and Santhal movements", "Trade union and labour movements"],
      ["Regulating Act 1773 to Government of India Act 1935", "Indian Councils Acts", "Morley-Minto and Montagu-Chelmsford reforms"],
      ["Cabinet Mission", "Mountbatten Plan", "Indian Independence Act, 1947"],
      ["Important Governor-Generals and Viceroys", "Chronology of constitutional acts", "Important commissions and missions"]
    ]
  },
  ancientHistory: {
    title: "ANCIENT INDIAN HISTORY", shortTitle: "Ancient History", description: "Ancient India | Prelims + Mains",
    chapters: ["Prehistoric India", "Indus Valley Civilisation", "Vedic Age", "Mahajanapadas and Rise of Magadha", "Buddhism and Jainism", "Mauryan Empire", "Post-Mauryan India", "Gupta Empire", "Post-Gupta Period & Harsha", "Sangam Age and South India", "Ancient Indian Art & Architecture", "Ancient Literature, Science and Education"],
    groups: [{name:"PART 1 – EARLY INDIA & CIVILISATIONS",start:1,end:3},{name:"PART 2 – RELIGIONS, STATES & EMPIRES",start:4,end:9},{name:"PART 3 – CULTURE & KNOWLEDGE SYSTEMS",start:10,end:12}],
    topics: [
      ["Palaeolithic, Mesolithic and Neolithic", "Chalcolithic cultures", "Tools, settlements and rock art"],
      ["Major sites and geographical spread", "Town planning, drainage and architecture", "Economy, trade, seals and script", "Decline theories"],
      ["Early and Later Vedic period", "Political, social and economic life", "Vedic literature"],
      ["Sixteen Mahajanapadas", "Haryanka, Shishunaga and Nanda dynasties", "Rise of Magadha"],
      ["Life and teachings of Buddha and Mahavira", "Buddhist councils and Buddhist literature", "Jain sects and literature", "Patronage and spread"],
      ["Chandragupta Maurya and Ashoka", "Kalinga war and Dhamma", "Administration and economy", "Arthashastra and Megasthenes"],
      ["Indo-Greeks, Shakas, Kushanas and Satavahanas", "Kanishka and Gandhara-Mathura art", "Trade routes and guilds"],
      ["Chandragupta I, Samudragupta and Chandragupta II", "Administration and economy", "Science, literature and art", "Decline of Gupta power"],
      ["Harshavardhana", "Xuanzang's account", "Regional kingdoms and political changes"],
      ["Sangam literature", "Chera, Chola and Pandya polities", "Trade and society in South India"],
      ["Stupas, caves and pillars", "Temple architecture: Nagara, Dravida and Vesara", "Sculpture, paintings and iconography"],
      ["Vedas, Upanishads, epics and Puranas", "Universities: Taxila, Nalanda and Vikramashila", "Mathematics, astronomy and medicine"]
    ]
  },
  medievalHistory: {
    title: "MEDIEVAL INDIAN HISTORY", shortTitle: "Medieval History", description: "Medieval India | Prelims + Mains",
    chapters: ["Early Medieval India and Regional Kingdoms", "Arab and Turkish Invasions", "Delhi Sultanate: Slave Dynasty", "Khalji and Tughlaq Dynasties", "Sayyid and Lodi Dynasties", "Delhi Sultanate: Administration and Economy", "Vijayanagara and Bahmani Kingdoms", "Mughal Empire: Babur to Akbar", "Mughal Empire: Jahangir to Aurangzeb", "Mughal Administration, Economy and Society", "Bhakti Movement", "Sufi Movement", "Marathas and Shivaji", "Rise of Regional States", "Medieval Art, Architecture and Literature"],
    groups: [{name:"PART 1 – REGIONAL KINGDOMS & SULTANATE",start:1,end:7},{name:"PART 2 – MUGHALS & MARATHAS",start:8,end:14},{name:"PART 3 – RELIGION & CULTURE",start:15,end:15}],
    topics: [
      ["Palas, Pratiharas and Rashtrakutas", "Rajput states", "Cholas and temple-centred polity"],
      ["Arab conquest of Sindh", "Mahmud of Ghazni", "Muhammad Ghori and Battles of Tarain"],
      ["Qutbuddin Aibak and Iltutmish", "Razia Sultan", "Balban and consolidation"],
      ["Alauddin Khalji's market reforms", "Muhammad bin Tughlaq's experiments", "Firoz Shah Tughlaq"],
      ["Khizr Khan and Sayyid rule", "Bahlol Lodi and Sikandar Lodi", "Ibrahim Lodi and First Battle of Panipat"],
      ["Iqta system and nobility", "Revenue and market administration", "Military and judicial administration"],
      ["Vijayanagara rulers and administration", "Krishnadevaraya", "Bahmani kingdom and Deccan Sultanates"],
      ["Babur and Humayun", "Sher Shah Suri's administration", "Akbar's expansion and religious policy"],
      ["Jahangir and Shah Jahan", "Aurangzeb's policies", "Mughal decline"],
      ["Mansabdari and Jagirdari", "Land revenue and trade", "Society, crafts and urban centres"],
      ["Alvars and Nayanars", "Kabir, Guru Nanak, Ravidas and Mirabai", "Regional Bhakti traditions"],
      ["Chishti, Suhrawardi and other silsilas", "Khwaja Moinuddin Chishti and Nizamuddin Auliya", "Sufi ideas and institutions"],
      ["Shivaji and the Maratha state", "Ashtapradhan and administration", "Peshwas and expansion"],
      ["Bengal, Awadh and Hyderabad", "Sikhs and Mysore", "Eighteenth-century political transition"],
      ["Indo-Islamic architecture", "Mughal painting and miniature traditions", "Persian, regional and vernacular literature"]
    ]
  },
  environment: {
    title: "ENVIRONMENT & ECOLOGY", shortTitle: "Environment", description: "Environment & Ecology | Prelims + Mains",
    chapters: ["Ecology: Basic Concepts", "Ecosystem and Ecological Functions", "Food Chain, Food Web and Ecological Pyramids", "Biogeochemical Cycles", "Biomes and Ecosystems of India", "Biodiversity and its Conservation", "Threats to Biodiversity", "Protected Areas and Conservation Reserves", "Species in News and IUCN Status", "Environmental Pollution", "Climate Change and Global Warming", "International Environmental Conventions", "Indian Environmental Laws and Institutions", "Forest and Wildlife Conservation", "Wetlands, Mangroves and Coral Reefs", "Renewable Energy and Sustainable Development", "Environmental Impact Assessment", "Disaster, Human-Wildlife Conflict and Restoration"],
    groups: [{name:"PART 1 – ECOLOGY & ECOSYSTEMS",start:1,end:5},{name:"PART 2 – BIODIVERSITY & CONSERVATION",start:6,end:9},{name:"PART 3 – POLLUTION & CLIMATE CHANGE",start:10,end:12},{name:"PART 4 – ENVIRONMENTAL GOVERNANCE & SUSTAINABILITY",start:13,end:18}],
    topics: [
      ["Levels of organisation", "Habitat, niche and adaptation", "Population interactions and succession"],
      ["Abiotic and biotic components", "Productivity and energy flow", "Ecological succession and stability"],
      ["Trophic levels and 10% law", "Food chains and food webs", "Ecological pyramids and biomagnification"],
      ["Carbon, nitrogen, phosphorus and water cycles", "Role of microbes and decomposers"],
      ["Forest, grassland, desert and mountain ecosystems", "Freshwater and marine ecosystems", "Indian biogeographic zones"],
      ["Genetic, species and ecosystem diversity", "Alpha, beta and gamma diversity", "In-situ and ex-situ conservation"],
      ["Habitat loss and fragmentation", "Invasive alien species", "Poaching, overexploitation and climate impacts"],
      ["National Parks and Wildlife Sanctuaries", "Biosphere Reserves and Conservation Reserves", "Community Reserves and Tiger Reserves"],
      ["IUCN Red List categories", "CITES, CMS and wildlife schedules", "Endemic, keystone, flagship and indicator species"],
      ["Air, water, soil, noise and plastic pollution", "Eutrophication and acid rain", "Waste management and pollution control"],
      ["Greenhouse effect and greenhouse gases", "Mitigation and adaptation", "IPCC, UNFCCC, Paris Agreement and carbon markets"],
      ["CBD, CITES, Ramsar and CMS", "Montreal Protocol and Kigali Amendment", "UNCCD and Convention on World Heritage"],
      ["Environment Protection Act", "Wildlife Protection Act and Forest laws", "MoEFCC, CPCB, NGT and statutory bodies"],
      ["Forest conservation and afforestation", "CAMPA and community participation", "Project Tiger, Project Elephant and species recovery"],
      ["Ramsar wetlands", "Mangrove ecology and blue carbon", "Coral bleaching and marine protected areas"],
      ["Solar, wind, hydro and bioenergy", "Green hydrogen and energy efficiency", "SDGs and circular economy"],
      ["EIA process and public hearing", "Environmental clearance", "Strategic and cumulative impact assessment"],
      ["Ecosystem restoration", "Human-wildlife conflict mitigation", "Nature-based solutions and disaster risk reduction"]
    ]
  },
  internationalRelations: {
    title: "INTERNATIONAL RELATIONS", shortTitle: "International Relations", description: "India and the World | GS Paper II",
    chapters: ["India's Foreign Policy: Principles and Evolution", "India and Neighbourhood", "India-China Relations", "India-Pakistan Relations", "India-US Relations", "India-Russia Relations", "India-Europe and EU Relations", "India-West Asia Relations", "India-Africa Relations", "India-ASEAN and Indo-Pacific", "India-Japan, South Korea and Australia", "International Organisations: UN System", "Global and Regional Groupings", "International Trade and Economic Diplomacy", "Diaspora and Soft Power", "Border, Maritime and Security Issues", "Global Issues: Terrorism, Cyber and Climate Diplomacy"],
    groups: [{name:"PART 1 – INDIA & BILATERAL RELATIONS",start:1,end:11},{name:"PART 2 – MULTILATERAL INSTITUTIONS & GROUPINGS",start:12,end:13},{name:"PART 3 – ECONOMIC, CULTURAL & SECURITY DIPLOMACY",start:14,end:17}],
    topics: [
      ["Non-alignment and strategic autonomy", "Panchsheel and peaceful coexistence", "Neighbourhood First, Act East and SAGAR"],
      ["India-Nepal, Bhutan, Bangladesh and Sri Lanka", "Maldives, Myanmar and Afghanistan", "Connectivity, water and border issues"],
      ["Boundary dispute and LAC", "Trade, investment and technology", "BRI, border infrastructure and confidence building"],
      ["Historical disputes and dialogue", "Trade, security and cross-border terrorism", "Indus Waters Treaty and regional stability"],
      ["Defence and strategic partnership", "Trade, technology and critical minerals", "Indo-Pacific and Quad"],
      ["Special and privileged strategic partnership", "Defence, energy and nuclear cooperation", "Eurasia and multilateral coordination"],
      ["India-EU Trade and Technology Council", "FTA and connectivity", "Europe's role in Indo-Pacific"],
      ["Gulf countries and energy security", "Israel-Palestine issue", "I2U2, IMEC and diaspora"],
      ["Development partnership and capacity building", "India-Africa Forum Summit", "Trade, minerals and maritime cooperation"],
      ["ASEAN centrality and Act East Policy", "Indo-Pacific Oceans Initiative", "South China Sea and maritime cooperation"],
      ["Special strategic partnerships", "Quad and supply-chain resilience", "Technology, defence and trade"],
      ["UN General Assembly and Security Council", "UN reforms and peacekeeping", "WHO, UNESCO, ILO and other agencies"],
      ["G20, BRICS, SCO and QUAD", "BIMSTEC, SAARC and IORA", "Commonwealth and G7 engagement"],
      ["WTO and multilateral trade rules", "FTAs and regional trade agreements", "IMF, World Bank and development finance"],
      ["Indian diaspora and remittances", "Cultural diplomacy and Buddhism", "Yoga, education and development assistance"],
      ["Maritime security and Indian Ocean", "Border management and connectivity", "Defence cooperation and arms transfers"],
      ["Counter-terrorism cooperation", "Cyber governance and digital diplomacy", "Climate negotiations and global commons"]
    ]
  }
};

export const subjectOrder: Subject[] = ["polity", "economy", "currentAffairs", "modernHistory", "ancientHistory", "medievalHistory", "environment", "internationalRelations"];
export const subjectMeta: Record<Subject, {title: string; shortTitle: string; description: string}> = {
  polity: { title: "INDIAN POLITY", shortTitle: "Polity", description: "M. Laxmikanth | 8th Edition | 92 Chapters" },
  economy: { title: "INDIAN ECONOMY", shortTitle: "Economy", description: "Prelims + Mains | 22 Chapters | Static + Current Affairs" },
  currentAffairs: { title: "CURRENT AFFAIRS", shortTitle: "Current Affairs", description: "Monthly Current Affairs | Prelims + Mains" },
  modernHistory: { title: "MODERN INDIAN HISTORY", shortTitle: "Modern History", description: "Modern India | Prelims + Mains" },
  ancientHistory: { title: "ANCIENT INDIAN HISTORY", shortTitle: "Ancient History", description: "Ancient India | Prelims + Mains" },
  medievalHistory: { title: "MEDIEVAL INDIAN HISTORY", shortTitle: "Medieval History", description: "Medieval India | Prelims + Mains" },
  environment: { title: "ENVIRONMENT & ECOLOGY", shortTitle: "Environment", description: "Environment & Ecology | Prelims + Mains" },
  internationalRelations: { title: "INTERNATIONAL RELATIONS", shortTitle: "International Relations", description: "India and the World | GS Paper II" },
};

export function getSubjectContent(subject: Subject): SubjectContent {
  if (subject === "polity") return { title:"INDIAN POLITY", shortTitle:"Polity", description:subjectMeta.polity.description, chapters:polityChapters, groups:polityGroups, topics:polityChapters.map(() => []) };
  if (subject === "economy") return { title:"INDIAN ECONOMY", shortTitle:"Economy", description:subjectMeta.economy.description, chapters:economyData.map(c=>c.name), groups:economyGroups, topics:economyData.map(c=>c.topics) };
  return additionalSubjects[subject];
}

const STORAGE_KEY = "upscUltimateDashboardV3";

export function blankData(): SubjectState {
  return {
    chapterRevisions: {},
    chapterNotes: {},
    target: 2,
    revisionNotes: [],
    quickNotesHidden: false,
    revisions: [0, 0, 0, 0],
    checklist: [false, false, false, false, false, false],
  };
}

export function loadDatabase(): Database {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const normalize = (raw: Partial<SubjectState> & { notes?: string }): SubjectState => {
      const revisionNotes = Array.isArray(raw.revisionNotes)
        ? raw.revisionNotes
        : raw.notes?.trim()
          ? [{ id: `legacy-${Date.now()}`, text: raw.notes, hidden: false, createdAt: new Date().toISOString() }]
          : [];
      return {
        ...blankData(),
        ...raw,
        chapterRevisions: raw.chapterRevisions || {},
        chapterNotes: raw.chapterNotes || {},
        revisionNotes,
        checklist: raw.checklist || [false, false, false, false, false, false],
        revisions: raw.revisions || [0, 0, 0, 0],
        quickNotesHidden: Boolean(raw.quickNotesHidden),
      };
    };
    return Object.fromEntries(subjectOrder.map((key) => [key, normalize(saved[key] || {})])) as Database;
  } catch {
    return Object.fromEntries(subjectOrder.map((key) => [key, blankData()])) as Database;
  }
}

export const checklistLabels = [
  "Read the complete chapter",
  "Understand important concepts",
  "Prepare personal chapter notes",
  "Solve UPSC Prelims PYQs",
  "Connect current affairs",
  "Practise Mains questions",
];
export const revisionLabels = ["First Revision", "Second Revision", "Third Revision", "Final Revision"];
