// All editable content lives here. Facts come from interactup.in; anything marked "placeholder" or "proposed" needs confirmation.
export const LINKS = {
  site: 'https://interactup.in/',
  community: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsapp: '918383848516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  booth: 'https://interactup.in/booth',
  immersion: 'https://interactup.in/immersion.html',
  pitch: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  nutrients: 'https://forms.gle/HPDf9FKAobU9k91t7',
  logo: 'https://interactup.in/assets/images/logo.png',
};

const U = id => `https://images.unsplash.com/photo-${id}`;
export const PHOTOS = {
  talk: [U('1515169067868-5387ec356754'), 'Five people in conversation at an event'],
  friends: [U('1543269865-cbf427effbad'), 'Friends talking around a coffee table'],
  office: [U('1758691737543-09a1b2b715fa'), 'Colleagues in a meeting in a modern office'],
  huddle: [U('1758873268933-e0765262e58d'), 'A team celebrating in a huddle'],
  collab: [U('1758873269811-4e62e346b4b7'), 'A team working on a project together'],
  hall: [U('1758270705087-76e81a5117bd'), 'A lecturer and students in a lecture hall'],
  board: [U('1580894732444-8ecded7900cd'), 'A woman presenting at a whiteboard'],
  present: [U('1758691736548-073bc97cdff4'), 'A man presenting to colleagues'],
  mingle: [U('1775163560631-6ff15eb2fa1f'), 'People mingling at a warmly lit indoor event'],
  table: [U('1573164574572-cb89e39749b4'), 'People with laptops around a wooden table'],
};

export const STATS = [
  [6000, '+', 'Community members'],
  [45, '+', 'Campuses and campus chapters'],
  [13, '', 'Initiatives'],
  [400, '+', 'Business case outlines solved'],
];

export const PATHWAYS = [
  ['Students and young professionals', 'Practise speaking, find peers and build a record of real work.', '/initiatives', 'Explore initiatives', 'friends'],
  ['Colleges and institutions', 'Launch a campus chapter with competitions, live projects and immersion.', '/colleges', 'Partner your campus', 'hall'],
  ['Companies and partners', 'Reach young talent through research, audits, activation and competitions.', '/partners', 'Start a brief', 'office'],
  ['Communities and entrepreneurs', 'Test ideas, pitch them and meet people who build.', '/opportunities', 'See startup routes', 'collab'],
];

export const DOES = [
  ['Leadership development', 'InspireTalk sessions with industry leaders, VPs and founders.'],
  ['Public speaking', 'Impromptu debates, extempore, JAM and stage practice.'],
  ['Professional networking', 'Peer circles and conversations across campuses and careers.'],
  ['Real-world projects', 'Audits, research and campus activation in the field.'],
  ['Entrepreneurship', 'Business model design, prototyping and pitch arenas.'],
  ['Career development', 'Mock interviews, CV reviews and LinkedIn profile work.'],
  ['International exposure', 'Monthly international youth conferences.'],
  ['Community development', 'Welfare drives in schools and local communities.'],
];

export const PROJECTS = [
  ['Mystery audits', 'Visit as a customer and report the experience honestly and in detail.', 'Observation, reporting', 'mingle'],
  ['Fixed asset audits', 'Check that recorded assets exist, where they are and in what condition.', 'Accuracy, documentation', 'table'],
  ['Stock audits', 'Count inventory on site and reconcile it with records.', 'Numeracy, diligence', 'collab'],
  ['Market research', 'Pan-India market and youth research with primary conversations.', 'Interviewing, synthesis', 'board'],
  ['Campus activation', 'Plan and run on-campus engagement for a brief.', 'Planning, persuasion', 'huddle'],
  ['Corporate collaborations', 'Work alongside organisations on defined deliverables.', 'Communication, ownership', 'office'],
];

// [name, category, description, audience, benefits, activities, applyUrl?]
export const INITIATIVES = [
  ['Core Student Community', 'Communication', 'The home base for students, built around practice and competition.', 'Students', 'Interview readiness, stage time', 'Mock interviews, national speaking competitions'],
  ['InteractUp Professionals', 'Career', 'The community track for working professionals. Programme details are a placeholder until confirmed.', 'Working professionals', 'Peer network beyond college', 'Contact the team for current activities'],
  ['Fluency and Weekend Sessions', 'Communication', 'Weekly certified fluency batches, capped at four people.', 'Students and professionals', 'Small-group speaking time, certificates', 'Impromptu debates, interpersonal skill circles'],
  ['Mind Nutrients', 'Leadership', 'Invite-only peer sessions on valuation, AI and strategy.', 'Invited applicants', 'Learn by teaching', 'Groups of six or seven; each teaches a topic in ten minutes', LINKS.nutrients],
  ['Live Projects', 'Career', 'Field and research work on real briefs.', 'Students', 'Practical work experience', 'Mystery, asset and stock audits, research, campus activation'],
  ['InspireTalk', 'Leadership', 'Sessions with industry leaders, VPs and founders.', 'All members', 'Perspective and mentorship exposure', 'Talks and discussions'],
  ['Theatre Group', 'Creative', 'Performance as a route to presence and confidence.', 'All members', 'Voice, body language, storytelling', 'Stage acting, storytelling, scriptwriting'],
  ['LinkedIn Personal Branding', 'Career', 'Present your work clearly to recruiters and peers.', 'Students and professionals', 'A stronger profile and CV', 'Profile optimisation, CV reviews'],
  ['Blueprint Syndicate', 'Entrepreneurship', 'Turn a rough idea into a business model and prototype.', 'Aspiring founders', 'Structured thinking', 'Business model design, idea prototyping'],
  ['Start-Up Group', 'Entrepreneurship', 'A launch space for early ventures.', 'Founders', 'Feedback and pitch practice', 'Funding expos, pitch arenas, MVP testing', LINKS.pitch],
  ['Connect Circle', 'Community', 'Peer support circles for stress and loneliness. Peer support, not therapy.', 'All members', 'A space to be heard', 'Guided peer conversations'],
  ['InteractUp Social', 'Community', 'Grassroots welfare drives.', 'Volunteers', 'Service and teamwork', 'Drives in schools and communities'],
  ['InteractUp International', 'Global', 'Monthly international youth conferences.', 'All members', 'Cross-border exposure', 'Conferences and delegations'],
];

// [title, category, description, eligibility, status, detailsPath, applyUrl]
export const OPPORTUNITIES = [
  ['NEXUS National Hackathon', 'Hackathons', 'InteractUp’s national hackathon. Dates, rules and registration are placeholders pending an official listing.', 'To be confirmed', 'Details to be announced', '/contact'],
  ['National speaking competitions', 'Competitions', 'Competitions run through the Core Student Community.', 'Community members', 'Ask for next round', '/initiatives', LINKS.community],
  ['Debate, JAM and extempore arenas', 'Debates', 'Head-to-head formats including turncoat and public speaking.', 'To be confirmed', 'On official site', '/booth', LINKS.site + '#streak'],
  ['Weekend fluency batches', 'Workshops', 'Certified sessions with at most four participants.', 'Open to enquiry', 'Runs weekly', '/initiatives', LINKS.community],
  ['University Immersion, New Delhi', 'National events', 'Two to seven day institutional programme with workshops and market challenges. From ₹3,000 per student per day.', 'College cohorts', 'Proposals open', '/colleges', LINKS.immersion],
  ['Field and research projects', 'Live projects', 'Audits, youth research and campus activation.', 'To be confirmed', 'Enquire', '/partners', LINKS.community],
  ['Campus chapter internship pathways', 'Internships', 'Offered to partner colleges through the chapter programme.', 'Partner college students', 'Via college partnership', '/colleges'],
  ['InspireTalk and peer circles', 'Networking', 'Meet leaders, founders and members.', 'Members', 'Ask for schedule', '/community', LINKS.community],
  ['Startup pitch deck submission', 'Startup programs', 'Send your deck to the Start-Up Group.', 'Founders', 'Form available', '/initiatives', LINKS.pitch],
  ['International youth conferences', 'National events', 'Monthly conferences under InteractUp International.', 'To be confirmed', 'Runs monthly', '/initiatives', LINKS.community],
];

export const TOPICS = [
  'A small habit that changed how you work', 'Should attendance be compulsory in college?', 'The best advice you ignored',
  'Technology makes us better listeners: agree or disagree', 'Teach us something in thirty seconds', 'A failure you would repeat',
  'What leadership looks like without a title', 'Your city, pitched to a visitor', 'Is confidence learned or inherited?', 'One rule you would rewrite',
];
