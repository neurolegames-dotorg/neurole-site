/* Tachy questions. "# id|topic|question" starts a question. Each line after it is one answer:
   points (10 common, 25 known, 50 hard, 100 rare)|answer|what it teaches|other spellings, separated by commas */
window.TACHY_QUESTIONS = `
# cranial|Neuro|Name the cranial nerves
10|Optic nerve|CN II. Carries vision from the eye to the brain.|cn ii,cn 2,cranial nerve 2,cranial nerve ii
10|Facial nerve|CN VII. Moves the face, tastes the front of the tongue. Bell’s palsy is a weak facial nerve.|cn vii,cn 7
10|Olfactory nerve|CN I. Smell. It can be torn by a blow to the head.|cn i,cn 1
25|Vagus nerve|CN X. Slows the heart, runs the gut, moves the voice box and palate.|cn x,cn 10,vagal nerve
25|Trigeminal nerve|CN V. Feels the face and powers chewing.|cn v,cn 5
25|Oculomotor nerve|CN III. Moves most eye muscles, lifts the lid and shrinks the pupil.|cn iii,cn 3
50|Vestibulocochlear nerve|CN VIII. Hearing and balance.|cn viii,cn 8,auditory nerve,acoustic nerve,vestibular cochlear
50|Hypoglossal nerve|CN XII. Moves the tongue. The tongue points toward the weak side.|cn xii,cn 12
50|Accessory nerve|CN XI. Shrugs the shoulders and turns the head.|cn xi,cn 11,spinal accessory
50|Glossopharyngeal nerve|CN IX. Taste at the back of the tongue, and the feeling half of the gag reflex.|cn ix,cn 9
100|Abducens nerve|CN VI. Turns the eye outward. High pressure in the skull can stretch it.|cn vi,cn 6,abducent
100|Trochlear nerve|CN IV. Works the superior oblique muscle. Damage makes it hard to look down stairs.|cn iv,cn 4
# stroke|Neuro|Name conditions that can look like a stroke
10|Migraine with aura|Symptoms usually spread slowly over minutes, while a stroke hits all at once.|migraine,hemiplegic migraine
10|Seizure|Weakness after a seizure (Todd’s paralysis) can last hours.|seizures,epilepsy,todds paralysis,todds paresis,postictal state
25|Low blood sugar|Can cause one-sided weakness. This is why glucose is checked right away.|hypoglycemia,hypoglycaemia
25|Bell’s palsy|The whole half of the face is weak, forehead included. A stroke in the brain usually spares the forehead.|bells palsy,facial palsy,facial nerve palsy
25|Brain tumor|Usually builds up over weeks, but bleeding into it can be sudden.|tumor,brain tumour,brain cancer,brain mass,glioma,glioblastoma
50|Multiple sclerosis|An attack usually builds over hours to days, often in a younger person.|ms
50|Functional neurological disorder|Real symptoms from a problem with how the brain works, not from damage.|conversion disorder,functional weakness,fnd,functional disorder
50|Vertigo from the inner ear|Vestibular neuritis causes spinning and vomiting without other brain signs.|vertigo,vestibular neuritis,labyrinthitis,bppv,peripheral vertigo
50|Subdural hematoma|Blood under the brain’s outer covering, often after a minor fall in an older person.|subdural,subdural haematoma,subdural hemorrhage
50|Infection|A fever or urine infection can bring back the signs of an old stroke.|sepsis,uti,urinary tract infection
50|Fainting|Brief blackout from low blood flow, with a quick recovery.|syncope
100|Encephalitis|Brain inflammation. Look for fever, confusion and seizures.|herpes encephalitis,brain infection,meningitis,meningoencephalitis
100|Brain abscess|A pocket of infection. Headache, fever and signs that slowly grow.|abscess
100|Hypertensive encephalopathy|Very high blood pressure causing headache, confusion and vision changes.|pres,posterior reversible encephalopathy syndrome,hypertensive emergency
100|Low sodium|Can cause confusion, seizures and sometimes focal signs.|hyponatremia,hyponatraemia
100|Myasthenia gravis|Tired muscles: drooping lids, double vision and slurred speech that vary through the day.|myasthenia
100|Wernicke encephalopathy|Low vitamin B1: confusion, eye movement problems and unsteady walking.|wernickes,wernicke,thiamine deficiency
100|High blood sugar|Very high glucose can cause weakness or seizures that improve with treatment.|hyperglycemia,hyperglycaemia,hhs
100|Drug or alcohol intoxication|Slurred speech and unsteadiness. Never assume it without checking for stroke.|alcohol,intoxication,drunk,drug overdose,overdose,drugs
100|Transient global amnesia|Sudden loss of new memory for hours in someone otherwise well.|tga
# parkinson|Neuro|Name signs and symptoms of Parkinson’s disease
10|Tremor at rest|A slow “pill-rolling” shake that eases when the hand is used.|tremor,resting tremor,shaking,shakiness,pill rolling tremor
10|Slow movement|Bradykinesia. It has to be present to make the diagnosis.|bradykinesia,slowness,slow,akinesia,hypokinesia
10|Stiffness|Rigidity. The arm may move in small catches, like a cogwheel.|rigidity,cogwheel rigidity,stiff muscles,rigid
10|Balance problems|Postural instability. Usually comes later in the disease.|postural instability,falls,falling,poor balance,imbalance
25|Shuffling walk|Short steps, often with less arm swing.|shuffling gait,shuffling,festinating gait,festination,parkinsonian gait
25|Blank face|Hypomimia. The face shows less expression.|masked face,mask like face,hypomimia,masked facies,reduced facial expression
25|Soft voice|Hypophonia. Speech gets quiet and flat.|hypophonia,quiet voice,speech problems,slurred speech,dysarthria
25|Small handwriting|Micrographia. Writing shrinks across the line.|micrographia
25|Depression|Common, and can come before the movement signs.|low mood
25|Dementia|Often affects attention and planning before memory.|cognitive decline,memory loss,cognitive impairment
50|Stooped posture|Leaning forward when standing and walking.|stooping,hunched posture,camptocormia
50|Constipation|Can start many years before the tremor.|
50|Less arm swing|Often on one side first.|reduced arm swing,decreased arm swing
50|Trouble swallowing|Dysphagia. Raises the risk of food entering the lungs.|dysphagia,swallowing problems,difficulty swallowing
50|Trouble sleeping|Broken sleep is common, from the disease and its medicines.|insomnia,sleep problems,sleep disturbance
50|Freezing|The feet suddenly feel glued to the floor.|freezing of gait,freezing gait
50|Anxiety|Can rise and fall with medicine levels.|
50|Hallucinations|Usually visual. Can come from the disease or its medicines.|psychosis,visual hallucinations
100|Loss of smell|Often years before the diagnosis.|anosmia,hyposmia,reduced smell
100|Acting out dreams|REM sleep behavior disorder. One of the strongest early warning signs.|rem sleep behavior disorder,rem sleep behaviour disorder,rbd
100|Drooling|Mostly from swallowing less often.|sialorrhea,excess saliva
100|Low blood pressure on standing|Orthostatic hypotension. The nerves that control vessels are affected.|orthostatic hypotension,postural hypotension,dizziness on standing
100|Urinary urgency|The bladder’s nerve control is affected.|bladder problems,urinary problems,urinary frequency,nocturia,incontinence
100|Oily skin|Seborrheic dermatitis is more common.|seborrheic dermatitis,seborrhea
100|Fatigue|Very common and often overlooked.|tiredness
# transmitters|Neuro|Name neurotransmitters and brain messengers
10|Dopamine|Movement, reward and motivation. Low in the movement circuits in Parkinson’s.|da
10|Serotonin|Mood, sleep and gut movement. SSRIs raise it at the synapse.|5ht,5 ht,5 hydroxytryptamine
10|Adrenaline|Epinephrine. More of a hormone, with a small role in the brain.|epinephrine
25|Noradrenaline|Norepinephrine. Alertness. Made mainly in the locus coeruleus.|norepinephrine
25|GABA|The brain’s main “slow down” signal. Benzodiazepines boost it.|gamma aminobutyric acid
25|Glutamate|The brain’s main “go” signal. Key for learning.|glutamic acid
25|Acetylcholine|Makes muscles contract and supports memory. Low in Alzheimer’s.|ach
25|Endorphins|The body’s own opioids. They dull pain.|endorphin,beta endorphin
25|Histamine|Keeps you awake. Older allergy pills block it and make you sleepy.|
50|Glycine|A “slow down” signal in the spinal cord. Strychnine blocks it.|
50|Oxytocin|Bonding, and contractions in labor.|
50|Melatonin|A hormone that signals night time.|
50|Substance P|Carries pain signals in the spinal cord.|
50|Adenosine|Builds up while you are awake. Caffeine blocks it.|
50|Vasopressin|Keeps water in the body and affects social behavior.|adh,antidiuretic hormone
50|Enkephalins|Small natural opioids that dampen pain in the spinal cord.|enkephalin
100|Orexin|Holds you awake. Lost in narcolepsy with cataplexy.|hypocretin
100|Anandamide|The body’s own cannabis-like signal. Named from the Sanskrit for bliss.|endocannabinoid,endocannabinoids,2 ag
100|Nitric oxide|A gas that signals without vesicles and widens blood vessels.|no
100|Aspartate|Another “go” signal, related to glutamate.|aspartic acid
100|Neuropeptide Y|A strong drive to eat.|npy
100|CGRP|Widens vessels in migraine. Newer migraine drugs block it.|calcitonin gene related peptide
100|Dynorphin|A natural opioid linked to stress and unease.|dynorphins
100|ATP|The energy molecule also works as a signal between cells.|adenosine triphosphate
100|Cholecystokinin|A gut hormone also found in the brain, linked to fullness and anxiety.|cck
100|Somatostatin|Quiets hormone release and other neurons.|
100|Carbon monoxide|Made in tiny amounts by the body as a signal, and poisonous when breathed in.|co
# seizure|Neuro|Name causes of a seizure
10|Epilepsy|A lasting tendency to have seizures without a trigger.|
10|Head injury|Bleeding or scarring can trigger seizures early or years later.|head trauma,tbi,traumatic brain injury,concussion,trauma
10|Fever|Febrile seizures affect about 1 in 25 young children. Most are harmless.|febrile seizure,high temperature,febrile convulsion
10|Stroke|The most common cause of new epilepsy in older adults.|brain bleed,intracerebral hemorrhage,ischemic stroke,brain hemorrhage
25|Brain tumor|A first seizure in an adult always deserves a look at the brain.|tumor,brain tumour,brain cancer,glioma,brain metastases,meningioma
25|Low blood sugar|Quick to check and quick to fix.|hypoglycemia,hypoglycaemia
25|Alcohol withdrawal|Usually 6 to 48 hours after the last drink. It can be deadly.|alcohol,delirium tremens
25|Meningitis|Fever, headache and a stiff neck.|bacterial meningitis
25|Drugs|Cocaine, amphetamines and some prescribed medicines can do it.|cocaine,drug overdose,overdose,amphetamines,stimulants
25|Lack of sleep|A common trigger in people who already have epilepsy.|sleep deprivation
25|Missed epilepsy medicine|One of the most common reasons people with epilepsy end up in the ER.|missed medication,medication noncompliance,noncompliance
50|Encephalitis|Brain inflammation, often from the herpes simplex virus.|herpes encephalitis,brain infection
50|Low sodium|Fast drops are the most dangerous.|hyponatremia,hyponatraemia
50|Lack of oxygen|After cardiac arrest or drowning.|hypoxia,anoxia,cardiac arrest
50|Eclampsia|Seizures with high blood pressure in pregnancy. Treated with magnesium.|preeclampsia,pre eclampsia
50|Low calcium|Nerves become overexcitable. Tingling and cramps come first.|hypocalcemia,hypocalcaemia
50|Kidney failure|Waste products build up and irritate the brain.|uremia,uraemia,renal failure
50|Alzheimer’s disease|Raises seizure risk, especially with early onset.|alzheimers,dementia
50|High blood sugar|Can cause seizures, sometimes only in one limb.|hyperglycemia,hyperglycaemia
50|Flashing lights|Only in the small share of people with photosensitive epilepsy.|photosensitivity,strobe lights
100|Low magnesium|Seen with alcohol misuse and some stomach acid drugs.|hypomagnesemia,hypomagnesaemia
100|Tapeworm cysts in the brain|Neurocysticercosis. A leading cause of epilepsy in many parts of the world.|neurocysticercosis,cysticercosis,tapeworm
100|Benzodiazepine withdrawal|Stopping suddenly is dangerous. The dose must come down slowly.|benzo withdrawal,xanax withdrawal,barbiturate withdrawal
100|Tuberous sclerosis|A genetic condition with growths in the brain, skin and kidneys.|tsc
100|Autoimmune encephalitis|The immune system attacks brain receptors, as in anti-NMDA encephalitis.|anti nmda receptor encephalitis,nmda encephalitis,limbic encephalitis
100|Blood vessel malformation|An AVM or cavernoma can bleed or irritate nearby brain.|avm,arteriovenous malformation,cavernoma
100|Vitamin B6 deficiency|Suspect it in newborns, or after isoniazid.|pyridoxine deficiency,b6 deficiency,isoniazid
100|Very high blood pressure|Hypertensive encephalopathy or PRES.|pres,hypertensive encephalopathy,hypertension
100|Lead poisoning|Mostly a danger to young children.|lead
100|Brain abscess|A pocket of infection in the brain.|abscess
100|Hepatic encephalopathy|Liver failure lets toxins reach the brain.|liver failure
# headache|Neuro|Name causes of a headache
10|Migraine|Throbbing, often one-sided, with nausea and dislike of light.|migraines
10|Tension headache|The most common kind. Feels like a tight band.|tension,stress,tension type headache
10|Dehydration|Eases with fluids.|
10|Lack of sleep|Too little or too much can both do it.|sleep deprivation,tiredness
10|Head injury|Worsening headache after an injury needs urgent care.|concussion,head trauma,trauma
10|Sinus infection|Many “sinus headaches” turn out to be migraine.|sinusitis
25|Cluster headache|Severe pain around one eye with tearing, in bouts.|cluster
25|Meningitis|Add fever and a stiff neck and it is an emergency.|
25|Brain tumor|Headache alone is rarely a tumor. New neurological signs matter more.|tumor,brain tumour,brain cancer
25|Caffeine withdrawal|Starts 12 to 24 hours after the last cup.|caffeine
25|High blood pressure|Only when it is very high.|hypertension,hypertensive crisis
25|Hangover|Alcohol and dehydration together.|alcohol
25|Flu|Fever from any infection can cause headache.|influenza,cold,fever,infection,covid,covid 19,viral infection
25|Eye strain|Often blamed. Glasses fix only some of these.|eyestrain,vision problems
50|Brain bleed|A sudden “worst headache of my life” may be a subarachnoid hemorrhage. Call emergency services.|subarachnoid hemorrhage,subarachnoid haemorrhage,aneurysm,brain aneurysm,brain hemorrhage,sah,hemorrhagic stroke
50|Medication overuse|Taking painkillers on too many days causes headache itself.|medication overuse headache,rebound headache,painkiller overuse
50|Subdural hematoma|Slow bleeding, often in older people after a small knock.|subdural
50|Tooth or jaw problem|Pain from the jaw joint can spread to the temple.|tmj,tmj disorder,toothache,temporomandibular joint,teeth grinding,bruxism
50|Neck problem|Cervicogenic headache starts in the neck joints.|neck pain,cervicogenic headache,neck strain,cervicogenic
50|Glaucoma|A red painful eye with halos around lights is an emergency.|acute glaucoma,angle closure glaucoma
50|Carbon monoxide|Suspect it when a whole household has headaches.|carbon monoxide poisoning,co poisoning
50|Stroke|More often with bleeding than with a clot.|
100|Giant cell arteritis|Over 50 with scalp tenderness and jaw pain. Steroids protect the eyesight.|temporal arteritis,gca
100|Idiopathic intracranial hypertension|High pressure without a mass. Can cost vision.|iih,pseudotumor cerebri
100|Trigeminal neuralgia|Electric shocks in the face, set off by touch.|
100|Spinal fluid leak|Worse on standing, better lying down. Can follow a spinal tap.|csf leak,low pressure headache,post lumbar puncture headache,spinal tap,post dural puncture headache
100|Clot in the brain’s veins|Cerebral venous thrombosis. Think of it after childbirth or with the pill.|cerebral venous sinus thrombosis,venous sinus thrombosis,cvst,cvt,cerebral venous thrombosis
100|Artery tear in the neck|Carotid or vertebral dissection. Neck pain after minor injury.|carotid dissection,vertebral dissection,cervical artery dissection,arterial dissection
100|Preeclampsia|New headache late in pregnancy needs a blood pressure check.|pre eclampsia
100|Altitude sickness|Going up too fast.|mountain sickness,high altitude
100|Chiari malformation|Pain at the back of the head with coughing.|chiari
100|Pheochromocytoma|Headache, sweating and a racing heart in spells.|phaeochromocytoma
100|Hydrocephalus|Fluid builds up inside the brain.|
# chest|Heart and lungs|Name causes of chest pain
10|Heart attack|Pressure that may spread to the arm or jaw. Call emergency services.|myocardial infarction,mi,stemi,nstemi,acute coronary syndrome
10|Angina|Pressure with effort that eases with rest.|stable angina,unstable angina,coronary artery disease,ischemia
10|Acid reflux|Burning after meals or lying down.|gerd,heartburn,reflux,gord,acid indigestion,indigestion
10|Panic attack|Fast heartbeat, tingling and fear. A diagnosis made after ruling out the heart.|anxiety,panic,panic disorder
10|Muscle strain|Hurts when you press or move.|pulled muscle,muscle pain,musculoskeletal pain
25|Pneumonia|Pain with breathing, plus cough and fever.|chest infection
25|Blood clot in the lung|Pulmonary embolism. Sudden breathlessness.|pulmonary embolism,pe,pulmonary embolus
25|Broken rib|Sharp pain with each breath after an injury.|rib fracture,fractured rib,trauma
25|Collapsed lung|Pneumothorax. Sudden, one-sided. Classic in tall thin young people.|pneumothorax,tension pneumothorax
25|Pericarditis|Sharp pain that eases when leaning forward.|
50|Aortic dissection|A tearing pain through to the back. A true emergency.|dissection,aortic tear
50|Costochondritis|Sore spots where the ribs meet the breastbone.|
50|Pleurisy|Inflamed lung lining that hurts with each breath.|pleuritis
50|Shingles|Burning in a band on one side. Pain can come before the rash.|herpes zoster,zoster
50|Asthma|Tightness with wheeze.|bronchospasm
50|Gallstones|Pain after fatty food can be felt in the chest.|cholecystitis,gallbladder,biliary colic
50|Myocarditis|Heart muscle inflammation, often after a virus.|
50|Lung cancer|Constant pain, weight loss or coughing blood.|cancer
50|Stomach ulcer|Upper belly pain that can feel like chest pain.|peptic ulcer,ulcer,peptic ulcer disease,gastritis
50|Pancreatitis|Severe upper belly pain going through to the back.|
100|Esophageal spasm|Can feel just like angina.|oesophageal spasm
100|Esophageal rupture|Severe pain after forceful vomiting. Boerhaave syndrome.|boerhaave,boerhaave syndrome,oesophageal rupture,esophageal perforation
100|Broken-heart syndrome|Takotsubo. The heart balloons after a shock.|takotsubo,takotsubo cardiomyopathy,stress cardiomyopathy
100|Aortic stenosis|A narrow valve: chest pain, fainting and breathlessness.|
100|Hypertrophic cardiomyopathy|Thick heart muscle. A cause of sudden death in young athletes.|hcm,hocm
100|Cocaine|Squeezes the heart’s arteries.|cocaine use,drugs
100|Sickle cell crisis|Acute chest syndrome is a leading cause of death in sickle cell disease.|acute chest syndrome,sickle cell,sickle cell disease
100|Coronary spasm|Prinzmetal angina. Often at night, at rest.|prinzmetal angina,vasospastic angina,vasospasm
100|Hiatal hernia|Part of the stomach slides up into the chest.|hiatus hernia
100|Swallowing tube inflammation|Esophagitis, including from pills stuck on the way down.|esophagitis,oesophagitis
100|Cardiac tamponade|Fluid squeezes the heart. Low blood pressure and full neck veins.|tamponade,pericardial effusion
# heartrisk|Heart and lungs|Name risk factors for heart disease
10|Smoking|Stopping starts to lower the risk within a year.|cigarettes,tobacco,smoker,vaping
10|High blood pressure|Damages arteries silently for years.|hypertension
10|High cholesterol|LDL is the one that builds plaque.|cholesterol,hyperlipidemia,dyslipidemia,ldl,high ldl
10|Diabetes|Speeds up plaque. Heart attacks may be painless.|type 2 diabetes,high blood sugar,type 1 diabetes,prediabetes
10|Obesity|Belly fat matters most.|overweight,being overweight,high bmi
10|Family history|Early disease in a parent or sibling counts most.|genetics,genes
10|Lack of exercise|About 150 minutes a week of brisk walking helps.|inactivity,sedentary lifestyle,physical inactivity,sedentary
25|Older age|Risk climbs after 45 in men and 55 in women.|age,aging,ageing
25|Poor diet|Too much salt, sugar and saturated fat.|unhealthy diet,diet,high fat diet,salt,high salt diet
25|Stress|Long-term stress raises blood pressure and habits that harm.|chronic stress
25|Heavy drinking|Raises blood pressure and weakens heart muscle.|alcohol,alcohol use,drinking
25|Male sex|Men get it earlier. Women catch up after menopause.|being male,male,gender,sex
50|Kidney disease|One of the strongest risks, and often missed.|chronic kidney disease,ckd,renal disease
50|Sleep apnea|Repeated low oxygen raises blood pressure.|sleep apnoea,osa,poor sleep,lack of sleep
50|Menopause|Losing estrogen shifts cholesterol the wrong way. Early menopause counts more.|early menopause
50|Depression|Linked to getting heart disease and to doing worse after.|
100|Preeclampsia|A pregnancy complication that raises risk for decades.|pre eclampsia,gestational diabetes,pregnancy complications
100|Lipoprotein(a)|An inherited particle. One blood test in a lifetime can find it.|lp a,lpa,lipoprotein a
100|Rheumatoid arthritis|Long-term inflammation harms arteries.|inflammation,chronic inflammation
100|Lupus|Raises risk even in young women.|sle
100|HIV|Raises risk through long-term inflammation.|
100|Air pollution|Fine particles inflame arteries.|pollution
100|High triglycerides|Often travel with diabetes and belly fat.|triglycerides,hypertriglyceridemia
100|Psoriasis|Skin inflammation goes along with artery inflammation.|
100|Low HDL|The “good” cholesterol being low is a warning sign.|hdl
100|South Asian ancestry|Risk starts younger and at a lower weight.|ethnicity,race,south asian
# hormones|Body basics|Name hormones
10|Insulin|From the pancreas. Moves sugar into cells.|
10|Estrogen|Shapes the menstrual cycle and protects bone.|oestrogen,estradiol
10|Testosterone|Muscle, bone and sex drive, in all sexes.|
10|Adrenaline|Fight or flight. From the adrenal glands.|epinephrine
25|Cortisol|The stress hormone. Highest in the morning.|
25|Progesterone|Holds the womb lining in place for pregnancy.|
25|Growth hormone|From the pituitary. Too much in adults causes acromegaly.|gh,human growth hormone,hgh,somatotropin
25|Thyroxine|T4. Sets the body’s speed.|t4,thyroid hormone
25|Melatonin|Tells the body it is night.|
25|Glucagon|Raises blood sugar. Insulin’s opposite.|
25|Oxytocin|Labor contractions and milk release.|
25|Leptin|From fat cells. Says “full”.|
25|Ghrelin|From the stomach. Says “hungry”.|
50|Antidiuretic hormone|Vasopressin. Saves water in the kidneys. Too little causes huge urine output.|adh,vasopressin
50|Prolactin|Makes milk.|
50|Triiodothyronine|T3. The more active thyroid hormone.|t3
50|FSH|Grows eggs and supports sperm.|follicle stimulating hormone
50|LH|Its surge releases the egg.|luteinizing hormone,luteinising hormone
50|TSH|The brain’s message to the thyroid. The first test for thyroid trouble.|thyroid stimulating hormone,thyrotropin
50|Aldosterone|Holds salt and pushes out potassium.|
50|hCG|What pregnancy tests detect.|human chorionic gonadotropin,beta hcg
50|Parathyroid hormone|Raises blood calcium by drawing it from bone.|pth
50|Noradrenaline|Raises blood pressure by tightening vessels.|norepinephrine
50|Erythropoietin|From the kidneys. Tells marrow to make red cells.|epo
100|ACTH|From the pituitary. Tells the adrenals to make cortisol.|adrenocorticotropic hormone,corticotropin
100|Calcitonin|Lowers calcium slightly. A marker for medullary thyroid cancer.|
100|Somatostatin|The “off switch” for many other hormones.|
100|GLP-1|A gut hormone. Semaglutide copies it.|glp1,glp 1,glucagon like peptide 1
100|Gastrin|Turns on stomach acid.|
100|Secretin|The first hormone ever found, in 1902. Tells the pancreas to release bicarbonate.|
100|Cholecystokinin|Squeezes the gallbladder after a fatty meal.|cck
100|Renin|From the kidney. Starts the chain that raises blood pressure.|
100|Angiotensin II|Tightens vessels. ACE inhibitors stop it being made.|angiotensin
100|ANP|From the stretched heart. Gets rid of salt and water.|atrial natriuretic peptide,bnp,natriuretic peptide
100|GnRH|Pulses from the hypothalamus start puberty.|gonadotropin releasing hormone
100|CRH|The first step of the stress response.|corticotropin releasing hormone
100|Inhibin|Tells the brain to ease off FSH.|
100|Relaxin|Loosens ligaments in pregnancy.|
100|DHEA|A weak male-type hormone from the adrenals.|dehydroepiandrosterone
100|Calcitriol|Active vitamin D. Helps the gut absorb calcium.|vitamin d
100|Adiponectin|From fat cells. Helps insulin work.|
# bones|Body basics|Name bones of the human body
10|Skull|Really 22 bones joined together.|cranium
10|Femur|The thigh bone. The longest and strongest.|thigh bone,thighbone
10|Rib|Twelve pairs in most people.|ribs,rib cage
10|Humerus|The upper arm. The nerve behind it is the “funny bone”.|upper arm
10|Tibia|The shin bone. Carries most of your weight.|shin bone,shin
10|Pelvis|Made of the hip bones and sacrum.|hip bone,hip,pelvic bone
10|Kneecap|The patella. The largest bone inside a tendon.|patella
10|Collarbone|The clavicle. One of the most often broken bones.|clavicle
25|Fibula|The thin bone beside the tibia.|
25|Radius|The forearm bone on the thumb side.|
25|Ulna|The forearm bone on the little finger side.|
25|Shoulder blade|The scapula.|scapula
25|Breastbone|The sternum. Pressed during CPR.|sternum
25|Jawbone|The mandible. The only skull bone that moves freely.|mandible,jaw
25|Vertebra|Usually 33 at birth, 26 after some fuse.|vertebrae,spine,backbone,vertebral column
25|Tailbone|The coccyx.|coccyx
25|Phalanges|Finger and toe bones. 14 in each hand.|phalanx,finger bones,fingers,toes
25|Heel bone|The calcaneus. The largest bone in the foot.|calcaneus,heel
50|Metacarpals|The bones of the palm.|metacarpal
50|Metatarsals|The long bones of the foot. Runners can crack them.|metatarsal
50|Sacrum|Five fused vertebrae.|
50|Maxilla|The upper jaw.|upper jaw
50|Cheekbone|The zygomatic bone.|zygomatic,zygomatic bone,zygoma
50|Atlas|C1. Holds up the head and lets you nod.|c1
50|Axis|C2. Lets you shake your head “no”.|c2
50|Frontal bone|The forehead.|frontal
50|Parietal bone|The roof and sides of the skull.|parietal
50|Temporal bone|Houses the ear.|temporal
50|Occipital bone|The back of the skull, with the hole for the spinal cord.|occipital
50|Ilium|The wide wing of the hip.|
50|Talus|The ankle bone. No muscles attach to it.|ankle bone
50|Nasal bone|The bridge of the nose.|nose bone
50|Scaphoid|A wrist bone. Breaks heal badly because of its blood supply.|
50|Stapes|The stirrup. The smallest bone, in the middle ear.|stirrup
50|Incus|The anvil, in the middle ear.|anvil
50|Malleus|The hammer, attached to the eardrum.|hammer
100|Hyoid|In the neck. Touches no other bone.|hyoid bone
100|Sphenoid|A butterfly shape behind the eyes. Cradles the pituitary.|sphenoid bone
100|Ethmoid|A light, spongy bone between the eyes.|ethmoid bone
100|Vomer|Part of the wall between the nostrils.|
100|Lacrimal bone|The size of a fingernail, by the tear duct.|lacrimal
100|Palatine bone|The back of the roof of the mouth.|palatine
100|Inferior nasal concha|A scroll-shaped shelf inside the nose.|inferior concha,turbinate,nasal concha
100|Ischium|The part you sit on.|sit bones
100|Pubis|The front of the pelvis.|pubic bone
100|Lunate|A moon-shaped wrist bone. The one that most often slips out.|
100|Triquetrum|A three-cornered wrist bone.|triquetral
100|Pisiform|The pea-shaped bump on the little finger side of the wrist.|
100|Trapezium|Under the thumb. A common place for arthritis.|
100|Trapezoid|The least often broken wrist bone.|
100|Capitate|The largest wrist bone.|
100|Hamate|Has a hook that golfers can break.|
100|Navicular|The keystone of the foot’s arch.|
100|Cuboid|On the outer side of the foot.|
100|Cuneiforms|Three wedge-shaped bones in the midfoot.|cuneiform,medial cuneiform
100|Sesamoids|Small bones inside tendons, as under the big toe.|sesamoid
100|Xiphoid process|The tip of the breastbone. A part, not a separate bone.|xiphoid
# autoimmune|Diagnosis|Name autoimmune diseases
10|Type 1 diabetes|The immune system destroys insulin-making cells.|diabetes,t1d,type one diabetes
10|Lupus|Can affect skin, joints, kidneys and brain.|sle,systemic lupus erythematosus
10|Rheumatoid arthritis|Swollen small joints on both sides, stiff in the morning.|ra
10|Multiple sclerosis|The coating on nerves in the brain and cord is attacked.|ms
10|Celiac disease|Gluten triggers damage to the small bowel.|coeliac disease,celiac,coeliac
10|Crohn’s disease|Can affect any part of the gut, in patches. Immune-driven.|crohns
25|Psoriasis|Skin cells grow too fast, leaving scaly plaques.|
25|Hashimoto’s thyroiditis|The usual cause of an underactive thyroid where iodine is plentiful.|hashimotos,hashimoto thyroiditis,hashimoto
25|Graves’ disease|Antibodies switch the thyroid on. Eyes may bulge.|graves
25|Ulcerative colitis|Affects the colon, starting at the rectum.|uc,colitis,ibd,inflammatory bowel disease
25|Vitiligo|Patches of skin lose their color.|
25|Alopecia areata|Round patches of hair loss.|alopecia
50|Sjögren’s disease|Dry eyes and dry mouth.|sjogrens,sjogren,sjogren syndrome,sjogrens syndrome
50|Myasthenia gravis|Muscles tire with use because their receptors are blocked.|myasthenia
50|Guillain-Barré syndrome|Weakness climbing from the legs, often after an infection.|guillain barre,gbs
50|Ankylosing spondylitis|Stiff lower back in young adults that improves with movement.|axial spondyloarthritis
50|Addison’s disease|The adrenals fail: fatigue, low blood pressure, darker skin.|addisons,adrenal insufficiency
50|Scleroderma|Skin and organs harden.|systemic sclerosis
50|Psoriatic arthritis|Joint disease that goes with psoriasis.|
50|Pernicious anemia|The stomach cannot absorb vitamin B12.|pernicious anaemia
50|Immune thrombocytopenia|Platelets are destroyed, causing bruises.|itp,immune thrombocytopenic purpura
100|Autoimmune hepatitis|The liver is attacked. Usually responds to steroids.|
100|Primary biliary cholangitis|Small bile ducts are destroyed. Itching is an early sign.|pbc,primary biliary cirrhosis
100|Dermatomyositis|Muscle weakness with a rash on the eyelids and knuckles.|polymyositis,myositis
100|Goodpasture disease|Antibodies attack lungs and kidneys together.|goodpasture,goodpastures,anti gbm disease
100|Antiphospholipid syndrome|Clots and pregnancy loss.|aps
100|Pemphigus vulgaris|Fragile blisters on skin and in the mouth.|pemphigus
100|Bullous pemphigoid|Tense blisters in older people.|pemphigoid
100|Neuromyelitis optica|Attacks the optic nerves and spinal cord.|nmo,nmosd,devic disease
100|Granulomatosis with polyangiitis|Vessel inflammation in the nose, lungs and kidneys.|gpa,wegeners,vasculitis,wegener granulomatosis
100|Autoimmune hemolytic anemia|Antibodies burst red blood cells.|hemolytic anemia,autoimmune haemolytic anaemia
100|Lambert-Eaton syndrome|Weakness that briefly improves with use. Often linked to lung cancer.|lambert eaton,lems
100|Rheumatic fever|A reaction to strep that can scar heart valves.|rheumatic heart disease
100|CIDP|A slow, long-lasting cousin of Guillain-Barré.|chronic inflammatory demyelinating polyneuropathy
100|Autoimmune encephalitis|Antibodies attack the brain, as in anti-NMDA encephalitis.|anti nmda receptor encephalitis
100|Lichen sclerosus|White, itchy patches of genital skin.|
# anemia|Diagnosis|Name causes of anemia
10|Iron deficiency|The most common cause worldwide.|low iron,iron,iron deficiency anemia,lack of iron
10|Blood loss|From injury, surgery or slow bleeding.|bleeding,hemorrhage,haemorrhage
10|Heavy periods|The top cause in young women.|menstruation,periods,menorrhagia,heavy menstrual bleeding
25|Vitamin B12 deficiency|Large red cells, and sometimes numb feet.|b12 deficiency,b12,low b12
25|Sickle cell disease|Red cells bend into a crescent and block small vessels.|sickle cell,sickle cell anemia
25|Folate deficiency|Large red cells. Needs go up in pregnancy.|folic acid deficiency,folate,folic acid,low folate
25|Pregnancy|Plasma grows faster than red cells do.|
25|Kidney disease|Failing kidneys make less erythropoietin.|chronic kidney disease,ckd,kidney failure,renal failure
25|Cancer|Iron deficiency in an older adult can be the first sign of bowel cancer.|colon cancer,bowel cancer,colorectal cancer
25|Poor diet|Too little iron, B12 or folate.|malnutrition,vegan diet,diet,vegetarian diet
50|Thalassemia|Inherited trouble making hemoglobin. Very small red cells.|thalassaemia,beta thalassemia,alpha thalassemia
50|Long-term illness|Inflammation locks iron away.|chronic disease,anemia of chronic disease,inflammation,anemia of inflammation
50|Leukemia|Cancer cells crowd out normal marrow.|leukaemia,blood cancer,lymphoma
50|Stomach ulcer|Bleeds slowly, often from painkillers or H. pylori.|peptic ulcer,ulcer,gi bleed,gastrointestinal bleeding
50|Celiac disease|The damaged gut cannot take up iron.|coeliac disease,celiac,malabsorption
50|Pernicious anemia|The stomach stops making intrinsic factor, so B12 is not absorbed.|pernicious anaemia
50|Hemolysis|Red cells break down too early.|hemolytic anemia,haemolytic anaemia,haemolysis,autoimmune hemolytic anemia
50|Aplastic anemia|The marrow stops making all blood cells.|aplastic anaemia,bone marrow failure
50|Chemotherapy|Slows the marrow.|chemo,radiation
50|Alcohol|Harms the marrow and folate intake.|alcoholism,alcohol use
50|Crohn’s disease|Bleeding, inflammation and poor absorption at once.|crohns,ulcerative colitis,ibd,inflammatory bowel disease
100|G6PD deficiency|Red cells burst after certain drugs, infections or fava beans.|g6pd
100|Malaria|The parasite bursts red cells.|
100|Hookworm|Worms feed on blood in the gut. A major cause worldwide.|parasites,worms,hookworms,parasite
100|Hereditary spherocytosis|Round, fragile red cells are trapped in the spleen.|spherocytosis
100|Lead poisoning|Blocks hemoglobin production.|lead
100|Myelodysplastic syndrome|Aging marrow makes faulty cells.|mds,myelodysplasia
100|Multiple myeloma|A plasma cell cancer in the marrow. Look for bone pain.|myeloma
100|Hypothyroidism|A slow thyroid slows red cell production.|underactive thyroid
100|Weight-loss surgery|Less stomach means less iron and B12 absorbed.|bariatric surgery,gastric bypass,gastrectomy
100|Parvovirus B19|Stops red cell production for a week. Dangerous in sickle cell disease.|parvovirus
100|Hemorrhoids|A slow, visible bleed. Rarely the whole story.|haemorrhoids,piles
100|Sideroblastic anemia|Iron gets stuck in a ring inside young red cells.|sideroblastic anaemia
100|Mechanical heart valve|Can shear red cells as they pass.|heart valve,prosthetic valve
100|Copper deficiency|Can mimic B12 deficiency.|copper
# confusion|Diagnosis|Name causes of sudden confusion in an older adult
10|Urinary tract infection|Often blamed. Look for urinary symptoms or fever before settling on it.|uti,urine infection,bladder infection
10|Stroke|Especially if speech or one side is affected.|
10|Dehydration|Older people feel less thirst.|
10|Medication side effects|The first thing to review. Sedatives and anticholinergics are common culprits.|medication,medicine,drugs,polypharmacy,side effects,medications
10|Low blood sugar|Check it at the bedside.|hypoglycemia,hypoglycaemia
10|Infection|Any infection can do it, sometimes without fever.|sepsis,fever
25|Pneumonia|Confusion may be the first sign.|chest infection
25|Head injury|Even a small fall can cause bleeding.|concussion,fall,head trauma,trauma
25|Alcohol|Being drunk or withdrawing.|alcohol withdrawal,delirium tremens,drunk
25|Dementia|Dementia itself is slow. A sudden change on top of it is delirium.|alzheimers,alzheimers disease
25|Surgery|Delirium is common after hip surgery.|anesthesia,postoperative delirium,anaesthesia
25|Low sodium|Water pills are a common reason.|hyponatremia,hyponatraemia
25|Lack of oxygen|From lung or heart trouble.|hypoxia,low oxygen
25|Lack of sleep|Hospital noise and lights make it worse.|sleep deprivation
50|Constipation|A surprisingly common trigger.|
50|Pain|Untreated pain can cause delirium.|
50|Unable to pass urine|Urinary retention. A bladder scan finds it.|urinary retention
50|Subdural hematoma|Can appear weeks after a fall.|subdural
50|Seizure|Some seizures show up only as confusion.|nonconvulsive status epilepticus,epilepsy
50|Heart attack|May come without chest pain in older people.|myocardial infarction,mi
50|High blood sugar|Especially with dehydration.|hyperglycemia,hyperglycaemia,dka,hhs
50|Opioids|Watch for slow breathing and small pupils.|opioid,morphine
50|Kidney failure|Waste and drugs build up.|uremia,renal failure,kidney disease
50|New surroundings|A hospital move can tip someone over. Familiar faces help.|hospitalization,being in hospital,unfamiliar environment,sundowning
100|High calcium|Often from cancer or an overactive parathyroid.|hypercalcemia,hypercalcaemia
100|Liver failure|Hepatic encephalopathy. Hands may flap.|hepatic encephalopathy
100|Low vitamin B1|Wernicke encephalopathy. Treat before it is proven.|wernicke encephalopathy,thiamine deficiency,wernickes,wernicke
100|Thyroid problem|Both too much and too little can do it.|hypothyroidism,hyperthyroidism,thyroid storm,myxedema coma
100|Too much carbon dioxide|In lung disease. The patient gets sleepy.|hypercapnia,co2 retention,copd
100|Encephalitis|Fever with confusion needs fast treatment.|meningitis,brain infection
100|Carbon monoxide|Think of heaters in winter.|carbon monoxide poisoning
100|Benzodiazepines|Sleeping pills linger longer in older bodies.|benzos,sleeping pills,sedatives
100|Antihistamines|Diphenhydramine blocks acetylcholine, which the aging brain needs.|benadryl,diphenhydramine,anticholinergics
100|Vitamin B12 deficiency|Usually slow, but treatable.|b12 deficiency,b12
100|Brain tumor|A swelling mass can change behavior.|tumor,brain tumour
100|Poor sight or hearing|Missing glasses or hearing aids raises the risk.|hearing loss,vision loss
# antibiotics|Treatment|Name antibiotics
10|Penicillin|The first one, found by Fleming in 1928.|penicillin v,penicillin g
10|Amoxicillin|A penicillin taken by mouth. Common for ear infections.|amoxil
25|Azithromycin|A macrolide, the “Z-Pak”. Can affect heart rhythm.|z pak,zpak,zithromax
25|Doxycycline|A tetracycline. Used for Lyme disease and acne. Causes sunburn easily.|
25|Ciprofloxacin|A fluoroquinolone. Can damage tendons.|cipro
25|Vancomycin|Used for MRSA. Taken by mouth only for C. difficile.|
25|Cephalexin|A first-generation cephalosporin for skin infections.|keflex,cefalexin
25|Erythromycin|A macrolide. Also speeds up the stomach.|
25|Tetracycline|Stains growing teeth, so avoided in young children.|tetracyclines
25|Amoxicillin-clavulanate|The clavulanate blocks an enzyme that destroys penicillins.|augmentin,co amoxiclav,amoxiclav,amoxicillin clavulanic acid
50|Clindamycin|Good for anaerobes. Known for causing C. difficile.|
50|Metronidazole|For anaerobes and some parasites. Avoiding alcohol is the usual advice.|flagyl
50|Ceftriaxone|A third-generation cephalosporin. Used for meningitis.|rocephin
50|Gentamicin|An aminoglycoside. Can harm kidneys and hearing.|gentamycin
50|Trimethoprim-sulfamethoxazole|Blocks folate in two steps. For urine infections.|bactrim,septra,co trimoxazole,tmp smx,trimethoprim,sulfamethoxazole
50|Nitrofurantoin|Collects in urine, so only for bladder infections.|macrobid
50|Levofloxacin|A “respiratory” fluoroquinolone.|levaquin
50|Ampicillin|Covers Listeria.|
50|Clarithromycin|Part of some H. pylori treatments.|biaxin
50|Neomycin|In many skin ointments.|neosporin
50|Bacitracin|For the skin only.|
100|Piperacillin-tazobactam|Broad cover for very sick patients.|zosyn,piperacillin,tazocin,pip tazo
100|Meropenem|A carbapenem, kept for resistant bugs.|merrem
100|Linezolid|For MRSA and VRE. Can cause serotonin syndrome.|zyvox
100|Rifampin|For tuberculosis. Turns urine and tears orange.|rifampicin
100|Isoniazid|For tuberculosis. Given with vitamin B6.|inh
100|Daptomycin|For MRSA in blood, not in lungs, where surfactant inactivates it.|cubicin
100|Cefazolin|Given just before surgery to prevent infection.|ancef
100|Cefepime|A fourth-generation cephalosporin that covers Pseudomonas.|
100|Tobramycin|Can be inhaled in cystic fibrosis.|
100|Imipenem|Given with cilastatin so the kidney does not break it down.|
100|Ertapenem|A once-daily carbapenem that misses Pseudomonas.|
100|Aztreonam|Often safe in penicillin allergy.|
100|Colistin|An old, toxic last resort.|polymyxin,polymyxin b,polymyxin e
100|Minocycline|A tetracycline that can turn skin blue-gray.|
100|Moxifloxacin|A fluoroquinolone that does not reach the urine well.|
100|Nafcillin|For staph that is not MRSA.|oxacillin,dicloxacillin,flucloxacillin,methicillin
100|Fidaxomicin|For C. difficile, with fewer relapses.|
100|Fosfomycin|One dose for a bladder infection.|
100|Streptomycin|The first drug to treat tuberculosis.|
100|Chloramphenicol|Rarely used, because it can shut down the marrow.|
100|Cefuroxime|A second-generation cephalosporin.|ceftin
100|Ethambutol|For tuberculosis. Can affect color vision.|
100|Tigecycline|A broad last-line drug.|
`;
