import { Question } from '../types';

export const questions: Question[] = [
  // MODULE 1 — GROWTH, DEVELOPMENT & PRINCIPLES
  {
    id:1, module:'module1', type:'recall',
    text:"Which of the following BEST defines 'growth' in the context of child development?",
    options:["A. A qualitative increase in functional abilities","B. A quantitative increase in physical size that can be measured","C. The biological unfolding of genetic potential","D. The sequential acquisition of motor skills"],
    correct:1,
    explanation:"Growth specifically refers to <strong>quantitative</strong> changes — measurable increases in size such as height, weight, and head circumference. This distinguishes it from development (qualitative skill acquisition) and maturation (biological unfolding). When you see 'measurable' or 'quantitative,' think GROWTH.",
    tip:"Remember: Growth = numbers you can weigh or measure. If a question asks about inches or kilograms, that's growth territory.",
    memory:"Growth = Gigantic size (Quantitative). Development = Dancing skills (Qualitative). Maturation = Movies playing (Biological)."
  },
  {
    id:2, module:'module1', type:'recall',
    text:"A nurse explains to a student that 'development' differs from 'growth.' Which statement CORRECTLY describes development?",
    options:["A. It refers exclusively to weight gain during the first year of life","B. It is the biological unfolding driven solely by genetics","C. It is a qualitative increase in function, complexity, and skill","D. It can only be measured using standardized physical tools"],
    correct:2,
    explanation:"Development refers to <strong>qualitative</strong> changes — improvements in function, skill, and complexity. Unlike growth, you cannot simply weigh or measure development; it involves observable behavioural and functional changes such as learning to walk, talk, or reason. Maturation (not development) is the genetically-driven biological unfolding.",
    tip:"Qualitative = quality of performance. Developmental milestones (sitting, walking, talking) are the hallmarks of development.",
    memory:"Development = Dancing skills. You improve the *quality* of your dance, not the *quantity*."
  },
  {
    id:3, module:'module1', type:'recall',
    text:"Which term describes the biological unfolding of an individual's genetic potential that occurs naturally and without teaching?",
    options:["A. Growth","B. Development","C. Maturation","D. Acculturation"],
    correct:2,
    explanation:"<strong>Maturation</strong> is the natural, biologically programmed unfolding of genetic potential. It happens without specific teaching or experience — for example, the appearance of secondary sex characteristics at puberty. Growth measures size; development measures skill; maturation measures biological readiness.",
    tip:"Maturation is 'nature's clock.' It happens regardless of environment, unlike development which can be shaped by experience.",
    memory:"Maturation = Movies playing (it runs on its own schedule)."
  },
  {
    id:4, module:'module1', type:'critical',
    text:"A 10-month-old infant is unable to sit independently. The nurse recognises this as a potential developmental concern because:",
    options:["A. Growth follows a cephalocaudal pattern and the brain hasn't matured","B. Development follows a predictable sequence and sitting alone should occur by 6 months","C. Infants triple their birth weight by 10 months, enabling sitting","D. The toddler stage begins at 1 year, so 10 months is still within normal limits"],
    correct:1,
    explanation:"One of the universal principles of development is that it follows a <strong>predictable, sequential pattern</strong>. Independent sitting is a milestone expected at approximately 6 months. An inability to sit alone by 9–10 months is a red flag (the '9-1-15-18-24' rule: no sitting by 9 months = red flag). Option A confuses cephalocaudal growth direction with developmental sequencing. Option C mixes growth parameters with motor milestones.",
    tip:"Red flag rule: Can't sit alone by 9 months → flag it. The sequence is predictable, so delays are clinically significant.",
    memory:"'Nine sits' — if baby can't sit by nine months, something needs checking."
  },
  {
    id:5, module:'module1', type:'recall',
    text:"Which principle of growth and development states that all children pass through the same developmental stages but at different speeds?",
    options:["A. Continuous process","B. Predictable sequence","C. Variable rate","D. Each stage affects the next"],
    correct:2,
    explanation:"The <strong>variable rate</strong> principle acknowledges that while the sequence of development is universal, the pace at which children move through stages varies between individuals and even within the same child (e.g., rapid growth spurts vs. slower periods). The predictable sequence principle addresses the ORDER, not the SPEED.",
    tip:"Sequence = order (same for everyone). Rate = speed (different for everyone). These two principles are commonly confused in exam questions.",
    memory:"Sequence: everyone walks before they run. Rate: some learn to walk at 10 months, others at 15 months."
  },
  {
    id:6, module:'module1', type:'recall',
    text:"The principle that early developmental stages influence all subsequent stages is BEST described as:",
    options:["A. Variable rate","B. Continuous process","C. Individual variation","D. Each stage affects the next"],
    correct:3,
    explanation:"The principle that '<strong>each stage affects the next</strong>' (also described as the cumulative or sequential nature of development) means that successful mastery of early stages is foundational for later ones. For example, a child who cannot sit will have difficulty learning to crawl or walk — each stage builds on its predecessor.",
    tip:"Think of development as a staircase — you can't safely reach step 5 without having climbed steps 1–4.",
    memory:"Development is like chapters in a book — chapter 3 makes no sense without having read chapters 1 and 2."
  },
  {
    id:7, module:'module1', type:'recall',
    text:"A baby first gains control of head movements, then the trunk, and eventually the legs. This pattern of development is called:",
    options:["A. Proximodistal","B. General to specific","C. Cephalocaudal","D. Distal to proximal"],
    correct:2,
    explanation:"<strong>Cephalocaudal</strong> development proceeds from head (cephalo) to toe (caudal). Infants gain head control first (2 months), then trunk control, and finally lower limb coordination. This is why a baby can hold its head up long before it can walk. Proximodistal proceeds from the midline outward.",
    tip:"'Cephalo' = head, 'caudal' = tail. Head control → trunk control → leg control. Every time.",
    memory:"'Chief to Private': Head gives orders first, the feet follow orders last."
  },
  {
    id:8, module:'module1', type:'recall',
    text:"An infant first controls the shoulder, then the elbow, then the wrist, and finally the fingers. Which directional pattern does this represent?",
    options:["A. Cephalocaudal","B. Proximodistal","C. General to specific","D. Sequential to cumulative"],
    correct:1,
    explanation:"<strong>Proximodistal</strong> development proceeds from the centre (proximal) of the body outward to the extremities (distal). Shoulder → elbow → wrist → fingers perfectly illustrates this pattern. Cephalocaudal is head-to-toe; general to specific refers to gross motor before fine motor skill development.",
    tip:"Proximal = close to the midline. Distal = far from the midline. Think: 'from the spine out to the fingertips.'",
    memory:"'Pizza centre to crust': you develop control from the centre outward."
  },
  {
    id:9, module:'module1', type:'recall',
    text:"A child first waves both arms before being able to pick up a small block with two fingers. This illustrates which developmental pattern?",
    options:["A. Cephalocaudal","B. Proximodistal","C. General to specific","D. Variable rate"],
    correct:2,
    explanation:"<strong>General to specific</strong> refers to the progression from gross, whole-body movements to fine, precise motor actions. Bilateral arm waving (gross) precedes refined pincer grasp (fine/specific). This is distinct from proximodistal (which is about midline to periphery) and cephalocaudal (head to toe).",
    tip:"General = big, whole-body movements. Specific = small, precise movements. Gross motor always precedes fine motor.",
    memory:"'Gross to Specific movements' — from big sweeps to tiny pinches."
  },
  {
    id:10, module:'module1', type:'critical',
    text:"A nurse is assessing growth and development. Which of the following factors would be classified as a POSTNATAL INTERNAL factor affecting development?",
    options:["A. Maternal nicotine use during pregnancy","B. Family socioeconomic status","C. Hormonal levels in the growing child","D. Climate and geographic location"],
    correct:2,
    explanation:"Internal postnatal factors affecting development include <strong>hormones, intelligence, and emotions</strong> (HIE). These are factors inside the child after birth. Maternal nicotine use is a prenatal environmental factor. Family socioeconomic status and climate are external postnatal factors. The distinction between internal vs. external and prenatal vs. postnatal is high-yield for exams.",
    tip:"Internal postnatal = inside the child AFTER birth (hormones, IQ, emotions). External postnatal = outside the child after birth (family, nutrition, socioeconomics, climate).",
    memory:"Internal postnatal factors: HIE = Hormones, Intelligence, Emotions."
  },
  {
    id:11, module:'module1', type:'recall',
    text:"Which of the following is a PRENATAL maternal factor that can negatively affect fetal development?",
    options:["A. Emotional stress during adolescence","B. Low family socioeconomic status after birth","C. Toxoplasma gondii infection during pregnancy","D. Inadequate nutrition during the toddler stage"],
    correct:2,
    explanation:"Toxoplasma gondii is one of the TORCHES infections (Toxoplasmosis, Other, Rubella, Cytomegalovirus, Herpes Simplex) that can cross the placenta and cause significant fetal harm. Prenatal maternal factors include malnutrition, infections (TORCHES), nicotine/substances, teratogenic exposures, and maternal illness (e.g., diabetes). The other options are postnatal or non-prenatal.",
    tip:"TORCHES = prenatal infections. Any question listing maternal infections during pregnancy = prenatal environmental factor.",
    memory:"TORCHES: Toxoplasmosis, Other (syphilis/varicella), Rubella, Cytomegalovirus, Herpes Simplex."
  },
  {
    id:12, module:'module1', type:'critical',
    text:"A mother asks why her two children, raised in the same home, have different personalities and learning speeds. The nurse's BEST explanation is based on which principle?",
    options:["A. Cephalocaudal development","B. Individual variation in the rate and pattern of development","C. The continuous and never-ending process of development","D. The predictable sequence of developmental stages"],
    correct:1,
    explanation:"<strong>Individual variation</strong> recognises that each child is unique — even siblings sharing the same environment differ due to genetic endowment, temperament, and subtle differences in experience. Development is predictable in sequence but variable in rate and individual expression. This principle is foundational to the nurse's role in assessment without over-pathologising normal differences.",
    tip:"Individual variation ≠ abnormality. When a parent compares siblings, think: same sequence, different pace and style.",
    memory:"Each child is their own person — same staircase (sequence), different step size (rate)."
  },
  {
    id:13, module:'module1', type:'recall',
    text:"Which type of development involves changes in thinking, reasoning, and problem-solving abilities?",
    options:["A. Motor development","B. Social development","C. Cognitive development","D. Emotional development"],
    correct:2,
    explanation:"<strong>Cognitive development</strong> encompasses changes in intellectual processes — thinking, reasoning, memory, and problem-solving. Motor = movement. Social = relationships. Emotional = feelings and emotional regulation. These four categories (Motor, Cognitive, Emotional, Social) comprise the main types of development.",
    tip:"Cognitive development is Piaget's domain — it's all about HOW the child thinks, not how they feel or move.",
    memory:"MCES: Motor, Cognitive, Emotional, Social — the four development types."
  },
  {
    id:14, module:'module1', type:'recall',
    text:"Which developmental stage spans from 13 to 18 years of age?",
    options:["A. Middle childhood","B. Pre-school","C. Late childhood","D. Adolescence"],
    correct:3,
    explanation:"<strong>Adolescence</strong> (also called late childhood in some frameworks) spans ages 13–18 years. The six developmental stages in sequence are: Prenatal → Infancy (birth–1 year) → Toddler (1–3 years) → Pre-school (3–6 years) → Middle childhood/School age (6–12 years) → Adolescence (13–18 years).",
    tip:"Memorise the age boundaries: 1-3 (Toddler), 3-6 (Pre-school), 6-12 (School age), 13-18 (Adolescence).",
    memory:"Ages: '1, 3, 6, 12, 18' are the dividing lines for developmental stages."
  },
  {
    id:15, module:'module1', type:'recall',
    text:"The toddler developmental stage is defined as occurring between:",
    options:["A. Birth to 1 year","B. 1 to 3 years","C. 3 to 6 years","D. 6 to 12 years"],
    correct:1,
    explanation:"The <strong>toddler stage</strong> spans ages 1–3 years. This is a critical period for motor development (walking, running), language acquisition, and the beginning of autonomy. It follows infancy (birth–1 year) and precedes the preschool stage (3–6 years).",
    tip:"'Toddler' literally means a child who toddles (walks unsteadily) — this typically begins around 12 months.",
    memory:"1 to 3 = Toddler. Three to six = Pre-school. A child starts preschool around age 3."
  },
  {
    id:16, module:'module1', type:'critical',
    text:"A nurse is providing age-appropriate care to a hospitalised patient. Which aspect of nursing care is MOST directly supported by knowledge of growth and development principles?",
    options:["A. Determining the correct IV fluid type based on electrolyte levels","B. Administering medications using the five rights of medication safety","C. Developing a care plan that uses age-appropriate communication and interventions","D. Documenting vital signs in the patient's electronic health record"],
    correct:2,
    explanation:"Knowledge of growth and development directly informs <strong>care planning</strong> — the nurse uses developmental knowledge to select age-appropriate communication strategies, pain assessment tools, play therapy, and education approaches (the 'C' in CAPE). While the other options are critical nursing skills, they are not directly derived from developmental principles.",
    tip:"CAPE (Care planning, Assessment, Parent education, Early detection) represents the nursing importance of developmental knowledge. 'C' = care planning = the most direct application.",
    memory:"CAPE: every letter is a reason nurses must know development."
  },

  // MODULE 2 — EMBRYONIC DEVELOPMENT & FETAL CIRCULATION
  {
    id:17, module:'module2', type:'recall',
    text:"What is the correct sequence of early embryonic development following fertilisation?",
    options:["A. Zygote → Blastocyst → Morula → Implantation","B. Zygote → Morula → Blastocyst → Implantation","C. Blastocyst → Zygote → Morula → Organogenesis","D. Morula → Zygote → Blastocyst → Cleavage"],
    correct:1,
    explanation:"The correct sequence after fertilisation is: <strong>Fertilisation → Cleavage/Mitosis → Morula → Blastocyst → Implantation → Organogenesis → Fetal Growth → Birth → Adaptation</strong>. The single-celled zygote undergoes cleavage (mitotic divisions) to form the morula (solid ball of cells), which then hollows out to become the blastocyst. Implantation occurs around day 6.",
    tip:"Think 'Zygote → M for Morula → B for Blastocyst → I for Implantation.' The order ZMB-I is testable.",
    memory:"'My Baby Grows Into Fantastic Children' maps Morula, Blastocyst, organogenesis, fetal growth, birth."
  },
  {
    id:18, module:'module2', type:'recall',
    text:"At approximately which day post-fertilisation does implantation of the blastocyst into the uterine wall begin?",
    options:["A. Day 2","B. Day 4","C. Day 6","D. Day 10"],
    correct:2,
    explanation:"Implantation begins at approximately <strong>Day 6</strong> post-fertilisation. By this point, the blastocyst has reached the uterine cavity and begins to embed into the endometrial lining. This timing is clinically important because early pregnancy tests detect hCG, which is produced shortly after implantation.",
    tip:"Day 6 = implantation begins. This is a specific, testable number. Associate it with 'Day 6, site found.'",
    memory:"Day 6 = blastocyst 'moves in' to its new home (the endometrium)."
  },
  {
    id:19, module:'module2', type:'recall',
    text:"The period of organogenesis (organ formation) primarily occurs during which weeks of development?",
    options:["A. Weeks 1–4","B. Weeks 2–8","C. Weeks 9–20","D. Weeks 20–40"],
    correct:1,
    explanation:"<strong>Organogenesis</strong> (formation of all major organs and body systems) primarily occurs during <strong>weeks 2–8</strong> of embryonic development. This is the most critical period of vulnerability to teratogens (drugs, infections, radiation). After week 8, the embryo becomes a fetus and the primary concern shifts from organ formation to growth and maturation.",
    tip:"Weeks 2–8 = organogenesis = the most teratogen-sensitive period. Exposure during this window causes the most severe malformations.",
    memory:"'Construction phase' = weeks 2–8. If the construction blueprint is disrupted here, the whole building is affected."
  },
  {
    id:20, module:'module2', type:'recall',
    text:"Which germ layer gives rise to the skin, nervous system, and sensory organs?",
    options:["A. Endoderm","B. Mesoderm","C. Ectoderm","D. Trophoblast"],
    correct:2,
    explanation:"The <strong>ectoderm</strong> (outer layer) gives rise to structures on the exterior: the skin, nervous system, and sensory organs (eyes, ears). The mesoderm forms the middle structures (muscles, bones, heart, blood vessels). The endoderm forms the inner structures (gastrointestinal tract, liver, lungs, pancreas).",
    tip:"Ectoderm = Exterior. Mesoderm = Middle. Endoderm = Entrails. Match the first letter to the location.",
    memory:"'Every Mother Eats': Ectoderm = Exterior, Mesoderm = Middle, Endoderm = Entrails."
  },
  {
    id:21, module:'module2', type:'recall',
    text:"A developing heart defect would most likely originate from disruption to which embryonic germ layer?",
    options:["A. Ectoderm","B. Mesoderm","C. Endoderm","D. Syncytiotrophoblast"],
    correct:1,
    explanation:"The <strong>mesoderm</strong> gives rise to the heart, blood vessels, muscles, and bones. Therefore, congenital heart defects most commonly originate from mesodermal disruptions during organogenesis. The ectoderm forms skin and the nervous system; the endoderm forms the gut and lungs.",
    tip:"Heart = mesodermal. If a question mentions structural heart, skeletal muscle, or bone defect, think mesoderm.",
    memory:"Mesoderm = Middle = Muscle + Heart. The heart is literally in the middle of the body."
  },
  {
    id:22, module:'module2', type:'recall',
    text:"Which trophoblast layer is responsible for producing human chorionic gonadotropin (hCG)?",
    options:["A. Syncytiotrophoblast","B. Cytotrophoblast","C. Mesoderm layer of the trophoblast","D. Amnion"],
    correct:1,
    explanation:"The <strong>cytotrophoblast</strong> acts as a chemical factory and produces hCG (human chorionic gonadotropin). hCG is the hormone detected by pregnancy tests. The syncytiotrophoblast, by contrast, forms the supply line (chorionic villi) that interfaces with maternal blood for nutrient and gas exchange.",
    tip:"Cyto = creates Your Test result (hCG). Syncytio = Syncs with mom's blood (nutrient exchange). These two are frequently confused.",
    memory:"CYTOtrophoblast = Creates Your Test Outcome (hCG for your pregnancy test)."
  },
  {
    id:23, module:'module2', type:'recall',
    text:"The chorion membrane is correctly described as:",
    options:["A. A transparent, smooth inner membrane directly surrounding the fetus","B. An outer, opaque, friable membrane that covers all other fetal membranes","C. The layer that produces amniotic fluid","D. A membrane exclusive to the fetal side of the placenta"],
    correct:1,
    explanation:"The <strong>chorion</strong> is the outer, opaque (not see-through), and friable (crumbly) membrane that envelops the entire gestational sac. In contrast, the amnion is the inner membrane — smooth, transparent, and directly surrounding the fetus and amniotic fluid. These distinctions are tested clinically (e.g., chorioamnionitis, rupture of membranes).",
    tip:"Chorion = COAT (outer, opaque, covers all). Amnion = INSIDE (smooth, transparent, around baby).",
    memory:"Chorion = Cloud-like (opaque), Crumbly (friable), Covers all. Amnion = Almost see-through, Around baby, Always smooth."
  },
  {
    id:24, module:'module2', type:'recall',
    text:"Amniotic fluid serves which of the following primary functions?",
    options:["A. Provides direct nutritional transfer from mother to fetus","B. Produces fetal hemoglobin (HbF) for improved oxygen carrying","C. Provides buoyancy, cushioning, temperature regulation, and prevents adhesions","D. Acts as the primary site of gas exchange between fetal and maternal blood"],
    correct:2,
    explanation:"Amniotic fluid functions include: <strong>Buoyancy</strong> (weightlessness for the fetus), <strong>Anti-adhesion</strong> (prevents parts from sticking), <strong>Temperature regulation</strong>, <strong>Cushioning</strong> (protects from trauma), and <strong>Hydration</strong>. Nutritional transfer and gas exchange occur at the placenta; HbF is produced by the fetal liver.",
    tip:"Normal amniotic fluid volume is approximately 500–1500 mL. BATCH = Buoyancy, Anti-adhesion, Temperature, Cushioning, Hydration.",
    memory:"BATCH: every letter is a protective function of amniotic fluid."
  },
  {
    id:25, module:'module2', type:'recall',
    text:"Which vessel in the fetal circulation is the ONLY vessel that carries fully oxygenated blood?",
    options:["A. Umbilical arteries","B. Pulmonary vein","C. Umbilical vein","D. Ductus arteriosus"],
    correct:2,
    explanation:"The <strong>umbilical vein</strong> is the only vessel in fetal circulation that carries fully oxygenated blood (~80% saturation) from the placenta to the fetus. This is the opposite of adult anatomy, where veins carry deoxygenated blood. The two umbilical arteries carry deoxygenated blood away from the fetus back to the placenta.",
    tip:"This is a classic 'trick': in fetal circulation, the vein is oxygenated and the arteries are deoxygenated — the OPPOSITE of adult anatomy.",
    memory:"Umbilical VEIN = goes UP to the fetus carrying oxygen. Umbilical ARTERIES = go away, carrying waste."
  },
  {
    id:26, module:'module2', type:'recall',
    text:"The foramen ovale in fetal circulation allows blood to:",
    options:["A. Bypass the liver via a direct channel to the inferior vena cava","B. Bypass the lungs by allowing blood to pass directly from the right atrium to the left atrium","C. Bypass the pulmonary artery by connecting it to the aorta","D. Return deoxygenated blood to the placenta via the umbilical arteries"],
    correct:1,
    explanation:"The <strong>foramen ovale</strong> is an opening in the interatrial septum that allows blood to flow from the right atrium directly to the left atrium, bypassing the right ventricle and pulmonary circulation. Since the fetal lungs are fluid-filled and non-functional, this shunt is essential to redirect blood to the systemic circulation.",
    tip:"Foramen ovale = hole in the heart wall (atria). At birth, when the baby's first breath raises left atrial pressure, this hole closes. Failure = patent foramen ovale (PFO).",
    memory:"Foramen Ovale = 'Forget the right ventricle' — skip straight to the left atrium."
  },
  {
    id:27, module:'module2', type:'recall',
    text:"The ductus arteriosus connects which two structures in fetal circulation?",
    options:["A. Right ventricle and left ventricle","B. Umbilical vein and inferior vena cava","C. Pulmonary artery and aorta","D. Right atrium and left atrium"],
    correct:2,
    explanation:"The <strong>ductus arteriosus</strong> connects the pulmonary artery to the aorta, allowing most blood to bypass the non-functional lungs and enter the systemic circulation directly. At birth, rising oxygen levels and prostaglandin changes cause it to constrict and eventually become the ligamentum arteriosum. Failure = patent ductus arteriosus (PDA).",
    tip:"PDA is a common congenital defect in premature infants because the ductus hasn't had time to close. Indomethacin (a prostaglandin inhibitor) is used to close it.",
    memory:"Ductus Arteriosus = 'Direct to Aorta' — the blood detours from lungs straight to the aorta."
  },
  {
    id:28, module:'module2', type:'recall',
    text:"The ductus venosus allows blood to:",
    options:["A. Bypass the lungs by shunting from the pulmonary artery","B. Bypass most of the liver by directing oxygenated blood from the umbilical vein to the inferior vena cava","C. Return deoxygenated blood to the placenta from both hypogastric arteries","D. Move blood from the right atrium to the left atrium"],
    correct:1,
    explanation:"The <strong>ductus venosus</strong> allows oxygenated blood from the umbilical vein to bypass most of the liver and flow directly into the inferior vena cava. This ensures that the brain and heart receive the most oxygen-rich blood. After birth, it closes and becomes the ligamentum venosum.",
    tip:"Ductus venosus = liver bypass. Ductus arteriosus = lung bypass. Foramen ovale = right-to-left heart bypass. Three bypasses = three testable structures.",
    memory:"Ductus Venosus = 'Highway to vena cava, bypassing the liver toll booth.'"
  },
  {
    id:29, module:'module2', type:'critical',
    text:"A fetus is found to have superior development of the upper limbs compared to the lower limbs on ultrasound. The BEST physiological explanation is:",
    options:["A. The cephalocaudal principle dictates that upper structures always develop more quickly","B. Proximity to the placenta gives upper limbs better oxygenation","C. The foramen ovale and ductus venosus direct the most oxygenated blood to the upper body, favouring its development","D. Upper limb growth depends on ectoderm, which matures first"],
    correct:2,
    explanation:"The routing of fetal blood flow directs the <strong>most oxygenated blood (via foramen ovale → left atrium → aorta) to the brain, heart, and upper extremities first</strong>. Less oxygenated blood reaches the lower body via the ductus arteriosus. This physiological difference explains why the upper limbs are consistently more developed than the lower limbs prenatally — it's 'Brain gets best, legs get less.'",
    tip:"This is a classic integration question — it requires understanding both circulation (ductus arteriosus, foramen ovale) AND development (upper vs. lower limb development).",
    memory:"'BRAIN GETS BEST, LEGS GET LESS' — follow the oxygen to understand fetal development priorities."
  },
  {
    id:30, module:'module2', type:'recall',
    text:"At birth, which physiological change is PRIMARILY responsible for closing the foramen ovale?",
    options:["A. A fall in systemic blood pressure as the cord is cut","B. An increase in left atrial pressure relative to right atrial pressure when breathing begins","C. Prostaglandin release from the placenta during delivery","D. A drop in fetal hemoglobin (HbF) levels immediately after birth"],
    correct:1,
    explanation:"When the newborn takes its first breath, pulmonary vascular resistance falls, blood flows into the lungs, and <strong>left atrial pressure rises above right atrial pressure</strong>. This pressure reversal pushes the flap of the foramen ovale against the septum, closing it functionally. Complete anatomical closure occurs within weeks to months. It is NOT primarily driven by prostaglandins (that's the ductus arteriosus).",
    tip:"Foramen ovale closes by PRESSURE (left > right atrium). Ductus arteriosus closes by OXYGEN & prostaglandins. Different mechanisms — frequently tested together.",
    memory:"FRESH START: Foramen ovale Flips shut (pressure change) at the first breath."
  },
  {
    id:31, module:'module2', type:'recall',
    text:"After birth, the ductus arteriosus becomes which permanent anatomical structure?",
    options:["A. Ligamentum teres (round ligament)","B. Ligamentum venosum","C. Ligamentum arteriosum","D. Fossa ovalis"],
    correct:2,
    explanation:"The ductus arteriosus closes after birth (triggered by increased oxygen and decreased prostaglandins) and becomes the <strong>ligamentum arteriosum</strong>. The ductus venosus becomes the ligamentum venosum. The umbilical vein becomes the ligamentum teres hepatis (round ligament of the liver). The foramen ovale becomes the fossa ovalis.",
    tip:"Four structures → four scars: DA→ligamentum arteriosum, DV→ligamentum venosum, UV→lig. teres, FO→fossa ovalis.",
    memory:"'VULVA FOH' mnemonic maps each fetal vessel to its adult remnant."
  },
  {
    id:32, module:'module2', type:'recall',
    text:"Fetal hemoglobin (HbF) differs from adult hemoglobin primarily because it:",
    options:["A. Has a lower affinity for oxygen, facilitating oxygen delivery to fetal tissues","B. Has a higher affinity for oxygen, enabling efficient oxygen extraction from maternal blood","C. Is produced in the lungs rather than the bone marrow","D. Is identical to adult HbA but present in larger quantities"],
    correct:1,
    explanation:"<strong>HbF (fetal hemoglobin) has a higher oxygen affinity</strong> than adult HbA. This allows it to extract oxygen from maternal hemoglobin across the placenta even at relatively low oxygen tensions. At birth, approximately 80% of hemoglobin is HbF; this gradually transitions to adult HbA over the first year of life.",
    tip:"Higher affinity = HbF 'grabs' oxygen more tightly from mom's blood. This is essential because fetal PO2 is much lower than adult PO2.",
    memory:"HbF = 'Fetal grabs first' — higher affinity means fetal hemoglobin wins the oxygen tug-of-war."
  },
  {
    id:33, module:'module2', type:'recall',
    text:"At approximately what gestational age does fetal viability (survival outside the womb) become possible with intensive medical support?",
    options:["A. 16–20 weeks","B. 20–24 weeks","C. 25–28 weeks","D. 32–36 weeks"],
    correct:2,
    explanation:"Fetal viability is generally considered to begin at approximately <strong>25–28 weeks</strong> gestation, when the lungs are sufficiently developed to support gas exchange (with intensive neonatal support, including surfactant therapy). Before this, the lungs lack adequate surfactant and alveolar development. Quickening (felt fetal movements) occurs at 16–20 weeks but viability is not yet reached.",
    tip:"Viability ≠ quickening. Quickening (16–20 weeks) = mother feels movement. Viability (25–28 weeks) = survival is possible.",
    memory:"'V for Viability' begins at '25' — think '25 is the starting point for independence.'"
  },
  {
    id:34, module:'module2', type:'recall',
    text:"'Quickening' refers to:",
    options:["A. The rapid cell division occurring in weeks 1–4 of development","B. The stage at which the heart begins to beat","C. The mother's first perception of fetal movements","D. The accelerated growth of the fetus during the third trimester"],
    correct:2,
    explanation:"<strong>Quickening</strong> is the term for the mother's first perception of fetal movements, which typically occurs at <strong>16–20 weeks</strong> gestation. This is a clinically important milestone as it confirms fetal life and is often used to estimate gestational age in resource-limited settings. It is NOT the same as the first objective movements (which begin earlier but are not felt by the mother).",
    tip:"Quickening = weeks 16–20 = mother 'feels' the baby move for the first time. First movements occur earlier but are not perceptible to the mother.",
    memory:"'Fantastic' phase (weeks 16–20) = 'Felt movements' = Quickening."
  },
  {
    id:35, module:'module2', type:'critical',
    text:"A pregnant patient at 6 weeks gestation is diagnosed with rubella infection. The nurse understands that the fetus is at GREATEST risk for:",
    options:["A. Minimal harm, as organ systems have not yet begun forming","B. Significant congenital defects, as organogenesis is actively occurring","C. Preterm labour, as the uterus is particularly sensitive to infection at this stage","D. Growth restriction only, as rubella does not affect organ development"],
    correct:1,
    explanation:"Week 6 falls within the <strong>organogenesis period (weeks 2–8)</strong>, when all major organ systems are actively forming. Rubella (a TORCHES infection) is a known teratogen that, when contracted during this window, can cause congenital rubella syndrome — including cardiac defects, cataracts, deafness, and intellectual disability. The earlier in organogenesis the exposure occurs, the more severe and widespread the defects.",
    tip:"TORCHES infections + organogenesis period = highest teratogenic risk. The earlier in pregnancy = the more severe the structural consequences.",
    memory:"TORCHES during organogenesis = the worst possible timing for infection."
  },
  {
    id:36, module:'module2', type:'recall',
    text:"The hypogastric arteries in fetal circulation primarily function to:",
    options:["A. Carry oxygenated blood from the placenta to the fetal liver","B. Shunt blood from the pulmonary artery to the aorta","C. Return deoxygenated blood from the fetus to the placenta","D. Allow blood to bypass the liver and enter the inferior vena cava"],
    correct:2,
    explanation:"The <strong>hypogastric arteries (umbilical arteries)</strong> carry <strong>deoxygenated blood</strong> and metabolic waste from the fetus back to the placenta for gas exchange and waste removal. There are TWO umbilical arteries and ONE umbilical vein. After birth, the hypogastric arteries are obliterated and become the medial umbilical ligaments.",
    tip:"Two arteries carry waste AWAY; one vein brings oxygen TO the fetus. 'AVA' = Artery-Vein-Artery in umbilical cord cross-section.",
    memory:"Hypogastric arteries = 'Haul waste away. Home to placenta (deoxygenated return).'"
  }
];
