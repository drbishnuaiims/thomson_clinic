(() => {
  const profiles = [
    { name: 'Dr. Amit Chanduka', specialty: 'Senior Consultant · Neurosurgery & Spine Surgery', practice: "Dr. Amit Chanduka's Brain & Spine Clinic", locations: ['Bhubaneswar', 'Nayapalli', 'Bidyut Marg', 'Shastri Nagar', 'Odisha'], keywords: ['neurosurgeon', 'neurosurgery', 'spine surgeon', 'brain surgery', 'spine surgery', 'minimally invasive spine', 'endoscopic discectomy', 'TLIF', 'MIS TLIF', 'Endo TLIF', 'ACDF', 'lateral mass fixation', 'brain tumor', 'brain tumour', 'endovascular neurointervention', 'stereotactic neurosurgery', 'functional neurosurgery', 'Sir GangaRam Hospital', 'SMS Hospital Jaipur', 'Seoul'], slug: 'dr-amit-chanduka-senior-consultant-neurosurgeon-spine-surgeon-bhubaneswar', image: 'dr-amit-chanduka.png' },
    { name: 'Dr. Antaryami Sahoo', specialty: 'Senior Consultant · Radiation Oncology', practice: 'PGIMER & Capital Hospital', locations: ['Bhubaneswar', 'Ganga Nagar', 'Puri', 'Chandanpur'], keywords: ['radiation oncology', 'cancer', 'breast cancer', 'GI malignancy', 'brain tumour', 'IGRT', 'image guided radiation therapy', 'IMRT', 'intensity modulated radiation therapy', 'SBRT', 'SRS', 'stereotactic radiosurgery', 'brachytherapy', 'AIIMS Bhubaneswar', 'AHRCC Cuttack'], slug: 'dr-antaryami-sahoo-senior-consultant–radiation-oncology-capital-hospital-bhubaneswar', image: 'card.jpg' },
    { name: 'Dr. Anushree Mishra', specialty: 'Consultant Psychologist & Therapist', practice: 'AIIMS Bhubaneswar · Gurudra Mental Health Center', locations: ['Bhubaneswar', 'Ganga Nagar', 'online'], keywords: ['psychology', 'clinical psychology', 'psychologist', 'therapy', 'psychotherapy', 'counselling', 'counseling', 'CBT', 'cognitive behavioural therapy', 'anxiety', 'stress', 'emotional wellbeing', 'emotional intelligence', 'mindfulness', 'resilience', 'mental wellness'], slug: 'dr-anushree-mishra-clinical-psychologist-aiims-bhubaneswar', image: 'card.jpg' },
    { name: 'Dr. Ananta Kumar Agasti', specialty: 'Senior Consultant · Gastroenterology & Hepatology', practice: 'Utkal Hospital', locations: ['Bhubaneswar', 'Chandrasekharpur', 'Niladri Vihar'], keywords: ['Anat Agasti', 'Ananta Agasti', 'medical gastroenterology', 'hepatology', 'liver', 'fatty liver', 'hepatitis', 'cirrhosis', 'acid reflux', 'GERD', 'gastritis', 'peptic ulcer', 'IBS', 'IBD', 'Crohn disease', 'ulcerative colitis', 'pancreatitis', 'gallstones', 'endoscopy', 'colonoscopy', 'VSS Medical College', 'VIMSAR', 'LTMMC', 'Sion', 'Odia', 'Hindi', 'English'], slug: 'dr-ananta-kumar-agasti-senior-consultant-gastroenterologist-utkal-hospital-bhubaneswar', image: 'dr-anant-kumar-agasti-gastroenterologist.png' },
    { name: 'Dr. Asit Kumar Mohanty', specialty: 'Senior Consultant & HOD · Radiation Oncology', practice: 'KIMS Cancer Center', locations: ['Bhubaneswar', 'KIMS', 'KIMS Cancer Center', 'Cuttack', 'Balasore', 'Sambalpur', 'Bolangir'], keywords: ['radiation oncology', 'cancer', 'breast tumour', 'GI malignancy', 'brain tumour', 'IGRT', 'image guided radiation therapy', 'IMRT', 'intensity modulated radiation therapy', 'SBRT', 'SRS', 'stereotactic radiosurgery', 'brachytherapy', 'Tata Memorial Hospital', 'Kuwait Cancer Control Centre'], slug: 'dr-asit-kumar-mohanty-senior-consultant-hod-radiation-oncology-kims-bhubaneswar', image: 'card.jpg' },
    { name: 'Dr. Aswini Kumar Panigrahi', specialty: 'Senior Nephrologist · Adult Nephrology', practice: 'Apollo Hospitals Jubilee Hills', locations: ['Hyderabad', 'Jubilee Hills', 'Telangana'], keywords: ['nephrology', 'kidney', 'renal', 'chronic kidney disease', 'CKD', 'acute kidney injury', 'acute renal failure', 'nephrotic syndrome', 'polycystic kidney disease', 'Alport syndrome', 'kidney stones', 'electrolyte disorders', 'resistant hypertension', 'renal transplantation', 'ABO-incompatible transplant', 'complex renal disease'], slug: 'dr-aswini-kumar-panigrahi-senior-consultant-nephrologist-apollo-hospital-hyderabad', image: 'card.jpg' },
    { name: 'Dr. Bishnu Prasad Sahoo', specialty: 'Consultant Neuropsychiatrist', practice: 'Thomson Clinic', locations: ['Bhubaneswar', 'Saheed Nagar', 'Sahid Nagar', 'Ganga Nagar', 'Puri', 'Odisha'], keywords: ['psychiatry', 'neuropsychiatry', 'mental health', 'depression', 'anxiety', 'panic disorder', 'OCD', 'obsessive compulsive disorder', 'sleep disorder', 'addiction', 'bipolar disorder', 'psychosis', 'psychotic disorders', 'stress', 'SCB Medical College', 'AIIMS Bhubaneswar', 'in person', 'online'], slug: 'dr-bishnu-prasad-sahoo-neuropsychiatrist-aiims-bhubaneswar', image: 'card.jpg' },
    { name: 'Dr. Priyabrata Das', specialty: 'Senior Consultant · Urology & Renal Transplant Surgery', practice: 'SUM Ultimate Medicare', locations: ['Bhubaneswar', 'Ghatikia'], keywords: ['urologist', 'renal transplant', 'kidney', 'kidney stone', 'RIRS', 'PCNL', 'laser stone removal', 'andrology', 'robotic urology', 'laparoscopic urology', 'prostate enlargement', 'BPH', 'TURP', 'urethral stricture', 'DVIU', 'testicular surgery', 'MKCG Medical College', 'SCB Medical College', 'Government Medical College Trivandrum', 'KIMS'], slug: 'dr-priyabrata-das-urologist-renal-transplant-surgeon-kims-bhubaneswar', image: 'dr-priyabrata-das-urologist.png' },
    { name: 'Dr. Anil Kumar Bhoi', specialty: 'Consultant Dermatologist', practice: 'Thomson Clinic', locations: ['Lucknow'], keywords: ['dermatology', 'skin', 'hair', 'nail', 'skin infections', 'bacterial skin infections', 'viral skin infections', 'fungal skin infections', 'urticaria', 'allergy', 'vitiligo', 'psoriasis', 'acne', 'male pattern hair loss', 'female pattern hair loss', 'patchy hair loss', 'pigmentation', 'medical anti-ageing', 'nail disease', 'sexually transmitted diseases', 'syphilis', 'urethral discharge', 'MD Dermatology Venereology and Leprosy', 'UCMS', 'GTB Hospital Delhi', 'AIIMS Delhi', 'Senior Residency', 'Nail Society of India', 'NSI', 'Onychocon', 'IJDVL'], slug: 'dr-anil-kumar-bhoi-consultant-dermatology-ucsm-aiims-delhi-lucknow', image: 'dr-anil-kumar-bhoi.png' },
    { name: 'Dr. Jyoti R. Senapati', specialty: 'Consultant Orthopaedic Surgeon · Arthroscopy & Sports Medicine', practice: 'Old Town, Bhubaneswar · Chennai · Kodaikanal', locations: ['Old Town', 'Bhubaneswar', 'Odisha', 'Chennai', 'Kodaikanal', 'Tamil Nadu'], keywords: ['orthopaedics', 'orthopedic', 'orthopaedic surgeon', 'arthroscopy', 'sports medicine', 'knee', 'shoulder', 'joint preservation', 'ligament', 'sports injury', 'MBBS', 'MS Orthopaedics', 'FASM', 'Coimbatore Medical College', 'SCB Medical College', 'in person'], slug: 'dr-jyoti-senapati-consultant-orthopedic-surgeon-sports-medicine-arthroscopy-bhubaneswar-chennai', image: 'dr-jyoti-senapati-orthopedician-arthroscopy-sports-medicine-chennai-bhubaneswar.jpeg' },
    { name: 'Dr. Purbasha Mitra', specialty: 'Consultant Neuropsychiatrist', practice: 'Berhampore, West Bengal', locations: ['Berhampore', 'Murshidabad', 'West Bengal', 'AIIMS Bhubaneswar', 'NIMHANS', 'online'], keywords: ['psychiatry', 'neuropsychiatry', 'mental health', 'mental health conditions', 'psychiatrist', 'AIIMS Bhubaneswar', 'NIMHANS', 'in person', 'online'], slug: 'dr-purbasha-mitra-consultant-neuropsychiatrist-aiims-bhubaneswar-nimhans-berhampore-west-bengal', image: 'dr-purbasha-mitra.jpeg' },
    { name: 'Dr. Byomakesh Dikshit', specialty: 'Consultant Cardiologist', practice: 'Apollo Hospitals, Gajapati Nagar', locations: ['Bhubaneswar', 'Gajapati Nagar', 'Odisha'], keywords: ['cardiology', 'cardiologist', 'heart', 'cardiac', 'heart disease', 'echocardiography', 'trans-esophageal echo', 'TEE', 'BP monitoring', 'blood pressure', 'colour doppler', 'ambulatory blood pressure', 'holter monitoring', 'temporary pacemaker', 'PAMI', 'catheter ablation', 'VSS Medical College', 'SCB Medical College'], slug: 'dr-byomakesh-dikshit-senior-consultant-cardiologist-bhubaneswar', image: 'card.jpg' },
    { name: 'Dr. Debasish Prusty', specialty: 'Consultant Pediatrician', practice: 'Pediatric clinics · Patia, Bhubaneswar', locations: ['Patia', 'Barang', 'Bhubaneswar', 'Cuttack', 'CDA Sector 13', 'Nayapalli', 'Raghunathpur', 'Jajpur Road', 'online'], keywords: ['pediatrics', 'pediatrician', 'paediatrician', 'child', 'children', 'newborn', 'newborn care', 'infant', 'adolescent', 'neonatal', 'asthma', 'respiratory infection', 'fever', 'infection', 'nutrition', 'growth', 'development', 'developmental delay', 'ADHD', 'autism', 'seizure', 'immunization', 'vaccination', 'MKCG Medical College', 'Nazareth Hospital'], slug: 'dr-debasish-prusty-consultant-pediatrician-bhubaneswar', image: 'card.jpg' },
    { name: 'Dr. Deepak Kumar Panigrahi', specialty: 'General Medicine', practice: 'Sambalpur, Odisha', locations: ['Sambalpur', 'Odisha', 'Burla', 'VIMSAR'], keywords: ['general medicine', 'internal medicine', 'MD General Medicine', 'medical oncology', 'senior resident', 'assistant professor', 'VIMSAR', 'Burla'], slug: 'dr-deepak-kumar-panigrahi-senior-consultant-general-medicine-burla', image: 'dr-deepak-kumar-panigrahi.png' },
    { name: 'Dr. Sunil Jaiswal', specialty: 'Senior Consultant Surgical Oncologist & HOD', practice: 'KIMS Cancer Centre, Bhubaneswar', locations: ['Bhubaneswar', 'KIMS Cancer Centre', 'KIMS Cancer Hospital', 'Odisha'], keywords: ['surgical oncology', 'cancer surgery', 'oncological surgery', 'head and neck cancer', 'breast cancer', 'gastrointestinal cancer', 'gynaecological cancer', 'bone and soft tissue tumours', 'thoracic tumours', 'genitourinary tumours', 'oncoplastic reconstruction', 'MBBS', 'MS General Surgery', 'DNB Surgical Oncology', 'VSS Medical College', 'SCB Medical College', 'Prince Aly Khan Hospital', 'IGMC Nagpur', 'DMIMS Wardha', 'AMRI', 'Apollo Hospitals'], slug: 'dr-sunil-jaiswal-senior-consultant-oncosurgery-kims-cancer-hospital-bhubaneswar', image: 'dr-sunil-jaiswal.png' },
    { name: 'Dr. Sushant Mishra', specialty: 'Senior Consultant · Cosmetic & Plastic Surgery', practice: 'Bhubaneswar', locations: ['Bhubaneswar', 'Odisha'], keywords: ['cosmetic surgeon', 'plastic surgery', 'plastic surgeon', 'reconstructive surgery', 'liposuction', 'rhinoplasty', 'breast implant', 'breast lift', 'trauma care', 'faciomaxillary injuries', 'hair transplant', 'MBBS', 'MS', 'MCh', 'Utkal University', 'Manipal Hospital', 'AMRI', 'Sunshine Hospitals'], slug: 'dr-sushant-mishra-senior-consultant-cosmetic-surgeon-bhubaneswar', image: 'Dr-Sushant-Mishra.png' },
    { name: 'Dr. Thitta Mohanty', specialty: 'Professor & Head · Respiratory Medicine', practice: 'PGIMER & Capital Hospital', locations: ['Bhubaneswar', 'Capital Hospital', 'PGIMER', 'Odisha'], keywords: ['respiratory medicine', 'pulmonology', 'pulmonary', 'lung', 'chest', 'breathing', 'tuberculosis', 'TB', 'MDR-TB', 'drug resistant tuberculosis', 'chest disease', 'respiratory procedures', 'PGIMER', 'Capital Hospital', 'SCB Medical College'], slug: 'dr-thitta-mohanty-professor-respiratory-medicine-pgimer-capital-hospital-bhubaneswar', image: 'card.jpg' }
  ].map(profile => ({ ...profile, href: `/doctors/${profile.slug}/`, image: `/doctors/${profile.slug}/${profile.image}` }));
  profiles.push({
    name: 'Phulbani Neuropsychiatry e-Clinic',
    specialty: 'Community Neuropsychiatry e-Clinic',
    practice: 'Thomson Clinic · Phulbani and Kandhamal',
    locations: ['Phulbani', 'Kandhamal', 'Odisha'],
    keywords: ['community clinic', 'neuropsychiatry', 'psychiatry', 'neurology', 'mental health', 'brain', 'mind', 'outreach', 'e-clinic'],
    href: '/community-clinics/phulbani/psychiatry.html',
    image: '/assets/thomson-clinic-logo-header.png'
  });
  profiles.push({
    name: 'Phulbani Cancer Care e-Clinic',
    specialty: 'Community Oncology e-Clinic',
    practice: 'Thomson Clinic · Phulbani and Kandhamal',
    locations: ['Phulbani', 'Kandhamal', 'Odisha'],
    keywords: ['community clinic', 'cancer care', 'oncology', 'radiation oncology', 'surgical oncology', 'cancer', 'Phulbani', 'Kandhamal', 'outreach', 'e-clinic'],
    href: '/community-clinics/phulbani/oncology.html',
    image: '/assets/thomson-clinic-logo-header.png'
  });
  profiles.push({
    name: 'Puri Neuropsychiatry e-Clinic',
    specialty: 'Community Neuropsychiatry e-Clinic',
    practice: 'Thomson Clinic · Puri and nearby communities',
    locations: ['Puri', 'Puri District', 'Odisha'],
    keywords: ['community clinic', 'neuropsychiatry', 'psychiatry', 'neurology', 'mental health', 'brain', 'mind', 'Puri', 'Puri District', 'outreach', 'e-clinic'],
    href: '/community-clinics/puri/psychiatry.html',
    image: '/assets/thomson-clinic-logo-header.png'
  });
  profiles.push({
    name: 'Puri Cancer Care e-Clinic',
    specialty: 'Community Oncology e-Clinic',
    practice: 'Thomson Clinic · Puri and nearby communities',
    locations: ['Puri', 'Puri District', 'Odisha'],
    keywords: ['community clinic', 'cancer care', 'oncology', 'radiation oncology', 'surgical oncology', 'cancer', 'Puri', 'Puri District', 'outreach', 'e-clinic'],
    href: '/community-clinics/puri/oncology.html',
    image: '/assets/thomson-clinic-logo-header.png'
  });
  profiles.push({
    name: 'Puri Dermatology e-Clinic',
    specialty: 'Community Dermatology e-Clinic',
    practice: 'Thomson Clinic · Puri and nearby communities',
    locations: ['Puri', 'Puri District', 'Odisha'],
    keywords: ['community clinic', 'dermatology', 'dermatologist', 'skin', 'hair', 'nail', 'acne', 'rashes', 'skin conditions', 'Puri', 'Puri District', 'outreach', 'e-clinic'],
    href: '/community-clinics/puri/dermatology.html',
    image: '/assets/thomson-clinic-logo-header.png'
  });
  profiles.push({
    name: 'Puri Endocrinology e-Clinic',
    specialty: 'Community Endocrinology e-Clinic',
    practice: 'Thomson Clinic · Puri and nearby communities',
    locations: ['Puri', 'Puri District', 'Odisha'],
    keywords: ['community clinic', 'endocrinology', 'endocrinologist', 'diabetes', 'blood sugar', 'thyroid', 'hormone', 'metabolic', 'Puri', 'Puri District', 'outreach', 'e-clinic'],
    href: '/community-clinics/puri/endocrinology.html',
    image: '/assets/thomson-clinic-logo-header.png'
  });
  profiles.push({
    name: 'Phulbani Dermatology e-Clinic',
    specialty: 'Community Dermatology e-Clinic',
    practice: 'Thomson Clinic · Phulbani and Kandhamal',
    locations: ['Phulbani', 'Kandhamal', 'Odisha'],
    keywords: ['community clinic', 'dermatology', 'dermatologist', 'skin', 'hair', 'nail', 'acne', 'rashes', 'skin conditions', 'Phulbani', 'Kandhamal', 'outreach', 'e-clinic'],
    href: '/community-clinics/phulbani/dermatology.html',
    image: '/assets/thomson-clinic-logo-header.png'
  });
  profiles.push({
    name: 'Phulbani Endocrinology e-Clinic',
    specialty: 'Community Endocrinology e-Clinic',
    practice: 'Thomson Clinic · Phulbani and Kandhamal',
    locations: ['Phulbani', 'Kandhamal', 'Odisha'],
    keywords: ['community clinic', 'endocrinology', 'endocrinologist', 'diabetes', 'blood sugar', 'thyroid', 'hormone', 'metabolic', 'Phulbani', 'Kandhamal', 'outreach', 'e-clinic'],
    href: '/community-clinics/phulbani/endocrinology.html',
    image: '/assets/thomson-clinic-logo-header.png'
  });

  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const style = document.createElement('style');
  style.textContent = '.doctor-search-result{display:grid;grid-template-columns:48px minmax(0,1fr);gap:11px;align-items:center;padding:9px;border-radius:11px;color:var(--text);text-decoration:none;transition:background .15s ease}.doctor-search-result.is-active{outline:none;background:#f0f6fd}.doctor-search-result img{width:48px;height:52px;border-radius:9px;object-fit:cover;background:#e9edf3}.doctor-search-result-copy{min-width:0}.doctor-search-caption{padding:7px 9px 8px;color:#858990;font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase}.doctor-search-result-meta{display:flex;flex-wrap:wrap;gap:4px 9px;margin-top:4px;color:#737b84;font-size:9.5px;line-height:1.35}.doctor-search-result-meta span{overflow:hidden;max-width:100%;text-overflow:ellipsis;white-space:nowrap}';
  document.head.append(style);

  const search = document.getElementById('doctorSearchInput');
  const results = document.getElementById('doctorSearchResults');
  const clear = document.getElementById('doctorSearchClear');
  const box = document.getElementById('doctorSearch');
  if (!search || !results || !clear || !box) return;

  let active = -1;
  const close = () => { results.hidden = true; search.setAttribute('aria-expanded', 'false'); search.removeAttribute('aria-activedescendant'); active = -1; };
  const render = () => {
    const query = normalize(search.value);
    box.classList.toggle('has-query', Boolean(query));
    results.replaceChildren(); active = -1; search.removeAttribute('aria-activedescendant');
    if (!query) {
      results.innerHTML = '<div class="doctor-search-empty">Search by doctor, clinic, specialty, condition, hospital or location.</div>';
      results.hidden = false; search.setAttribute('aria-expanded', 'true'); return;
    }
    const ignored = new Set(['a', 'an', 'and', 'at', 'by', 'dr', 'doctor', 'doctors', 'for', 'in', 'of', 'the', 'to']);
    const tokens = query.split(/\s+/).filter(token => token.length > 1 && !ignored.has(token));
    const visible = profiles.map(doctor => {
      const fields = [{ label: 'Name', values: [doctor.name], weight: 12 }, { label: 'Specialty', values: [doctor.specialty], weight: 9 }, { label: 'Practice', values: [doctor.practice], weight: 7 }, { label: 'Location', values: doctor.locations, weight: 6 }, { label: 'Relevant care', values: doctor.keywords, weight: 4 }];
      let score = 0, matchedTokens = 0; const matchedDetails = [];
      tokens.forEach(token => { let matched = false; fields.forEach(field => { const value = field.values.find(item => normalize(item).includes(token)); if (value) { score += field.weight; matched = true; if (field.label !== 'Name' && !matchedDetails.some(detail => detail.value === value)) matchedDetails.push({ label: field.label, value }); } }); if (matched) matchedTokens++; });
      if (normalize(doctor.name).includes(query)) score += 20;
      if (normalize(doctor.specialty).includes(query)) score += 12;
      if (normalize(doctor.practice).includes(query)) score += 8;
      return { doctor, score, matchedTokens, matchedDetails };
    }).filter(item => item.matchedTokens === tokens.length || (!tokens.length && item.score > 0)).filter(item => item.score > 0).sort((a, b) => b.score - a.score || a.doctor.name.localeCompare(b.doctor.name)).slice(0, 6);
    if (!visible.length) { const empty = document.createElement('div'); empty.className = 'doctor-search-empty'; empty.textContent = 'No matching doctors or clinics found. Try another name, specialty, condition or location.'; results.append(empty); }
    else { const caption = document.createElement('div'); caption.className = 'doctor-search-caption'; caption.textContent = `${visible.length} matching ${visible.length === 1 ? 'profile' : 'profiles'}`; results.append(caption); visible.forEach(({ doctor, matchedDetails }, index) => { const link = document.createElement('a'); link.className = 'doctor-search-result'; link.id = `doctorSearchResult${index}`; link.href = doctor.href; link.setAttribute('role', 'option'); link.setAttribute('aria-selected', 'false'); const photo = document.createElement('img'); photo.src = doctor.image; photo.alt = doctor.name; photo.loading = 'lazy'; photo.decoding = 'async'; const copy = document.createElement('span'); copy.className = 'doctor-search-result-copy'; const name = document.createElement('span'); name.className = 'doctor-search-result-name'; name.textContent = doctor.name; const specialty = document.createElement('span'); specialty.className = 'doctor-search-result-specialty'; specialty.textContent = doctor.specialty; const meta = document.createElement('span'); meta.className = 'doctor-search-result-meta'; const practice = document.createElement('span'); practice.textContent = doctor.practice; meta.append(practice); matchedDetails.slice(0, 2).forEach(detail => { const match = document.createElement('span'); match.textContent = detail.value; meta.append(match); }); copy.append(name, specialty, meta); link.append(photo, copy); results.append(link); }); }
    results.hidden = false; search.setAttribute('aria-expanded', 'true');
  };
  const setActive = next => { const items = Array.from(results.querySelectorAll('.doctor-search-result')); if (!items.length) return; active = (next + items.length) % items.length; items.forEach((item, index) => { const selected = index === active; item.classList.toggle('is-active', selected); item.setAttribute('aria-selected', String(selected)); }); search.setAttribute('aria-activedescendant', items[active].id); items[active].scrollIntoView({ block: 'nearest' }); };
  search.addEventListener('input', render);
  search.addEventListener('focus', () => { if (results.hidden) render(); });
  search.addEventListener('keydown', event => { if (event.key === 'ArrowDown') { event.preventDefault(); if (results.hidden) render(); setActive(active + 1); } else if (event.key === 'ArrowUp') { event.preventDefault(); setActive(active < 0 ? 0 : active - 1); } else if (event.key === 'Enter' && active >= 0) { const item = results.querySelector('.doctor-search-result.is-active'); if (item) { event.preventDefault(); window.location.href = item.href; } } else if (event.key === 'Escape') { close(); search.blur(); } });
  clear.addEventListener('click', () => { search.value = ''; render(); search.focus(); });
  document.addEventListener('pointerdown', event => { if (!box.contains(event.target)) close(); });
})();
