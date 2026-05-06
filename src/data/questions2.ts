import { Question } from '../types';

export const questions2: Question[] = [
  // MODULE 3 — EARLY CHILDHOOD GROWTH & DEVELOPMENT
  {
    id:37, module:'module3', type:'recall',
    text:"What is the normal birth weight range for a full-term neonate?",
    options:["A. 1.5 – 2.5 kg","B. 2.5 – 4.0 kg","C. 3.0 – 5.0 kg","D. 4.0 – 5.5 kg"],
    correct:1,
    explanation:"Normal full-term birth weight is <strong>2.5 to 4.0 kg</strong>. Infants below 2.5 kg are classified as low birth weight (LBW), regardless of gestational age. Infants above 4.0 kg are classified as macrosomic (large for gestational age, commonly associated with maternal diabetes). These thresholds are critical for neonatal assessment.",
    tip:"2.5 = lower boundary of normal. 4.0 = upper boundary. Less than 2.5 = LBW. More than 4.0 = macrosomic.",
    memory:"'Two-point-five to four' — learn these two numbers and you'll never miss a birth weight question."
  },
  {
    id:38, module:'module3', type:'recall',
    text:"A 4-day-old neonate has lost 7% of birth weight. The nurse's BEST response is:",
    options:["A. Immediately initiate formula supplementation and alert the paediatrician","B. Document the finding as normal physiological weight loss and continue monitoring","C. Increase IV fluid rate to compensate for excess fluid loss","D. Assess for dehydration and prepare for urgent blood transfusion"],
    correct:1,
    explanation:"Neonates typically lose <strong>5–10% of birth weight</strong> during the first <strong>3–4 days</strong> of life due to fluid loss, passage of meconium, and reduced feeding in the immediate neonatal period. This is a normal physiological phenomenon. Weight loss of 7% at day 4 falls within normal limits. Weight should be regained by approximately day 10–14. Intervention is warranted if loss exceeds 10%.",
    tip:"5–10% weight loss by days 3–4 = NORMAL. More than 10% or loss continuing after day 5 = investigate. Always check the percentage AND the timing.",
    memory:"'Lose five to ten by day three-four' — the physiological weight loss rule."
  },
  {
    id:39, module:'module3', type:'recall',
    text:"At approximately what age does an infant double its birth weight?",
    options:["A. 2–3 months","B. 4–5 months","C. 6–8 months","D. 10–12 months"],
    correct:1,
    explanation:"Infants are expected to <strong>double their birth weight by 4–5 months</strong> and triple it by 10–12 months. These are critical developmental benchmarks. Failure to double by 5 months warrants investigation for feeding difficulties, metabolic disorders, or failure to thrive. The doubling at 4–5 months coincides with significant motor milestones (supported sitting, head control).",
    tip:"Double at 4–5 months. Triple at 10–12 months. These two numbers appear on almost every paediatric nursing exam.",
    memory:"'Double at four-five. Triple at ten-twelve.' Say it three times and it'll stick."
  },
  {
    id:40, module:'module3', type:'recall',
    text:"Using the standard formula for infant weight estimation, what would be the expected weight of a 6-month-old infant?",
    options:["A. 5.5 kg","B. 6.5 kg","C. 7.5 kg","D. 8.5 kg"],
    correct:2,
    explanation:"The weight estimation formula for infants is: <strong>Weight (kg) = (Age in months + 9) ÷ 2</strong>. For a 6-month-old: (6 + 9) ÷ 2 = 15 ÷ 2 = <strong>7.5 kg</strong>. This formula is an approximation used for clinical assessment and drug dosing in the absence of actual weight measurement.",
    tip:"This formula (Age + 9 ÷ 2) comes up in calculation questions. Practice with several ages: 3mo = 6kg, 6mo = 7.5kg, 9mo = 9kg, 12mo = 10.5kg.",
    memory:"'Age plus nine, divide by two' — a simple formula, big clinical utility."
  },
  {
    id:41, module:'module3', type:'recall',
    text:"Head circumference at birth normally measures:",
    options:["A. 28–30 cm","B. 33–35 cm","C. 38–42 cm","D. 45–48 cm"],
    correct:1,
    explanation:"Normal neonatal head circumference at birth is <strong>33–35 cm</strong>. Head circumference is an important indicator of brain growth. Microcephaly (< 33 cm) and macrocephaly (> 36–38 cm) both warrant investigation. Head circumference grows rapidly during infancy and is measured routinely at each well-child visit.",
    tip:"33–35 cm at birth. Plot it on a growth chart and follow the trend — a consistent percentile is reassuring even if the absolute number varies.",
    memory:"'Thirty-three to thirty-five' — the normal head at birth is smaller than you'd expect."
  },
  {
    id:42, module:'module3', type:'recall',
    text:"The posterior fontanel in a healthy infant typically closes at:",
    options:["A. 1–2 months","B. 3 months","C. 6 months","D. 12–18 months"],
    correct:1,
    explanation:"The <strong>posterior fontanel</strong> (triangular-shaped) closes at approximately <strong>3 months</strong>. The larger anterior fontanel (diamond-shaped) remains open until <strong>12–18 months</strong>. The anterior fontanel allows for assessment of hydration status and intracranial pressure — bulging suggests raised ICP; sunken suggests dehydration.",
    tip:"Posterior = small, triangular, closes at 3 months. Anterior = large, diamond, closes at 12–18 months. The word 'posterior' has fewer letters — it closes sooner.",
    memory:"Posterior fontanel = 3 months (triangle has 3 sides). Anterior = 12–18 months (diamond is fancy, takes longer)."
  },
  {
    id:43, module:'module3', type:'critical',
    text:"A nurse assesses an anterior fontanel that is visibly bulging in a 4-month-old. This finding MOST likely indicates:",
    options:["A. Normal finding; the anterior fontanel does not close until 18 months","B. Dehydration causing retraction of intracranial structures","C. Potential increased intracranial pressure requiring urgent assessment","D. Early closure of the fontanel secondary to rickets"],
    correct:2,
    explanation:"A <strong>bulging anterior fontanel</strong> in a non-crying infant is a red flag for <strong>increased intracranial pressure (ICP)</strong> and requires urgent assessment. Causes include meningitis, hydrocephalus, and intracranial haemorrhage. While it is true that the anterior fontanel normally remains open until 12–18 months, bulging is NOT normal — it indicates excessive pressure within the cranium. A sunken fontanel suggests dehydration.",
    tip:"Bulging fontanel + non-crying infant = raised ICP = emergency. Sunken fontanel = dehydration. Know both ends of the spectrum.",
    memory:"Bulging = Brain is pushing out (too much pressure). Sunken = Body is dry (not enough fluid)."
  },
  {
    id:44, module:'module3', type:'recall',
    text:"The normal pulse rate range for a newborn is:",
    options:["A. 60–100 bpm","B. 80–120 bpm","C. 100–205 bpm","D. 120–160 bpm"],
    correct:2,
    explanation:"Newborn pulse rate normally ranges from <strong>100 to 205 bpm</strong>. This wide range reflects the newborn's high metabolic rate and immature autonomic nervous system regulation. As a child grows, the pulse rate progressively decreases toward adult values. A rate below 100 in a newborn (bradycardia) is abnormal and requires immediate assessment.",
    tip:"100–205 bpm for newborns. Infants: 110–150. As age increases, rate decreases. 'Growing up = slowing down.'",
    memory:"'Fast baby, fast heart' — newborns have the fastest heart rates. 100–205 is the range."
  },
  {
    id:45, module:'module3', type:'recall',
    text:"Which of the following correctly describes the respiratory rate of a newborn?",
    options:["A. 12–20 breaths per minute","B. 18–30 breaths per minute","C. 30–80 breaths per minute","D. 40–60 breaths per minute only during sleep"],
    correct:2,
    explanation:"Newborn respiratory rate normally ranges from <strong>30 to 80 breaths per minute</strong>. This wide range is normal due to periodic breathing patterns in neonates. As with heart rate, respiratory rate decreases with age. A persistent rate above 60 breaths per minute (tachypnoea) is a warning sign of respiratory distress in a newborn.",
    tip:"RR: Newborn 30–80. Infant 35±10 (approximately 25–45). Adult 12–20. The highest rates belong to the youngest patients.",
    memory:"'Fast baby, fast breath' — newborns breathe fast too. 30–80 is a wide normal range."
  },
  {
    id:46, module:'module3', type:'recall',
    text:"The weight gain pattern for infants in the first 4 months of life is approximately:",
    options:["A. ¼ kg per month","B. ½ kg per month","C. ¾ kg per month","D. 1 kg per month"],
    correct:2,
    explanation:"The '3-2-1 Rule' for infant weight gain: During the <strong>first 4 months</strong>, infants gain approximately <strong>¾ kg (750g) per month</strong>. From months 5–8, the rate slows to ½ kg per month. From months 9–12, it slows further to ¼ kg per month. This deceleration is normal and reflects the shift from rapid neonatal growth to a more sustained pace.",
    tip:"3-2-1 Rule: First 4 months = ¾ kg/month. Next 4 = ½ kg/month. Last 4 = ¼ kg/month. Decreasing rate = normal.",
    memory:"'Three-quarter, half, quarter' — the weight gain rate steps down in thirds across the first year."
  },
  {
    id:47, module:'module3', type:'recall',
    text:"By 2 months of age, the expected gross motor milestone is:",
    options:["A. Sitting alone without support","B. Lifting the head when placed in prone position","C. Rolling from front to back","D. Reaching for objects with both hands"],
    correct:1,
    explanation:"At <strong>2 months</strong>, infants are expected to be able to <strong>lift their heads briefly</strong> when placed in the prone (tummy) position. This reflects emerging head control following the cephalocaudal pattern of development. Sitting alone occurs at 6 months. Rolling typically begins around 4–5 months. Bilateral reaching appears around 4 months.",
    tip:"Motor milestones: 2mo = lifts head prone. 4mo = sits supported. 6mo = sits alone. 9mo = crawls. 12mo = walks. Each two-month interval = one step up.",
    memory:"'At 2 months, head up high' — from the milestone poem."
  },
  {
    id:48, module:'module3', type:'recall',
    text:"An infant is observed drinking from a cup independently. At what age would this milestone be expected?",
    options:["A. 4 months","B. 6 months","C. 8 months","D. 12 months"],
    correct:2,
    explanation:"Drinking from a cup (with assistance from a caregiver placing it, but the infant managing the drinking) is expected at approximately <strong>8 months</strong>. By this age, the infant has sufficient hand-eye coordination and oral motor control. This milestone precedes independent walking (12 months) but follows supported sitting (4 months) and independent sitting (6 months).",
    tip:"The developmental sequence for upper limb skills follows proximodistal: shoulder → elbow → wrist → hand control. Cup drinking at 8 months demonstrates good wrist/hand control.",
    memory:"'8 months: Baby drinking from cup like a sophisticated diner.'"
  },
  {
    id:49, module:'module3', type:'recall',
    text:"When does an infant typically begin to crawl?",
    options:["A. 6 months","B. 8 months","C. 9 months","D. 12 months"],
    correct:2,
    explanation:"Crawling is expected at approximately <strong>9 months</strong> of age. This follows independent sitting (6 months) and precedes independent walking (12 months). The progression — sit → pull-to-stand → cruise → walk — follows a predictable sequence. Some infants skip crawling and move directly to cruising, which is also normal.",
    tip:"Motor sequence: sit (6mo) → crawl (9mo) → walk (12mo). These three ages and milestones are the most tested in paediatric development.",
    memory:"'At 9 months, crawling spree' — from the milestone poem."
  },
  {
    id:50, module:'module3', type:'recall',
    text:"At what age is a child expected to walk independently?",
    options:["A. 9 months","B. 12 months","C. 15 months","D. 18 months"],
    correct:1,
    explanation:"Independent walking is expected at approximately <strong>12 months</strong> (with a normal range of 9–15 months). Walking by 12 months corresponds to the tripling of birth weight and reflects the integrated development of motor, neurological, and musculoskeletal systems. A child who cannot walk independently by <strong>18 months</strong> meets the red flag criteria for developmental delay.",
    tip:"Walk by 12 months = expected. Walk by 18 months = absolute deadline (red flag if not walking by 18 months).",
    memory:"'At 12 months, walking starts' — the milestone poem anchor for ambulation."
  },
  {
    id:51, module:'module3', type:'recall',
    text:"When does the first deciduous (baby) tooth typically erupt?",
    options:["A. 3–4 months","B. 6 months","C. 9 months","D. 12 months"],
    correct:1,
    explanation:"The first deciduous teeth — the lower central incisors — erupt at approximately <strong>6 months</strong>. Teeth typically erupt in a predictable order: lower central incisors (6mo) → upper central incisors (7.5mo) → upper lateral incisors (9mo) → lower lateral incisors (11mo) → first molars (~12mo). Total deciduous teeth = 20.",
    tip:"First tooth at 6 months. This often coincides with the introduction of solid foods and independent sitting — all at 6 months.",
    memory:"'Six for first tooth' — sitting, first tooth, and starting solids all cluster at 6 months."
  },
  {
    id:52, module:'module3', type:'critical',
    text:"A parent reports that her 18-month-old child has not yet said any recognisable words. The nurse should:",
    options:["A. Reassure the parent that language develops variably and some children speak later","B. Identify this as a red flag for language delay and refer for further evaluation","C. Advise the parent to reduce screen time as the most likely cause","D. Schedule a routine follow-up at 24 months as this is within normal limits"],
    correct:1,
    explanation:"According to the red flag rule, children should have recognisable words by <strong>24 months</strong>; however, first specific words ('mama,' 'dada') should be spoken by <strong>10–12 months</strong> and single meaningful words by 12 months. No recognisable words at 18 months represents a significant language delay that warrants prompt referral for speech-language evaluation and hearing assessment. Reassurance without referral is inappropriate.",
    tip:"Language red flags: no babbling by 8–9 months, no single words by 12 months, no 2-word phrases by 24 months. At 18 months, the child should have a vocabulary of at least a few words.",
    memory:"'24 months: Sentences (22-24 months)' — but single words should come much earlier, by 12 months."
  },
  {
    id:53, module:'module3', type:'recall',
    text:"At what age does an infant typically begin to coo?",
    options:["A. Birth to 1 month","B. 1–2 months","C. 4–6 months","D. 8–9 months"],
    correct:1,
    explanation:"Cooing — soft, vowel-like vocalisations — typically begins at <strong>1–2 months</strong> of age. This is followed by social laughter (2–6 months), babbling (8–9 months), specific 'mama/dada' (10–12 months), vocabulary expansion (18–20 months), and two-word sentences (22–24 months). Cooing is the earliest form of intentional communication.",
    tip:"Language progression: Coo (1–2mo) → Laugh (2–6mo) → Babble (8–9mo) → Words (10–12mo) → Sentences (22–24mo). Sequential and testable.",
    memory:"'Cool Laughing Babies Make Wonderful Sentences' — the language development acronym."
  },
  {
    id:54, module:'module3', type:'recall',
    text:"Which reflex is described as the infant turning their head toward any stimulus that touches their cheek or mouth?",
    options:["A. Moro reflex","B. Babinski reflex","C. Rooting reflex","D. Grasp reflex"],
    correct:2,
    explanation:"The <strong>rooting reflex</strong> causes an infant to turn their head toward any tactile stimulus on the cheek or perioral area. This primitive reflex facilitates breastfeeding by directing the infant toward the nipple. It is present from birth and typically disappears by 3–4 months. The Moro reflex is the startle reflex; the grasp reflex involves gripping a finger placed in the palm.",
    tip:"Rooting = 'searching for the nipple.' Touch cheek → head turns. Absent rooting reflex may indicate neurological problems.",
    memory:"SRGM-BTM for reflexes: Swallowing, Rooting, Grasp, Moro — Babinski, Tonic neck, Moro again."
  },
  {
    id:55, module:'module3', type:'recall',
    text:"The Moro reflex in a healthy neonate involves:",
    options:["A. Extension of both legs when the sole of the foot is stroked","B. Abrupt extension then flexion of the arms when the head is suddenly dropped back","C. Flexion of the fingers around an object placed in the palm","D. Rhythmic sucking when anything is placed in the mouth"],
    correct:1,
    explanation:"The <strong>Moro (startle) reflex</strong> involves: when the infant's head is suddenly dropped back (or there is a sudden loud noise), the infant abruptly <strong>extends and abducts the arms</strong>, followed by adduction and flexion (an 'embracing' motion). It is present from birth and typically disappears by 3–6 months. An asymmetric Moro may indicate a brachial plexus injury or clavicle fracture.",
    tip:"An asymmetric Moro (one side responds, the other doesn't) is a red flag for clavicle fracture or Erb's palsy — common in difficult deliveries.",
    memory:"Moro = 'embrace reflex' — arms fly out then come together as if to hug."
  },
  {
    id:56, module:'module3', type:'critical',
    text:"A nurse notes that a 12-month-old cannot transfer an object from one hand to the other. This finding should be interpreted as:",
    options:["A. Normal, as hand-to-hand transfer develops at 18 months","B. A red flag for developmental delay, as transfer should be present by 12 months","C. Insignificant in isolation; only concerning if combined with absent walking","D. Normal variation, as fine motor skills are highly variable during infancy"],
    correct:1,
    explanation:"According to the red flag developmental checklist, inability to <strong>transfer objects hand-to-hand by 12 months</strong> (the '1-year' milestone in the '9-1-15-18-24' rule) is a significant developmental concern. Hand-to-hand transfer typically develops around 7–9 months. By 12 months, this should be well established. The nurse should document, escalate, and refer for formal developmental assessment.",
    tip:"'9-1-15-18-24' red flag rule: 9mo no sit, 1yr no transfer, 15mo abnormal pincer, 18mo no walk, 24mo no words.",
    memory:"'Nine sits, One transfers, Fifteen pinches, Eighteen walks, Twenty-four talks.'"
  },
  {
    id:57, module:'module3', type:'recall',
    text:"Which sensory modality is considered the MOST developed at birth in a neonate?",
    options:["A. Vision","B. Hearing","C. Taste","D. Touch"],
    correct:3,
    explanation:"<strong>Touch</strong> is the most developed and mature sense at birth. The skin is the largest sensory organ and is extensively stimulated during the birthing process. This is why skin-to-skin contact (kangaroo care) is so beneficial for neonates. Vision is the least developed sense at birth (limited to light/dark, approximately 20/200 acuity). Hearing develops shortly after birth (by day 10).",
    tip:"Touch = most developed. Vision = least developed. Neonates respond to touch from day 1 but cannot focus properly for weeks.",
    memory:"TTVHS — Touch = Top sense (most developed)."
  },
  {
    id:58, module:'module3', type:'critical',
    text:"A nurse is educating the parents of a 2-month-old about expected developmental milestones. Which statement about growth and development during this period is MOST accurate?",
    options:["A. The infant should be gaining 1 kg per month during the first 4 months","B. The infant can be expected to sit without support within the next 2 weeks","C. The infant's heart rate and respiratory rate will progressively decrease as the child grows","D. The posterior fontanel should still be open and palpable at this age"],
    correct:2,
    explanation:"As children grow, both heart rate and respiratory rate <strong>progressively decrease</strong>. Newborns have HR 100–205 and RR 30–80; by infancy HR is 110–150 and RR ~35; adult values are HR 60–100 and RR 12–20. At 2 months: weight gain is ¾ kg/month (not 1 kg), sitting alone is not expected until 6 months, and the posterior fontanel closes at 3 months — so at 2 months it may still be slightly open (just barely).",
    tip:"Option C is a universal paediatric principle: vital signs DECREASE with AGE. This is the opposite of most parameters that increase with age.",
    memory:"'Growing up = slowing down' — heart rate and respiratory rate decrease as children mature."
  },
  {
    id:59, module:'module3', type:'critical',
    text:"A 9-month-old infant begins crying and turning away from a stranger who approaches. The nurse BEST interprets this behaviour as:",
    options:["A. A sign of insecure attachment requiring parental counselling","B. A developmental disorder that should be referred to a child psychologist","C. Normal developmental behaviour consistent with stranger anxiety","D. A pathological fear response caused by inadequate socialisation"],
    correct:2,
    explanation:"<strong>Stranger anxiety</strong> (also called stranger fear) is a <strong>normal developmental milestone</strong> that peaks between 6 and 9 months of age. It indicates the infant has developed a clear preference for familiar caregivers and the cognitive capacity to distinguish familiar from unfamiliar faces — a sign of healthy attachment and cognitive development. It is NOT pathological.",
    tip:"Stranger anxiety at 6–9 months = NORMAL and developmentally expected. Reassure parents. If absent at this age, consider whether the infant is adequately bonded with caregivers.",
    memory:"9 months = crawls AND develops stranger anxiety. Both normal at 9 months."
  },
  {
    id:60, module:'module3', type:'critical',
    text:"A nursing student asks why it is important to understand growth and development when caring for a child with appendicitis. The BEST response is:",
    options:["A. Growth charts are required documentation for all paediatric admissions","B. Understanding development allows the nurse to perform age-appropriate assessment, communicate effectively, and provide family education","C. Development knowledge is only relevant in well-child clinics, not acute care settings","D. Children with appendicitis require developmental stimulation to prevent regression"],
    correct:1,
    explanation:"Knowledge of growth and development is foundational to ALL paediatric nursing care — not just well-child visits. It informs: <strong>assessment</strong> (recognising that a 4-year-old cannot describe pain the same way as a 10-year-old), <strong>communication</strong> (using age-appropriate language), <strong>pain management</strong> (using validated age-appropriate scales), and <strong>family education</strong>. These applications represent the CAPE framework (Care planning, Assessment, Parent education, Early detection).",
    tip:"CAPE applies in ALL settings — acute, community, and well-child. Never assume developmental knowledge is only for well-baby visits.",
    memory:"CAPE = Care planning, Assessment, Parent education, Early detection. All four apply in acute care."
  },

  // ADDITIONAL HIGH-YIELD QUESTIONS
  {
    id:61, module:'module2', type:'recall',
    text:"The endoderm primarily gives rise to which of the following organs?",
    options:["A. Brain and spinal cord","B. Skeletal muscle and kidneys","C. Liver, lungs, and gastrointestinal tract","D. Skin and hair follicles"],
    correct:2,
    explanation:"The <strong>endoderm</strong> (inner layer) gives rise to the internal organs — specifically the lining of the gastrointestinal tract, liver, pancreas, and the respiratory epithelium of the lungs. Brain/spinal cord = ectoderm. Skeletal muscle/kidneys = mesoderm. Skin/hair = ectoderm.",
    tip:"Remember: Ectoderm = Exterior. Mesoderm = Middle. Endoderm = Entrails (gut and its derivatives).",
    memory:"'Every Mother Eats': Ectoderm = Exterior, Mesoderm = Middle, Endoderm = Entrails."
  },
  {
    id:62, module:'module1', type:'critical',
    text:"Which of the following scenarios BEST illustrates the principle that 'development is a continuous process'?",
    options:["A. A child walks before they run","B. A child raised in poverty still progresses through all developmental stages","C. A retired adult continues to develop new cognitive skills and adapts to life changes","D. Identical twins develop at different speeds despite sharing the same genes"],
    correct:2,
    explanation:"The principle that development is a <strong>continuous process</strong> means it never completely stops — it continues from conception throughout the entire lifespan. An adult learning new skills and adapting after retirement illustrates that development does not end at any age. Option A illustrates predictable sequence. Option B illustrates individual variation. Option D illustrates the interaction of genetics and environment.",
    tip:"'Never stops' = continuous. This principle challenges the misconception that development is only relevant in childhood.",
    memory:"Development never stops — it's a movie playing from conception to death."
  },
  {
    id:63, module:'module3', type:'recall',
    text:"Using the length growth formula, how much does an infant grow in length during the first 3 months?",
    options:["A. 1 cm per month","B. 1.5 cm per month","C. 2 cm per month","D. 3 cm per month"],
    correct:3,
    explanation:"The '3-2-1.5 Rule' for length growth: During the <strong>first 3 months</strong>, infants grow approximately <strong>3 cm per month</strong>. From months 4–6, growth is 2 cm/month. From months 7–12, growth is 1.5 cm/month. This mirrors the weight gain pattern — most rapid growth in early infancy, gradually decelerating through the first year.",
    tip:"3-2-1.5: The monthly length gain in cm for each 3-month block. Weight slows 3-2-1, length slows 3-2-1.5.",
    memory:"First 3 months = 3 cm/month. The numbers match: 3 months = 3 cm. Easy to remember."
  },
  {
    id:64, module:'module2', type:'critical',
    text:"In fetal circulation, mixed blood (approximately 65% saturated) reaches the right atrium and follows TWO paths. Which of the following CORRECTLY describes one path?",
    options:["A. Blood crosses the foramen ovale to the left ventricle, then to the pulmonary vein","B. Blood passes through the foramen ovale to the left atrium, supplying the brain and upper body","C. Blood travels via the ductus venosus from the right atrium to the aorta","D. Blood returns to the placenta directly from the right atrium via the umbilical vein"],
    correct:1,
    explanation:"Mixed blood in the right atrium takes two paths: (1) <strong>Through the foramen ovale → left atrium → left ventricle → aorta → brain and upper body</strong> (the VIP path for the most oxygenated blood), and (2) Through the tricuspid valve → right ventricle → pulmonary artery → ductus arteriosus → aorta → lower body. The brain receives blood with the highest oxygen content because of the foramen ovale shortcut.",
    tip:"Two paths from right atrium: foramen ovale path (priority — brain/upper) and right ventricle path (lower body via ductus arteriosus). These two routes work simultaneously.",
    memory:"VIP entrance (foramen ovale) = first-class service to brain. Right ventricle path = economy class to lower body."
  },
  {
    id:65, module:'module3', type:'recall',
    text:"The Babinski reflex in a neonate is a normal finding and involves:",
    options:["A. Flexion of all toes when the sole is stroked","B. Extension of the big toe and fanning of other toes when the sole is stroked","C. Dorsiflexion of the foot when the lateral ankle is tapped","D. Plantar flexion of the foot when placed on a flat surface"],
    correct:1,
    explanation:"The <strong>Babinski reflex</strong> (plantar reflex) in neonates causes <strong>extension of the big toe and fanning (abduction) of the other toes</strong> when the lateral sole is stroked. This is a NORMAL finding in infants due to immature corticospinal tract myelination. In adults, a positive Babinski (same finding) indicates upper motor neuron pathology. The reflex typically disappears by 12–24 months as the nervous system matures.",
    tip:"Babinski in infants = NORMAL. Babinski in adults = upper motor neuron lesion. The same reflex, opposite significance.",
    memory:"Baby Babinski = normal. Adult Babinski = abnormal. Age changes the meaning."
  },
  {
    id:66, module:'module1', type:'critical',
    text:"A nurse is caring for a premature infant born at 28 weeks who is now 6 months chronological age. When assessing developmental milestones, the nurse should:",
    options:["A. Use the chronological age of 6 months and expect all 6-month milestones to be present","B. Use the corrected gestational age (approximately 2–3 months) and adjust milestone expectations accordingly","C. Defer all developmental assessment until 12 months when prematurity effects resolve","D. Apply adult developmental norms since neonatal intensive care compensates for prematurity"],
    correct:1,
    explanation:"For premature infants, <strong>corrected age</strong> (also called adjusted age) is calculated by subtracting the weeks of prematurity from the chronological age. A baby born at 28 weeks (12 weeks early) with 6 months chronological age has a corrected age of approximately 3 months. Developmental expectations should be based on corrected age, not chronological age, until approximately 2 years.",
    tip:"Corrected age = Chronological age − weeks premature ÷ 4 (converted to months). Always ask about gestational age before assessing preterm infant milestones.",
    memory:"Premature infants need 'time credit' — subtract the weeks they missed from their calendar age."
  },
  {
    id:67, module:'module2', type:'recall',
    text:"The syncytiotrophoblast primarily functions to:",
    options:["A. Produce hCG hormone to maintain the corpus luteum","B. Form chorionic villi that interface with maternal blood for nutrient and gas exchange","C. Generate the blood vessels that will form the umbilical cord","D. Provide a mechanical barrier preventing maternal immune rejection"],
    correct:1,
    explanation:"The <strong>syncytiotrophoblast</strong> forms the chorionic villi — finger-like projections that invade the endometrium and are bathed in maternal blood in the intervillous space. This is the primary site of nutrient, gas, and waste exchange between mother and fetus. The cytotrophoblast produces hCG; the mesoderm forms the umbilical blood vessels.",
    tip:"Syncytio = Supply line (chorionic villi). Cyto = Chemical factory (hCG). Two layers, two jobs.",
    memory:"SYNC = SYNCs with mom's blood (nutrient exchange). CYTO = Creates Your Test Outcome (hCG)."
  },
  {
    id:68, module:'module3', type:'critical',
    text:"A child can say approximately 25 words and is beginning to combine two words. The nurse estimates this child's age to be MOST likely:",
    options:["A. 12 months","B. 15 months","C. 18–20 months","D. 24 months"],
    correct:2,
    explanation:"A vocabulary of 20–30 words corresponds to approximately <strong>18–20 months</strong>. At 12 months, children typically say their first specific words (1–3 words). At 15 months, vocabulary is around 5–10 words. At 18–20 months, vocabulary rapidly expands to 20–30 words. Two-word sentence combinations ('mama go', 'more milk') typically begin around 18–24 months and are firmly established by 24 months.",
    tip:"Language milestones by age: 12mo = first words (1–3). 18mo = ~20 words. 24mo = 2-word sentences. Rapid vocabulary expansion occurs between 18–24 months.",
    memory:"'Words 20-30 (18-20 months)' — vocabulary explosion happens in the toddler stage."
  },
  {
    id:69, module:'module1', type:'critical',
    text:"A nurse is teaching parents about 'early detection' of developmental problems. Which of the following BEST justifies why early detection is a nursing priority?",
    options:["A. Early detection allows nurses to avoid documenting developmental delays in medical records","B. Developmental problems detected early can often be addressed when the nervous system is most plastic, improving long-term outcomes","C. Early detection ensures that parents are immediately informed their child has a permanent disability","D. It is a regulatory requirement in all healthcare settings to screen for developmental issues"],
    correct:1,
    explanation:"The primary justification for early developmental screening is that the <strong>nervous system's neuroplasticity is greatest in early childhood</strong>. Early intervention takes advantage of this plasticity — physical therapy, speech therapy, and other interventions have significantly better outcomes when started early. Early detection does not imply permanent disability; many concerns resolve completely with timely intervention.",
    tip:"Neuroplasticity = the brain's ability to reorganise and adapt, highest in early childhood. This is the biological rationale for developmental screening.",
    memory:"CAPE: Early detection = the 'E' in CAPE. Detect early, intervene early, change the trajectory."
  },
  {
    id:70, module:'module3', type:'recall',
    text:"An infant is 10 months old. According to the red flag developmental checklist, which finding at this age would be MOST concerning?",
    options:["A. Unable to walk independently","B. Has not tripled birth weight","C. Cannot sit independently","D. Does not have teeth yet"],
    correct:2,
    explanation:"According to the red flag rule ('9-1-15-18-24'), an infant who <strong>cannot sit independently by 9 months</strong> is a developmental red flag. At 10 months, inability to sit alone is therefore very concerning. Walking independently is not expected until 12 months. Birth weight tripling occurs at 10–12 months (so still in normal range). Teeth eruption is variable — some infants get their first tooth as late as 12 months without pathology.",
    tip:"At 10 months, the main red flag to worry about is the 9-month milestone (sitting). Walking (12mo), tripling weight (10–12mo), and early teeth are all within or approaching normal ranges.",
    memory:"'Nine sits' = red flag if missing by 9 months. At 10 months, sitting should definitely be present."
  }
];
