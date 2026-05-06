import { Question } from '../types';

export const questions5: Question[] = [
  {
    id: 141, type: 'recall', module: 'Factors Affecting Growth & Development',
    text: 'TORCHES infections during pregnancy can affect fetal growth and development. Which of the following is NOT part of TORCHES?',
    options: ['A. Toxoplasmosis', 'B. Rubella', 'C. Cytomegalovirus', 'D. Tuberculosis'],
    correct: 3,
    explanation: 'TORCHES stands for: Toxoplasmosis, Other (syphilis, HIV, parvovirus), Rubella, Cytomegalovirus, Herpes simplex, and Syphilis. Tuberculosis is not part of the TORCHES acronym. These are the major congenital infections that can cross the placenta and cause developmental abnormalities, miscarriage, or stillbirth.',
    tip: 'TORCHES = Toxo, Other, Rubella, CMV, Herpes, Syphilis. Tuberculosis is not included.',
    memory: ''
  },
  {
    id: 142, type: 'recall', module: 'Factors Affecting Growth & Development',
    text: 'Maternal smoking during pregnancy is associated with which of the following neonatal risk?',
    options: ['A. Macrosomia (large birth weight)', 'B. Reduced birth weight and increased SIDS risk', 'C. Fetal Alcohol Spectrum Disorder', 'D. Neural tube defects'],
    correct: 1,
    explanation: 'Maternal smoking reduces birth weight (by causing placental vasoconstriction and reducing oxygen/nutrient delivery) and increases the risk of Sudden Infant Death Syndrome (SIDS). Macrosomia is associated with maternal diabetes. Fetal Alcohol Spectrum Disorder is caused by alcohol. Neural tube defects are associated with folate deficiency. Each substance has a specific associated risk.',
    tip: 'Smoking→small baby+SIDS. Alcohol→FAS. Diabetes→macrosomia. Folate deficiency→NTD.',
    memory: ''
  },
  {
    id: 143, type: 'recall', module: 'Factors Affecting Growth & Development',
    text: 'Which hormone is primarily responsible for brain development in early childhood?',
    options: ['A. Growth hormone', 'B. Thyroid hormone', 'C. Insulin', 'D. Cortisol'],
    correct: 1,
    explanation: 'Thyroid hormones are critical for brain development, particularly during early infancy. Congenital hypothyroidism (untreated) leads to cretinism — severe intellectual disability. Growth hormone is essential for linear (height) growth. Sex hormones are responsible for pubertal changes. Neonatal screening for thyroid function (TSH) is performed universally to catch hypothyroidism early.',
    tip: 'Thyroid = BRAIN. Growth Hormone = HEIGHT. Sex hormones = PUBERTY.',
    memory: ''
  },
  {
    id: 144, type: 'recall', module: 'Developmental Red Flags',
    text: 'Which of the following is a red flag requiring immediate developmental evaluation in an infant?',
    options: [
      'A. Stranger anxiety at 9 months',
      'B. No response to own name by 12 months',
      'C. Babbling "mama/dada" at 8–9 months without specific meaning',
      'D. Preferring one toy over another at 10 months'
    ],
    correct: 1,
    explanation: 'No response to name by 12 months is a red flag requiring evaluation — it may indicate hearing impairment or autism spectrum disorder. Other infant red flags include: unable to sit alone by 9 months, unable to transfer objects hand-to-hand by 1 year, abnormal pincer grip by 15 months, unable to walk alone by 18 months, no recognizable words by 2 years, and loss of previously acquired skills.',
    tip: 'Any LOSS of previously acquired skills is always a red flag regardless of age.',
    memory: ''
  },
  {
    id: 145, type: 'recall', module: 'Developmental Red Flags',
    text: 'The developmental red flag "unable to walk alone by 18 months" primarily concerns which domain?',
    options: ['A. Language development', 'B. Gross motor development', 'C. Fine motor development', 'D. Cognitive development'],
    correct: 1,
    explanation: 'Walking alone is a gross motor milestone expected by 12–15 months (first steps) and solidly by 15–18 months. Inability to walk alone by 18 months is a gross motor red flag that warrants evaluation for neuromuscular disorders, cerebral palsy, or other structural issues. Fine motor red flags include abnormal pincer grip. Language red flags include no words by 2 years.',
    tip: 'Categorize red flags by domain: which system (gross motor, fine motor, language, social) is affected?',
    memory: ''
  },
  {
    id: 146, type: 'recall', module: 'ETAT — Emergency Signs',
    text: 'In the ETAT triage system, the three categories of urgency are:',
    options: [
      'A. Critical, Urgent, Stable',
      'B. Emergency (Red), Priority (Yellow), Non-urgent (Green)',
      'C. Life-threatening, Serious, Minor',
      'D. Immediate, Delayed, Expectant'
    ],
    correct: 1,
    explanation: 'ETAT (Emergency Triage Assessment and Treatment) uses a traffic light system: Red/Emergency = life-threatening conditions requiring immediate action; Yellow/Priority = serious but not immediately life-threatening (can wait minutes); Green/Non-urgent = stable conditions that can wait in the normal queue. This system aims to reduce pediatric deaths in the first 24 hours of hospital admission.',
    tip: 'Red=Rescue now. Yellow=minutes matter. Green=can queue. Think traffic light.',
    memory: ''
  },
  {
    id: 147, type: 'recall', module: 'ETAT — Emergency Signs',
    text: 'Stridor in a child is best described as:',
    options: [
      'A. High-pitched sound on expiration heard with a stethoscope',
      'B. Harsh, high-pitched inspiratory sound indicating upper airway obstruction',
      'C. Low-pitched expiratory wheeze indicating lower airway disease',
      'D. Soft, rhythmic breathing sound heard during sleep'
    ],
    correct: 1,
    explanation: 'Stridor is a harsh, high-pitched sound heard on inspiration, caused by partial obstruction of the upper airway (larynx or trachea). Common causes include croup, foreign body aspiration, and anaphylaxis. It is a sign of airway emergency (Red/Emergency category in ETAT). Wheeze, by contrast, is a high-pitched sound on expiration caused by lower airway (bronchial) narrowing.',
    tip: 'Stridor = INspiration = upper airway. Wheeze = EXpiration = lower airway.',
    memory: '"Stridor = upper, IN. Wheeze = lower, OUT (EX)"'
  },
  {
    id: 148, type: 'recall', module: 'ETAT — Emergency Signs',
    text: 'In ETAT circulation assessment, the three signs that together indicate shock are:',
    options: [
      'A. Fever, tachycardia, and hypertension',
      'B. Cold extremities, capillary refill >3 seconds, and weak fast pulse',
      'C. Cyanosis, grunting, and chest indrawing',
      'D. Lethargy, sunken eyes, and poor skin turgor'
    ],
    correct: 1,
    explanation: 'The three signs of shock in ETAT are: cold extremities + capillary refill >3 seconds + weak fast pulse. These together constitute the "Triple Threat" of circulatory failure. Each sign reflects poor peripheral perfusion. Shock in children requires immediate fluid resuscitation. Cyanosis/grunting/indrawing = breathing emergency. Lethargy/sunken eyes/slow skin pinch = dehydration signs.',
    tip: 'All three signs together = shock. One sign alone = investigate further.',
    memory: '"Cold + Cap + Pulse = Shock Triple"'
  },
  {
    id: 149, type: 'recall', module: 'ETAT — Emergency Signs',
    text: 'The AVPU scale is used to assess consciousness. What does "P" stand for?',
    options: ['A. Pupils', 'B. Pain', 'C. Posture', 'D. Peripheral response'],
    correct: 1,
    explanation: 'AVPU stands for: Alert, Voice (responds to verbal stimulation), Pain (responds only to painful stimulus — pinch), Unresponsive. A child who only responds to Pain or is Unresponsive is in a coma category (Emergency — Red). Alert is normal. V = verbal stimulation needed. This is a rapid bedside consciousness assessment tool used in ETAT.',
    tip: 'A=Alert (normal); V=Verbal needed; P=Pain needed (serious); U=Unresponsive (critical).',
    memory: ''
  },
  {
    id: 150, type: 'recall', module: 'ETAT — Emergency Signs',
    text: 'In ETAT, oxygen saturation (SpO₂) below what level requires oxygen administration in a child with emergency signs?',
    options: ['A. Below 99%', 'B. Below 95%', 'C. Below 94%', 'D. Below 90%'],
    correct: 2,
    explanation: 'For a child with any emergency signs, oxygen should be given if SpO₂ is below 94%. In children with only respiratory distress (not other emergency signs), the threshold is SpO₂ <90%. Normal SpO₂ is 95–99%. In practice, oxygen is given generously in sick children. The target is to maintain SpO₂ ≥94% in children with emergency signs.',
    tip: 'Emergency signs: give O₂ if SpO₂ <94%. Respiratory distress only: give O₂ if <90%.',
    memory: ''
  },
  {
    id: 151, type: 'recall', module: 'ETAT — Emergency Signs',
    text: 'In ETAT fluid resuscitation for shock in a child over 1 year, the first bolus is:',
    options: ['A. 10 ml/kg over 15 minutes', 'B. 20 ml/kg over 20 minutes', 'C. 30 ml/kg over 30 minutes', 'D. 50 ml/kg over 60 minutes'],
    correct: 2,
    explanation: 'For children over 1 year with shock: give 30 ml/kg in the first 30 minutes, followed by 70 ml/kg over 2.5 hours. For infants: 30 ml/kg over 1 hour, then 70 ml/kg over 5 hours. Infants receive the same total volume but more slowly. After each bolus, reassess for improvement. If no improvement, escalate management.',
    tip: '"30 in 30" for children; "30 in 60" for infants. The 30 ml/kg opening bolus applies to both.',
    memory: ''
  },
  {
    id: 152, type: 'recall', module: 'ETAT — Emergency Signs',
    text: 'The skin pinch test for dehydration should be performed:',
    options: [
      'A. On the forearm, horizontally, for 2 seconds',
      'B. Halfway between belly button and side, vertically, for 1 second',
      'C. On the back of the hand, horizontally, for 3 seconds',
      'D. On the inner thigh, in any direction, for 1 second'
    ],
    correct: 1,
    explanation: 'The ETAT skin pinch test: Location = halfway between belly button and side (abdomen). Direction = vertical (not horizontal). Duration = 1 second pinch. Results: <1 second return = normal; 1–2 seconds = some dehydration; >2 seconds = severe dehydration. Horizontal pinching or wrong location gives inaccurate results.',
    tip: 'Vertical abdominal pinch, 1 second. "Goes back in a flash = normal; stays = severe."',
    memory: ''
  },
  {
    id: 153, type: 'recall', module: 'ETAT — Priority Signs',
    text: 'A 6-week-old infant presenting with fever is classified in ETAT as:',
    options: ['A. Non-urgent (Green)', 'B. Priority (Yellow)', 'C. Emergency (Red)', 'D. Requires no further assessment'],
    correct: 1,
    explanation: 'Any infant less than 2 months old (tiny baby) is classified as a Priority (Yellow) patient by age alone, regardless of other symptoms. Additionally, fever in any child is a priority sign (T = Temperature in the "3 TPR-MOB" priority mnemonic). A 6-week-old with fever satisfies both — tiny baby + temperature — making it clearly Priority. Any <2-month-old requires urgent assessment.',
    tip: '"Tiny baby (<2 months) = always Priority, no exceptions."',
    memory: ''
  },
  {
    id: 154, type: 'recall', module: 'ETAT — Priority Signs',
    text: 'In ETAT, "O" in the priority signs stands for:',
    options: ['A. Oliguria (decreased urine output)', 'B. Oedema of both feet', 'C. Obtunded consciousness', 'D. Oral rehydration failure'],
    correct: 1,
    explanation: 'In ETAT priority signs (3 TPR-MOB): O = Oedema of both feet, which indicates protein deficiency (kwashiorkor) or nephrotic syndrome. Both feet must be swollen (bilateral pitting oedema) to qualify. One swollen foot could be a local injury. B = Burns (major). M = Malnutrition (visible wasting). P = Pallor (severe anaemia). R = Respiratory distress (moderate).',
    tip: 'O = bilateral foot oedema = nutritional problem (kwashiorkor). One foot = local issue.',
    memory: ''
  },
  {
    id: 155, type: 'recall', module: 'ETAT — Emergency Signs',
    text: 'When managing a child with active convulsions in ETAT, which action should be AVOIDED?',
    options: ['A. Placing the child in lateral (side-lying) position', 'B. Giving oxygen if available', 'C. Restraining the child\'s movements', 'D. Suctioning secretions from the mouth'],
    correct: 2,
    explanation: 'Restraining a convulsing child should be AVOIDED — it can cause injury to joints and bones. The correct management is: Airway (side position), Breathing (oxygen if available), Circulation (check for shock), DO NOT restrain, and Eliminate secretions (suction). The lateral position prevents aspiration of secretions and maintains a patent airway.',
    tip: 'NEVER restrain a seizing child. Position laterally, give O₂, suction, and observe.',
    memory: ''
  },
  {
    id: 156, type: 'recall', module: 'ETAT — Emergency Signs',
    text: 'In ETAT, the severe dehydration sign "LUS" stands for:',
    options: [
      'A. Lethargic, Unconscious, Severe skin turgor',
      'B. Lethargic/unconscious, Unable to drink, Sunken eyes + slow skin pinch',
      'C. Low pulse, Unresponsive, Sunken fontanel',
      'D. Loss of tone, Unsteady gait, Sweating'
    ],
    correct: 1,
    explanation: 'LUS = Lethargic/unconscious + Unable to drink + Sunken eyes with slow skin pinch (>2 seconds). All three together indicate severe dehydration requiring immediate IV/intraosseous fluid resuscitation. A child with severe dehydration cannot wait — they are at risk of hypovolemic shock. This is an Emergency (Red) condition in ETAT.',
    tip: 'LUS: if any child has ALL three, treat as Emergency dehydration.',
    memory: ''
  },
  {
    id: 157, type: 'recall', module: 'Nutrition & Clinical Monitoring',
    text: 'WHO recommends exclusive breastfeeding for the first:',
    options: ['A. 3 months', 'B. 4 months', 'C. 6 months', 'D. 12 months'],
    correct: 2,
    explanation: 'Breastfeeding is recommended exclusively for the first 6 months of life, with continued breastfeeding alongside appropriate complementary foods up to 2 years and beyond. Solid foods should begin at around 6 months. Breastmilk provides optimal nutrition, passive immunity, and promotes bonding. Early introduction of solids (<4 months) is associated with increased allergy and obesity risk.',
    tip: 'Exclusive breastfeeding = first 6 months. Solids begin at 6 months.',
    memory: ''
  },
  {
    id: 158, type: 'recall', module: 'Nutrition & Clinical Monitoring',
    text: 'BAER (Brainstem Auditory Evoked Response) is routinely performed at:',
    options: ['A. 6 months of age', 'B. 12 months of age', 'C. Birth', 'D. 2 years of age'],
    correct: 2,
    explanation: 'BAER (Brainstem Auditory Evoked Response) is a hearing screening test performed at birth as part of universal newborn hearing screening. Hearing ability directly correlates with speech development — undetected hearing loss leads to speech delay. Early detection allows for timely audiological and speech therapy intervention. Repeat screening may be indicated if initial results are abnormal.',
    tip: 'Newborn hearing screen (BAER) at birth. Missed hearing → missed speech development.',
    memory: ''
  },
  {
    id: 159, type: 'critical', module: 'Critical Thinking — Nursing Application',
    text: 'A mother brings her 5-month-old for a well-child visit. She is concerned because her baby cannot yet sit alone. The nurse\'s best response is:',
    options: [
      'A. Refer immediately to a paediatric neurologist',
      'B. Reassure the mother that sitting alone is expected at 6 months, not yet a concern',
      'C. Order an urgent CT brain to rule out structural abnormality',
      'D. Begin physiotherapy immediately to prevent further delay'
    ],
    correct: 1,
    explanation: 'Sitting alone briefly is a milestone expected at 6 months, with sitting alone steadily expected at 7–8 months. A 5-month-old not yet sitting alone is developmentally appropriate — it is not yet a red flag. The nurse should reassure the mother, explain the expected timeline, and reinforce that sitting with support is the current expectation. Referral or imaging is not warranted at this stage.',
    tip: 'Always compare the child\'s current ability against the expected milestone for their age, not the next milestone.',
    memory: ''
  },
  {
    id: 160, type: 'critical', module: 'Critical Thinking — Nursing Application',
    text: 'A 15-month-old is brought in because he is not yet walking alone. He walks holding onto furniture and stands with minimal support. Which action is most appropriate?',
    options: [
      'A. Reassure the parents — this is within normal developmental range',
      'B. Refer for urgent neurology assessment',
      'C. Advise parents to avoid letting the child hold furniture to force independent walking',
      'D. Diagnose developmental delay and begin physiotherapy'
    ],
    correct: 0,
    explanation: 'Walking holding furniture is a milestone at 11 months. Standing with minimal support and walking holding furniture at 15 months is within normal range. The red flag is inability to walk alone by 18 months. At 15 months, this child is still within the normal window, so reassurance is the correct response. Referral would be appropriate if he still cannot walk alone by 18 months.',
    tip: 'Know the red flag threshold (18 months for walking alone), not just the typical milestone (12 months).',
    memory: ''
  },
  {
    id: 161, type: 'critical', module: 'Critical Thinking — Nursing Application',
    text: 'A 2-year-old child is brought to the clinic and the nurse calculates an expected weight of 12 kg. The child weighs 9 kg. Which response is most appropriate?',
    options: [
      'A. Document as normal — formula calculations are only estimates',
      'B. Further assess growth history, feeding history, and plot on growth chart for pattern',
      'C. Immediately diagnose malnutrition and begin nutritional supplementation',
      'D. Reassure the parents that toddlers are naturally thin'
    ],
    correct: 1,
    explanation: 'Expected weight for a 2-year-old: 2×2+8=12 kg. At 9 kg, this child is significantly below expected weight. The correct nursing response is to gather more information: review growth chart trajectory, assess feeding history, conduct a physical exam, and investigate for underlying causes (medical, social, nutritional) before labelling or intervening. A single measurement without context is insufficient for diagnosis.',
    tip: 'Formulas are guides. Always plot on growth charts and look at the TREND, not a single data point.',
    memory: ''
  },
  {
    id: 162, type: 'critical', module: 'Critical Thinking — Nursing Application',
    text: 'A nurse is teaching parents about safety for their 18-month-old toddler. Which concern is most developmentally appropriate to address?',
    options: [
      'A. Risk of downloading inappropriate apps on mobile devices',
      'B. Risk of injury from increased mobility and lack of understanding of danger',
      'C. Risk of substance misuse and peer pressure',
      'D. Risk of school bullying and academic failure'
    ],
    correct: 1,
    explanation: 'At 18 months (toddler stage), the primary safety concern is the combination of increasing mobility (walking, climbing) with a complete lack of understanding of danger. Toddlers cannot assess risk — they run into roads, reach for hot objects, and climb furniture. Childproofing, supervision, and removing hazards are the key interventions. Substance misuse and bullying are adolescent/school-age concerns.',
    tip: 'Safety teaching must match the developmental stage. Mobility without danger awareness = toddler priority.',
    memory: ''
  },
  {
    id: 163, type: 'critical', module: 'Critical Thinking — Nursing Application',
    text: 'During a 4-year-old\'s well-child visit, the parent reports the child frequently says "I want to do it myself" and becomes upset when stopped. The nurse interprets this as:',
    options: [
      'A. Early onset of oppositional defiant disorder',
      'B. Normal preschool behaviour consistent with Erikson\'s Initiative vs. Guilt stage',
      'C. A sign of inadequate parental discipline',
      'D. Normal toddler autonomy — late presentation but within range'
    ],
    correct: 1,
    explanation: 'Wanting to do things independently and showing frustration when thwarted is classic Erikson\'s Initiative vs. Guilt behaviour seen in preschoolers (3–6 years). This reflects the drive to explore, attempt, and master new tasks. At 4 years, this is entirely normal and healthy. It should be supported by giving the child safe opportunities to attempt tasks, fostering their sense of initiative and purpose.',
    tip: 'Erikson stages = developmental context for behaviour. "I want to do it" = Initiative, not defiance.',
    memory: ''
  },
  {
    id: 164, type: 'critical', module: 'Critical Thinking — Nursing Application',
    text: 'A 9-year-old with a new diagnosis of Type 1 diabetes needs to learn blood glucose monitoring. Based on Piaget\'s cognitive development theory, which teaching approach is most appropriate?',
    options: [
      'A. Use abstract explanations of biochemical processes affecting blood sugar',
      'B. Focus only on parental education — the child cannot understand',
      'C. Use concrete, hands-on demonstrations and return demonstrations with real equipment',
      'D. Rely solely on written pamphlets with diagrams'
    ],
    correct: 2,
    explanation: 'A 9-year-old is in Piaget\'s Concrete Operational Stage (7–11 years), meaning they learn best through concrete, tangible, hands-on experiences — not abstract explanations. The most effective approach is return demonstration with actual equipment. Children in this stage can understand cause-effect with concrete examples ("when you eat sugar, your blood glucose goes up"), but biochemical abstraction is beyond their stage.',
    tip: 'Concrete Operational = teach WITH real objects and demonstrations. Abstract explanations will not land.',
    memory: ''
  },
  {
    id: 165, type: 'critical', module: 'Critical Thinking — Nursing Application',
    text: 'A child is brought to the emergency department with blue lips, grunting respirations, and visible chest retractions. Using ETAT, what is the triage category and primary emergency sign?',
    options: [
      'A. Priority (Yellow) — Moderate respiratory distress',
      'B. Non-urgent (Green) — Normal physiological variation',
      'C. Emergency (Red) — Severe respiratory distress',
      'D. Priority (Yellow) — Pallor'
    ],
    correct: 2,
    explanation: 'Cyanosis (blue lips), grunting, and chest retractions are all signs of severe respiratory distress — an Emergency (Red) sign in ETAT requiring immediate intervention. Grunting indicates alveolar collapse and is a sign of impending respiratory failure. Chest indrawing shows the use of accessory muscles and indicates laboured breathing. This child needs immediate airway management and oxygen.',
    tip: 'Cyanosis + grunting + retractions = Red emergency. Do not delay for triage paperwork.',
    memory: ''
  }
];
