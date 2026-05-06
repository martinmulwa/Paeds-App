import { Question } from '../types';

export const questions8: Question[] = [
  {
    id: 236, module: 'p_module2', type: 'recall',
    text: "During weeks 0–4 of embryonic development, which of the following accurately describes the embryo?",
    options: ["A. Sex becomes apparent, kidneys begin functioning, and the embryo weighs 60g","B. The embryo is bean-shaped (pigeon egg size), the CNS forms, the heart begins to beat, and limb buds appear; approximately 1 cm long","C. Major organs are fully formed and external genitalia are differentiated","D. Quickening is felt and the fetal heart can be heard by stethoscope"],
    correct: 1,
    explanation: "At <strong>0–4 weeks</strong>: the embryo is <strong>bean-shaped, approximately the size of a pigeon egg</strong>, and around <strong>1 cm long</strong>. Major early events include CNS formation, first heartbeat, and appearance of limb buds. Option A describes week 8–12. Option C describes week 4–8 (organs form but not fully differentiated until later). Option D describes weeks 16–20 (quickening).",
    tip: "Know all 5 developmental periods by size, length/weight, and key events. 0–4 weeks: 1 cm, bean-shaped, heart starts, CNS forms, limb buds appear.",
    memory: "0–4 weeks = '1 cm bean with a beating heart and CNS buds.' The smallest version of a human with a heartbeat."
  },
  {
    id: 237, module: 'p_module2', type: 'recall',
    text: "At 4–8 weeks of gestation, the embryo is approximately the size of a:",
    options: ["A. Pigeon egg (1 cm)","B. Chicken egg (3 cm, 4g)","C. Goose egg (10 cm, 60g)","D. Tennis ball"],
    correct: 1,
    explanation: "At <strong>4–8 weeks</strong>, the embryo is approximately the size of a <strong>chicken egg</strong>, measuring about <strong>3 cm and weighing 4g</strong>. Major organ systems form during this period (organogenesis), external genitalia are present but undifferentiated, and the embryo transitions from the most vulnerable phase of development to the early fetal period. A pigeon egg = 0–4 weeks (1 cm). A goose egg = 8–12 weeks (10 cm, 60g).",
    tip: "The size sequence is: Pigeon (0–4 wks), Chicken (4–8 wks), Goose (8–12 wks). Progressive egg sizes map to progressive developmental stages.",
    memory: "PCG: Pigeon → Chicken → Goose. Progressively bigger eggs = progressively bigger embryo."
  },
  {
    id: 238, module: 'p_module2', type: 'recall',
    text: "At which gestational period do kidneys begin to function, fetal circulation becomes active, and the sex of the fetus becomes apparent?",
    options: ["A. 4–8 weeks","B. 8–12 weeks","C. 12–16 weeks","D. 16–20 weeks"],
    correct: 1,
    explanation: "At <strong>8–12 weeks</strong>, several important milestones occur: <strong>kidneys begin to function</strong>, fetal circulation is established and active, and the <strong>sex of the fetus becomes apparent</strong> (external genitalia differentiate). Primitive reflexes are also present. The embryo is approximately 10 cm and 60 g (goose egg). Additionally, lanugo and meconium appear somewhat later (12–16 weeks).",
    tip: "8–12 weeks = kidneys function + sex apparent + fetal circulation active. This triad is a classic exam bundle. Also remember: at 8 wks, organogenesis is nearly complete.",
    memory: "'8–12: Kidney, Sex, Circulation' — the three K's of that trimester window: Kidneys work, Sex Known, Circulation Complete."
  },
  {
    id: 239, module: 'p_module2', type: 'recall',
    text: "During weeks 16–20 of fetal development, which of the following clinical findings would be EXPECTED?",
    options: ["A. Kidneys begin to function and sex becomes apparent","B. Meconium appears and lanugo develops; the fetus is visible on X-ray","C. Quickening (maternal perception of fetal movement) is felt and the fetal heart can be heard on auscultation; length approximately 20 cm and weight ~400g","D. The CNS forms and the heart begins to beat for the first time"],
    correct: 2,
    explanation: "At <strong>16–20 weeks</strong>, the two hallmark clinical events are: (1) <strong>quickening</strong> — the mother first feels fetal movements; and (2) the <strong>fetal heart can be heard on auscultation</strong> (by Pinard stethoscope). The fetus is approximately <strong>20 cm long and weighs ~400 g</strong>. Option B describes weeks 12–16. Option A is weeks 8–12. Option D is weeks 0–4.",
    tip: "Weeks 16–20: Quickening + fetal heart audible = the two defining clinical events. This is when pregnant women first feel their baby move and when midwives first hear the heartbeat.",
    memory: "16–20 = 'Feel and Hear' — the mother FEELS the baby (quickening) and the midwife HEARS the heart. 20 cm, 400 g."
  },
  {
    id: 240, module: 'p_module2', type: 'recall',
    text: "The umbilical vein, a unique vessel in fetal circulation, carries:",
    options: ["A. Deoxygenated blood from the fetus to the placenta","B. Oxygenated blood from the placenta to the fetus","C. Both oxygenated and deoxygenated blood in a concurrent flow","D. Only nutrients without oxygen — oxygen crosses separately via diffusion"],
    correct: 1,
    explanation: "The <strong>umbilical vein</strong> is the only vessel in the fetal body that carries <strong>fully oxygenated blood</strong> — from the placenta to the fetus. This is an important exception to the general anatomical rule (veins carry deoxygenated blood). There are two umbilical arteries (carrying deoxygenated blood from fetus to placenta) but only one umbilical vein. This makes the umbilical vein the most oxygen-rich vessel in the fetus.",
    tip: "EXCEPTION: Umbilical vein = oxygenated blood (opposite to the usual vein rule). In post-natal anatomy: veins carry deoxygenated blood. In fetal anatomy: the umbilical VEIN carries OXYGENATED blood.",
    memory: "'Umbilical Vein = Vital Oxygen' — VEIN but OXYGENATED. The one exception you must always remember."
  },
  {
    id: 241, module: 'p_module2', type: 'recall',
    text: "The ductus venosus connects which two structures in fetal circulation?",
    options: ["A. The pulmonary artery to the aorta","B. The right atrium to the left atrium","C. The umbilical vein to the inferior vena cava","D. The hypogastric arteries to the umbilical arteries"],
    correct: 2,
    explanation: "The <strong>ductus venosus</strong> connects the <strong>umbilical vein</strong> to the <strong>inferior vena cava (IVC)</strong>. It allows oxygenated blood from the placenta to bypass the portal circulation of the liver and enter the IVC directly, delivering highly oxygenated blood to the right atrium quickly. This is one of the three fetal circulation bypasses (ductus venosus, foramen ovale, ductus arteriosus).",
    tip: "Ductus Venosus = Umbilical Vein to IVC. Think: 'shortcut from umbilical vein to the heart's right side.' The liver gets the best blood BECAUSE of this connection.",
    memory: "'Ductus Venosus = Direct Vein to IVC.' V for Vein, V for Venous — both go through the ductus."
  },
  {
    id: 242, module: 'p_module2', type: 'recall',
    text: "The foramen ovale allows blood to shunt in which direction during fetal life?",
    options: ["A. From the left atrium to the right atrium","B. From the right atrium to the left atrium","C. From the pulmonary artery to the aorta","D. From the aorta to the pulmonary artery"],
    correct: 1,
    explanation: "The <strong>foramen ovale</strong> is an opening in the interatrial septum that allows blood to flow from the <strong>right atrium → left atrium</strong> (right-to-left shunt). This bypasses the non-functional fetal lungs. Since the lungs are not yet breathing, there is no reason for blood to enter the pulmonary circulation. The foramen ovale closes at birth when pressure changes occur as the lungs expand with the first breath.",
    tip: "Foramen ovale = RIGHT to LEFT atrial shunt. This bypasses the lungs (going right → left without going through pulmonary circulation). Always: Right atrium → foramen ovale → Left atrium.",
    memory: "'FO = From One atrium to another — right skips over to left.' The 'O' in foramen Ovale = Opening in the septum."
  },
  {
    id: 243, module: 'p_module2', type: 'recall',
    text: "The ductus arteriosus connects which two structures, and what is its functional purpose in fetal circulation?",
    options: ["A. Connects the umbilical vein to the IVC — to bypass hepatic circulation","B. Connects the right and left atria — to shunt blood away from the lungs","C. Connects the pulmonary artery to the aorta — to bypass the non-functional fetal lungs and deliver blood to the systemic circulation","D. Connects the aorta to the umbilical arteries — to return deoxygenated blood to the placenta"],
    correct: 2,
    explanation: "The <strong>ductus arteriosus</strong> connects the <strong>pulmonary artery to the aorta</strong>. Since the fetal lungs are not yet ventilated and offer high vascular resistance, most blood entering the pulmonary artery is shunted through the ductus arteriosus into the aorta, bypassing the pulmonary circulation. At birth, rising oxygen levels cause the ductus to constrict. Failure to close results in patent ductus arteriosus (PDA), a congenital heart defect.",
    tip: "Ductus Arteriosus = Pulmonary Artery → Aorta (bypasses lungs). Foramen Ovale = Right Atrium → Left Atrium (bypasses lungs differently). Both bypass the lungs but at different anatomical levels.",
    memory: "'Ductus Arteriosus = DA = Diverts Away from lungs' — Pulmonary artery → Aorta, skipping the lung vasculature."
  },
  {
    id: 244, module: 'p_module2', type: 'recall',
    text: "At term (full-term pregnancy), what is the ratio of fetal haemoglobin (HbF) to adult haemoglobin (HbA)?",
    options: ["A. HbF:HbA = 20:80","B. HbF:HbA = 50:50","C. HbF:HbA = 80:20","D. HbF is absent at term; only HbA is present"],
    correct: 2,
    explanation: "At <strong>term (36–40 weeks)</strong>, the ratio is <strong>HbF:HbA = 80:20</strong> — fetal haemoglobin still predominates. HbF has a higher affinity for oxygen than HbA, which is critical for extracting oxygen from maternal blood across the placenta. After birth, as the baby breathes independently, HbF is gradually replaced by HbA, dropping to only 1% by 6 months of age. Knowing the at-term ratio (80:20) and post-natal timeline is high yield.",
    tip: "At term: 80% HbF, 20% HbA. By 6 months after birth: only 1% HbF. The fetus needs HbF's higher oxygen affinity to extract O2 from the mother's lower-pressure placental blood.",
    memory: "'80:20 at term — F dominates at birth.' Think 80% Fetal at Full term. After 6 months, it flips entirely to adult HbA."
  },
  {
    id: 245, module: 'p_module2', type: 'recall',
    text: "By what postnatal age has fetal haemoglobin (HbF) dropped to only approximately 1%?",
    options: ["A. 2 months","B. 4 months","C. 6 months","D. 12 months"],
    correct: 2,
    explanation: "HbF decreases progressively after birth as the infant begins breathing and no longer needs placental oxygen transfer. By <strong>6 months of age</strong>, HbF is reduced to approximately <strong>1%</strong>. Adult HbA predominates from this point. Clinically, conditions like sickle cell disease (HbS) become symptomatic after 6 months because until then, HbF provides protective coverage against sickling.",
    tip: "HbF = 1% by 6 months. This explains why sickle cell disease, thalassaemia, and other haemoglobin disorders become clinically apparent AFTER 6 months — while HbF is high, they are masked.",
    memory: "'6 months = HbF is almost Gone.' The baby's fetal blood type disappears by half a year. Clinically critical for haemoglobin disorders."
  },
  {
    id: 246, module: 'p_module2', type: 'recall',
    text: "After birth, the umbilical vein undergoes permanent structural change and becomes:",
    options: ["A. Ligamentum arteriosum","B. Ligamentum teres (round ligament of the liver)","C. Ligamentum venosum","D. Fossa ovalis"],
    correct: 1,
    explanation: "At birth, blood flow through the umbilical vein ceases when the cord is cut. The umbilical vein obliterates and becomes the <strong>ligamentum teres</strong> (round ligament) of the liver. This fibrous remnant runs in the free edge of the falciform ligament to the liver. Each fetal circulatory structure becomes a specific adult ligament or remnant — knowing these conversions is high-yield.",
    tip: "Umbilical vein → Ligamentum teres. Ductus venosus → Ligamentum venosum. Ductus arteriosus → Ligamentum arteriosum. Foramen ovale → Fossa ovalis. Learn these 4 pairs.",
    memory: "'Vein becomes TERES' — UV → LT. Venosum = old ductus venosus. Arteriosum = old ductus arteriosus. Ovalis = old foramen ovale."
  },
  {
    id: 247, module: 'p_module2', type: 'recall',
    text: "After birth, the ductus arteriosus constricts and permanently becomes:",
    options: ["A. Ligamentum teres","B. Fossa ovalis","C. Ligamentum venosum","D. Ligamentum arteriosum"],
    correct: 3,
    explanation: "The <strong>ductus arteriosus</strong> constricts rapidly after birth in response to increased oxygen levels from the first breath. It permanently fibroses and becomes the <strong>ligamentum arteriosum</strong>, a fibrous band connecting the aorta and pulmonary artery. If the ductus fails to close (patent ductus arteriosus/PDA), a left-to-right shunt develops, causing a characteristic machinery murmur.",
    tip: "Ductus Arteriosus → Ligamentum Arteriosum. The 'a' connects: 'Arteriosus' → 'Arteriosum.' This conversion is triggered by oxygen — if premature birth or low O2, PDA can persist.",
    memory: "Arteriosus becomes Arteriosum — same root word, just changes from 'ductus' to 'ligamentum.' Think: DA grows up to become LA."
  },
  {
    id: 248, module: 'p_module2', type: 'recall',
    text: "What is the normal volume range of amniotic fluid?",
    options: ["A. 100–300 ml","B. 200–500 ml","C. 500–1500 ml","D. 1500–3000 ml"],
    correct: 2,
    explanation: "Normal amniotic fluid volume is <strong>500–1500 ml</strong>. Amniotic fluid is contained within the amnion (inner membrane) and serves multiple functions: cushioning the fetus against trauma, maintaining a constant temperature, allowing fetal movement for musculoskeletal development, and lung development (fetus 'breathes' fluid). Polyhydramnios (>2000 ml) suggests fetal swallowing problems; oligohydramnios (<500 ml) suggests renal or urinary tract issues.",
    tip: "500–1500 ml = normal amniotic fluid. Outside this range: polyhydramnios or oligohydramnios. Both have clinical significance and are tested.",
    memory: "'5 to 15 hundred ml' — half a litre to one and a half litres. The amnion holds enough fluid to float and cushion a full-term fetus."
  },
  {
    id: 249, module: 'p_module2', type: 'recall',
    text: "During weeks 3–13 of fetal development, fetal haemoglobin (HbF) is primarily produced by which structure?",
    options: ["A. Bone marrow","B. Spleen","C. Yolk sac","D. Liver only"],
    correct: 2,
    explanation: "HbF production during <strong>weeks 3–13</strong> occurs primarily in the <strong>yolk sac</strong>. From weeks 5–36, the liver takes over as the main production site. After birth, the bone marrow becomes the definitive site of haematopoiesis. This sequential shift (yolk sac → liver → bone marrow) is an important embryological timeline for haematology questions.",
    tip: "HbF production site sequence: Yolk sac (wks 3–13) → Liver (wks 5–36) → Bone marrow (postnatal). The yolk sac is the EARLIEST haematopoietic organ.",
    memory: "'YLB: Yolk sac → Liver → Bone marrow.' Three stations of blood production, from earliest to final."
  },
  {
    id: 250, module: 'p_module2', type: 'recall',
    text: "The chorion membrane of the placenta is BEST described as:",
    options: ["A. Smooth, tough, and translucent — on the fetal side, containing amniotic fluid","B. Opaque, thick, and friable — on the maternal side, enclosing the amnion and embryo","C. A thin, permeable membrane directly surrounding and touching the fetus","D. An inner membrane that produces amniotic fluid"],
    correct: 1,
    explanation: "The <strong>chorion</strong> is the <strong>outer</strong> embryonic membrane. It is described as <strong>opaque, thick, and friable</strong> and is on the <strong>maternal side</strong> of the placenta. It encloses the amnion, embryo, and yolk sac. The <strong>amnion</strong> (inner membrane) is the one that is smooth, tough, translucent, and directly on the fetal side, containing amniotic fluid (500–1500 ml). Clinically, distinguishing chorion from amnion is important for procedures like amniocentesis.",
    tip: "Chorion = Outer, Opaque, thick. Amnion = Inner, translucent, smooth, contains amniotic fluid. COAT: Chorion Outer, Amnion Translucent.",
    memory: "'Chorion is the outer COAT — opaque and thick like a winter jacket. Amnion is the soft inner lining — smooth and translucent.'"
  },
  {
    id: 251, module: 'p_module2', type: 'recall',
    text: "Fetal viability (the ability to survive outside the uterus) is possible from approximately which gestational age?",
    options: ["A. 18–20 weeks","B. 20–24 weeks","C. 25–28 weeks","D. 30–32 weeks"],
    correct: 2,
    explanation: "Fetal viability becomes possible at approximately <strong>25–28 weeks</strong> of gestation, though with intensive neonatal care. Before this point, lung development is insufficient for gas exchange. At 25–28 weeks, surfactant production has begun, and survival is possible in a NICU. Term is 36–40 weeks (3–3.5 kg, 50 cm). Survival rates increase significantly with each additional week beyond 25.",
    tip: "Viability = 25–28 weeks. Term = 36–40 weeks. Pre-viable = before 25 weeks. These boundaries are critical for counseling parents about premature deliveries.",
    memory: "'25–28 = The Viability Window.' Before 25 weeks: survival is rare without extraordinary measures. After 28: chances improve significantly."
  },
  {
    id: 252, module: 'p_module2', type: 'recall',
    text: "The pre-embryonic period is defined as lasting how long, and what marks its END?",
    options: ["A. First 4 weeks; ends with the formation of the blastocyst","B. First 2 weeks; ends with the appearance of the primitive streak on day 15","C. First 8 weeks; ends when all major organs have formed","D. Days 6–11; ends when implantation is complete"],
    correct: 1,
    explanation: "The <strong>pre-embryonic period</strong> lasts for the <strong>first 2 weeks</strong> post-fertilization and ends with the <strong>appearance of the primitive streak on day 15</strong>. During this period, cleavage, morula formation, blastocyst development, and implantation all occur. The primitive streak marks the beginning of gastrulation — the formation of the three germ layers — and therefore the start of the true embryonic period.",
    tip: "Pre-embryonic = 2 weeks, ends at day 15 (primitive streak). Embryonic period = weeks 3–8 (organogenesis). Fetal period = week 9 onwards.",
    memory: "'Pre-embryonic is 2-weeks, primitive streak day 15 — that's when the embryo officially 'starts' building organs.'"
  },
  {
    id: 253, module: 'p_module2', type: 'recall',
    text: "During weeks 12–16 of fetal development, which THREE features are characteristic?",
    options: ["A. CNS formation, first heartbeat, limb buds appear","B. Sex becomes apparent, kidneys function, primitive reflexes present","C. The fetus is visible on X-ray, meconium is present in the intestines, and lanugo (fine hair) appears","D. Quickening is felt and the fetal heart can be heard by auscultation"],
    correct: 2,
    explanation: "At <strong>12–16 weeks</strong>: (1) the fetus is <strong>visible on X-ray</strong> (bone ossification is sufficient); (2) <strong>meconium</strong> is present in the intestines (first stool, formed from swallowed amniotic fluid); (3) <strong>lanugo</strong> (fine downy body hair) appears. At this stage, the fetus is approximately 15 cm and 170 g. Option A = 0–4 weeks. Option B = 8–12 weeks. Option D = 16–20 weeks.",
    tip: "12–16 weeks: X-ray visible + meconium + lanugo. Think: at this stage the baby is starting to look more like a baby — visible on imaging, with hair and intestinal contents.",
    memory: "'12–16: X-ray, Meconium, Lanugo' — XML: X-rays show bones, Meconium forms in gut, Lanugo covers skin."
  },
  {
    id: 254, module: 'p_module2', type: 'critical',
    text: "In fetal circulation, why do the UPPER limbs and brain receive more highly oxygenated blood than the LOWER limbs?",
    options: ["A. Upper limbs are closer to the placenta and receive oxygenated blood before the lower limbs","B. The most oxygenated blood from the left ventricle enters the ascending aorta and is distributed to the head and upper limbs first; less oxygenated blood from the right ventricle mixes into the descending aorta via the ductus arteriosus, supplying the lower body","C. The foramen ovale specifically directs oxygenated blood toward the subclavian arteries supplying the upper limbs","D. Fetal haemoglobin selectively binds oxygen in upper limb vessels due to temperature gradients"],
    correct: 1,
    explanation: "This requires understanding the complete fetal circulation pathway. Oxygenated blood from the placenta enters the right atrium, crosses the <strong>foramen ovale</strong> to the left atrium, enters the left ventricle, and is pumped into the <strong>ascending aorta</strong> — supplying the brain and upper limbs with the most oxygenated blood. Deoxygenated blood from the upper body returns to the right ventricle, is pumped into the pulmonary artery, and via the <strong>ductus arteriosus</strong> enters the <strong>descending aorta</strong> — mixing with (and diluting) whatever oxygenated blood is there. This 'mixing' effect means lower limbs get less well-oxygenated blood. This explains why upper limbs are more developed than lower limbs at birth.",
    tip: "Trace the pathway: placenta → umbilical vein → ductus venosus → IVC → right atrium → foramen ovale → left atrium → left ventricle → ascending aorta → BRAIN + UPPER LIMBS (most O2). The ductus arteriosus dumps mixed blood into the descending aorta.",
    memory: "'Brain and Arms First' — fetal circulation is designed so the brain and upper limbs get the premium oxygen, because brain development is the priority."
  },
  {
    id: 255, module: 'p_module2', type: 'critical',
    text: "A premature neonate is found to have a persistent patent foramen ovale (PFO) at 2 weeks of life. The nurse understands that this failure of closure MOST likely leads to:",
    options: ["A. Complete absence of cardiac output — the infant would not survive without surgical correction","B. Right-to-left shunting of deoxygenated blood from the right atrium to the left atrium, potentially causing cyanosis, since the pressure change needed for closure has not been maintained","C. Left-to-right shunting causing increased pulmonary blood flow and respiratory failure","D. Normal circulation because the foramen ovale is redundant once the ductus arteriosus closes"],
    correct: 1,
    explanation: "The foramen ovale normally closes at birth when left atrial pressure rises above right atrial pressure (due to increased pulmonary blood flow with the first breath). In a premature infant, this pressure change may be insufficient or delayed. If the FO remains open, <strong>right-to-left shunting</strong> of deoxygenated blood occurs — mixing into the systemic circulation and causing <strong>cyanosis</strong>. This is called a 'right-to-left shunt' because blood moves from the higher-pressure right side to the left side. Note: in adults with PFO, the shunt may be left-to-right (since adult left pressure is higher) — but in neonates with transitional circulation, it's right-to-left.",
    tip: "In fetal life: foramen ovale is right-to-left (that's normal). After birth: it should close. If it persists in a neonate, right-to-left shunting continues = cyanosis. Distinguish from PDA which causes left-to-right shunting.",
    memory: "'PFO = Persistent Fetal Opening = Ongoing cyanosis.' The hole that should close keeps letting blue blood into the red side."
  },
  {
    id: 256, module: 'p_module2', type: 'critical',
    text: "A pregnant woman is found to have taken a known teratogenic antibiotic during weeks 5–7 of gestation. The nurse recognises that the greatest risk of structural birth defects is because this timing coincides with:",
    options: ["A. The pre-embryonic period — only cell division has occurred and no organs have formed yet, so risk is minimal","B. The early fetal period — organs are fully formed by 5 weeks and are no longer vulnerable","C. The height of organogenesis (weeks 4–8), when all major organ systems are actively forming and are maximally vulnerable to teratogenic disruption","D. The period when quickening occurs, making the fetus large enough to be affected by medications"],
    correct: 2,
    explanation: "Weeks 4–8 are the <strong>critical period of organogenesis</strong> — all major organ systems (heart, CNS, limbs, face, genitourinary) are actively forming during this window. Teratogens during this period can disrupt organ formation, causing structural birth defects. The pre-embryonic period (weeks 1–2) is actually quite resistant — an 'all or nothing' response (either the embryo dies or survives unaffected). The fetal period (weeks 9+) is less vulnerable to structural defects but still susceptible to growth restriction and functional impairment.",
    tip: "Organogenesis = weeks 4–8 = most vulnerable to teratogens. Pre-embryonic (wks 1–2) = all-or-nothing. Fetal period (wks 9+) = growth/functional effects, not structural.",
    memory: "'Weeks 4–8: ORGAN danger zone.' If a teratogen hits during this window, it hits organs being BUILT. Timing is everything in teratology."
  },
  {
    id: 257, module: 'p_module2', type: 'critical',
    text: "A first-year nursing student asks why the fetal liver matures early and seems to receive the purest (most oxygenated) blood in fetal circulation. The BEST explanation is:",
    options: ["A. The liver is adjacent to the foramen ovale and receives blood directly from the left atrium","B. Oxygenated blood from the umbilical vein enters via the ductus venosus into the IVC, and a significant proportion of this highly oxygenated blood preferentially streams toward the left atrium — but critically, the liver branches off from the umbilical vein BEFORE the ductus venosus, receiving the freshest oxygenated blood first","C. The liver receives blood from the ductus arteriosus before any other abdominal organ","D. The yolk sac is adjacent to the liver and directly transfers oxygen to it during early development"],
    correct: 1,
    explanation: "In fetal circulation, the umbilical vein (carrying oxygenated placental blood) passes through the liver BEFORE dividing — the liver branches receive the most oxygen-rich blood. Some blood also passes through the ductus venosus to reach the IVC. This early and rich oxygenation facilitates the liver's early metabolic maturity, making it the first visceral organ to function. The liver's early maturation is essential for processing nutrients absorbed from the yolk sac and producing clotting factors.",
    tip: "Follow the umbilical vein path: placenta → umbilical vein → liver branches (rich O2) → ductus venosus → IVC. The liver is the first stop on the oxygenated blood highway.",
    memory: "'Liver is the VIP First Stop on the oxygen highway from the placenta.' Freshest blood hits the liver before anyone else."
  }
];
