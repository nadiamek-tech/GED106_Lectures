/* GED 106 course system data (same shape as GED 102). Edit the SETTINGS block when details change: every page updates.
   Leave a value as '' until you have it: buttons then show "coming soon" instead of a broken link.
   Weekly topics, CLOs, lab plan and books follow the official syllabus (CST-V1). */
window.G106PLAN = {
  /* ---------- SETTINGS (fill these in each semester) ---------- */
  code: 'GED 106', title: 'Smart Decisions: Data Literacy & Visualization', term: 'Academic year 2026–27',
  instructor: 'Nadia',
  email: (window.PROF||{}).email||'',
  office: (window.PROF||{}).office||'',
  hours: (window.PROF||{}).officeHours||'',
  booking: '',
  helpForm: ((window.PROF||{}).links||{}).form||'',
  portal: ((window.PROF||{}).links||{}).portal||'',
  moodle: '',
  start: '',          // Monday of Week 1 as YYYY-MM-DD; week dates are then calculated automatically
  classTime: '',      // e.g. 'Wednesday 5–7 PM'
  ask: ()=>window.CourseAssistant&&CourseAssistant.open(),

  /* ---------- course portal compatibility (assets/portal.js) ---------- */
  short: 'Data Literacy & Visualization',
  eyebrow: 'GED 106 · 3 credit hours · on campus',
  pages: {lectures:'lectures.html', labs:'labs.html', exams:'exams.html'},
  blurbs: {lectures:'Weekly lectures: topics, class activities, practise.', labs:'Microsoft Forms, Excel and Power BI, step by step.', exams:'Quizzes, midterm and project: what each includes.'},
  navExtra: [['credentials.html','My Credentials','credentials']],
  links: {booking:'', moodle:''},
  search: q=>{ if(!window.CourseAssistant) return []; const r=CourseAssistant.search(q);
    return r.kb.slice(0,3).filter(x=>x.s>=1).map(x=>({t:x.e.q,s:x.e.a,l:x.e.l}))
      .concat(r.idx.slice(0,5).map(x=>({t:x.e.pt+' · '+x.e.n,s:x.e.t.slice(0,140),l:x.e.l}))); },
  openSearch: q=>window.CourseAssistant&&CourseAssistant.open(q),

  /* ---------- course learning outcomes (syllabus, verbatim) ---------- */
  clos: [
    'Explain the core principles of data literacy, including ethical use, governance, and regulatory impact in various sectors.',
    'Interpret basic data and visualizations using appropriate terms and everyday examples.',
    'Apply descriptive and diagnostic analytics to solve interdisciplinary problems.',
    'Use data tools (e.g., Microsoft Excel, Forms) to clean, organize, and present simple datasets.',
    'Design an interactive data visualization dashboard.'
  ],

  /* ---------- weekly plan: [week, topic (syllabus), CLO, reading, lecture page] ---------- */
  weeks: [
    [1,'The World of Data','1','Morrow Ch 1 · Klidas & Hanegan Ch 1 · Herzog Ch 1','week-01.html'],
    [2,'The Four Pillars of Data Literacy','1','Morrow Ch 3 · Klidas & Hanegan Ch 3','week-02.html'],
    [3,'Data Collection & Surveys','3','Questback survey guide · Herzog Ch 2 and Ch 5','week-03.html'],
    [4,'The Four Levels of Analytics','1','Morrow Ch 2 · Klidas & Hanegan Ch 2','week-04.html'],
    [5,'Reading and Speaking the Language of Data','1','Morrow Ch 5 · Herzog Ch 8','week-05.html'],
    [6,'The Three Cs of Data Literacy','1','Morrow Ch 8 · Klidas & Hanegan Ch 8','week-06.html'],
    [7,'Data Ethics 1','1','Morrow (ethics, Ch 4 in the syllabus) · Cote (2021) · Klidas & Hanegan Ch 9','week-07.html'],
    [8,'Data Ethics 2','1','Morrow (ethics) · Klidas & Hanegan Ch 9 · O’Neil (2016)','week-08.html'],
    [9,'Data-Informed Decision-Making','5','Morrow Ch 9 · Klidas & Hanegan Ch 10','week-09.html'],
    [10,'Charts and Graphics','2','Sosulski Ch 3 · Klidas & Hanegan Ch 7 · Herzog Ch 11','week-10.html'],
    [11,'Data Visualization and Storytelling','2, 4','Sosulski Ch 3 and Ch 6 · Knaflic (2015) · Klidas & Hanegan Ch 10','week-11.html'],
    [12,'Begin Your Data & Analytics Journey','1, 5','Morrow, Begin Your Data and Analytics Journey · Klidas & Hanegan Ch 11–12','week-12.html'],
    [13,'Planning Capstone Projects: From Insight to Proposal','4','Klidas & Hanegan Ch 6 and Ch 13 · Sosulski Ch 6','week-13.html'],
    [14,'Developing Data Projects: From Structure to Insight Delivery','4','Klidas & Hanegan Ch 7 · Sosulski Ch 5 and Ch 7','week-14.html'],
    [15,'Project Presentations','5','Sosulski Ch 7 and Ch 8','week-15.html']
  ],
  /* syllabus sub-topics, verbatim */
  subs: {
    1:['Introduction','Understanding the Digital Economy','Data Skills Gap'],
    2:['Explaining the 4 characteristics of data literacy','Reading data, working with data, analysing data, communicating with data'],
    3:['Survey design','Choosing the right questions for a survey','Data cleaning concept'],
    4:['Descriptive analytics','Diagnostic analytics','Predictive analytics','Prescriptive analytics'],
    5:['Defining reading data','Data fluency','The data dictionary'],
    6:['Curiosity','Creativity','Critical thinking'],
    7:['Principles of data ethics: ownership, transparency, privacy, intention, outcomes'],
    8:['Common ethical problems in data'],
    9:['Ask','Acquire','Analyse','Integrate','Iterate'],
    10:['Selecting the right visualization','Different types of graphs'],
    11:['Data visualization','The three components of a data story'],
    12:['Begin your data & analytics journey','COVID-19 and data and analytics'],
    13:['Field alignment','Problem framing','Initial storyboard of project goals'],
    14:['Report formatting','Storytelling with visuals','Draft feedback loop'],
    15:['Develops and finalizes group projects applying all course concepts','Projects submission']
  },


  /* ---------- full readings per week (chapter titles checked against the publishers' tables of contents) ---------- */
  readings: {
    1:['Morrow (2024), Ch 1: The World of Data','Klidas & Hanegan (2022), Ch 1: The Beginning – The Flow of Data','Herzog (2016), Ch 1: Data Defined'],
    2:['Morrow (2024), Ch 3: Defining Data Literacy','Klidas & Hanegan (2022), Ch 3: Understanding the Four-Pillar Model'],
    3:['Questback (n.d.), A beginner’s guide to successful online surveys','Herzog (2016), Ch 2: Clues for Uncovering Data · Ch 5: Data Dirt'],
    4:['Morrow (2024), Ch 2: The Four Levels of Analytics','Klidas & Hanegan (2022), Ch 2: Unfolding Your Data Journey'],
    5:['Morrow (2024), Ch 5: Reading and Speaking the Language of Data','Herzog (2016), Ch 8: Number Summaries and Comparisons'],
    6:['Morrow (2024), Ch 8: The Three Cs of Data Literacy','Klidas & Hanegan (2022), Ch 8: Questioning the Data'],
    7:['Morrow (2024), Ch 4: The Data Literacy Umbrella (data ethics)','Cote, C. (2021). 5 principles of data ethics for business professionals. Harvard Business School Online','Klidas & Hanegan (2022), Ch 9: Handling Data Responsibly'],
    8:['Morrow (2024), Ch 4: The Data Literacy Umbrella (data ethics)','Klidas & Hanegan (2022), Ch 9: Handling Data Responsibly','O’Neil (2016), Weapons of Math Destruction · D’Ignazio & Klein (2020), Data Feminism'],
    9:['Morrow (2024), Ch 9: Data Informed Decision-Making','Klidas & Hanegan (2022), Ch 10: Turning Insights into Decisions'],
    10:['Sosulski (2019), Ch 3: The Graphics','Klidas & Hanegan (2022), Ch 7: Designing Dashboards and Reports','Herzog (2016), Ch 11: Visualizing Your Data'],
    11:['Sosulski (2019), Ch 3: The Graphics · Ch 6: The Audience','Knaflic (2015), Storytelling with Data','Klidas & Hanegan (2022), Ch 10: Turning Insights into Decisions (storytelling)'],
    12:['Morrow (2024): Begin Your Data and Analytics Journey · Data Literacy in the Age of AI','Klidas & Hanegan (2022), Ch 11: Defining a Data Literacy Competency Framework · Ch 12: Assessing Your Data Literacy Maturity'],
    13:['Klidas & Hanegan (2022), Ch 6: Aligning with Organizational Goals · Ch 13: Managing Data and Analytics Projects','Sosulski (2019), Ch 6: The Audience'],
    14:['Klidas & Hanegan (2022), Ch 7: Designing Dashboards and Reports','Sosulski (2019), Ch 5: The Design · Ch 7: The Presentation'],
    15:['Sosulski (2019), Ch 7: The Presentation · Ch 8: The Cases']
  },

  /* ---------- lab plan (syllabus 4.2): week → [title (syllabus), page, what you do, reading] ---------- */
  labs: {
    1:['Introduction to Course Tools and Platforms','lab-01.html','Set up Microsoft 365. Find your way around Excel, Forms and OneDrive.','Microsoft Learn · Foreman Ch 1'],
    2:['Fundamentals of Microsoft Forms and Excel','lab-02.html','Forms for survey design, Excel for data structures.','Morrow Ch 1 · Microsoft Learn: Intro to Excel'],
    3:['Survey Design Using Microsoft Forms','lab-03.html','Build a short survey for one clear data collection goal.','Questback guide · Herzog Ch 2'],
    4:['Data Collection and Exporting','lab-04.html','Collect responses, export them, and format the table in Excel.','Microsoft tutorials · Herzog Ch 7'],
    5:['Sorting and Filtering Data','lab-05.html','Sort, filter and use conditional formatting to explore a data set.','Herzog Ch 10'],
    6:['Data Cleaning and Preparation','lab-06.html','Fix inconsistencies, missing values and outliers.','Herzog Ch 5 and Ch 7 · Morrow Ch 5'],
    7:['Basic Analytical Functions in Excel','lab-07.html','AVERAGE, COUNTIF, IF and XLOOKUP on a real table.','Herzog Ch 9 · Foreman Ch 1'],
    9:['Project Scoping and Dataset Selection','lab-09.html','Choose a real data set, write your questions and key variables.','Klidas & Hanegan Ch 6'],
    10:['Data Visualization Techniques','lab-charts.html','Bar, line and pie charts that support one clear message. Then Power BI first steps.','Herzog Ch 11 · Sosulski Ch 3'],
    11:['Drafting Project Reports','lab-11.html','Choose your project, sketch the dashboard, build it, start the report.','Klidas & Hanegan Ch 7'],
    12:['Iterative Feedback and Refinement','lab-12.html','Give and use peer feedback to improve your report and dashboard.','Klidas & Hanegan Ch 10'],
    13:['Presentation Skills Development','lab-13.html','Rehearse a 5-minute data presentation with your dashboard.','Sosulski Ch 7 · Morrow Ch 7'],
    14:['Final Project Presentation','project.html','Polish the dashboard, the report and the slides.','Sosulski Ch 7'],
    15:['Final Presentations and Feedback','project.html','Present, answer questions, give peer feedback.','—']
  },
  powerbi: ['lab-powerbi.html','Power BI first steps'],

  /* ---------- in-class activity models (Part 2 of each lecture) ---------- */
  models: [
    ['Project Zero','Harvard Graduate School of Education. Thinking routines: short, repeatable steps that make thinking visible (See, Think, Wonder · Claim, Support, Question · Circle of Viewpoints · I used to think, Now I think).','https://pz.harvard.edu/thinking-routines'],
    ['Stanford d.school','Design thinking: empathise, define, ideate, prototype, test (empathy map, How might we, Crazy 8s, I like, I wish, What if).','https://dschool.stanford.edu/resources'],
    ['Storytelling with Data','Knaflic (2015): context, the right chart, declutter, focus attention, think like a designer, tell a story (Big Idea, storyboard, before and after makeovers).','https://www.storytellingwithdata.com/']
  ],

  /* ---------- assessments (syllabus §8). Weights inside each syllabus group are this course's split. ---------- */
  assess: [
    { id:'quiz1', short:'Quiz 1', name:'Quiz 1', weight:10, week:5, clo:'1, 2, 3', type:'Quiz · lecture · in class', covers:'Weeks 1–4', inclass:true, submit:'', due:'',
      brief:'A short in-class quiz on paper about the world of data, the four pillars, surveys and the four levels of analytics.' },
    { id:'lab', short:'Lab work', name:'Excel Lab Assignment and weekly lab work', weight:30, week:'', clo:'2, 3, 4', type:'Lab · Excel and Forms', covers:'Labs 1–12', submit:'', due:'', when:'During the lab sessions',
      brief:'The Excel lab assignment and graded lab tasks: survey design, cleaning, functions and charts. Your instructor announces each graded lab in class.' },
    { id:'mid', short:'Midterm', name:'Midterm Examination', weight:20, week:8, clo:'2, 3', type:'Exam · lecture', covers:'Weeks 1–7', exam:true, submit:'', due:'',
      brief:'In class, on paper, closed book. It covers the lectures and labs of Weeks 1–7.' },
    { id:'quiz2', short:'Quiz 2', name:'Quiz 2', weight:20, week:12, clo:'1, 2, 3', type:'Quiz · lecture · in class', covers:'Weeks 9–11', inclass:true, submit:'', due:'',
      brief:'Reading a dashboard, decision-making and data ethics: understanding, not memorising.' },
    { id:'draft', short:'Project draft', name:'Project draft', weight:0, week:13, clo:'4, 5', type:'Project · group', covers:'Problem, data set, first charts, storyboard', submit:'', due:'', page:'project.html',
      brief:'Not graded on its own: your instructor gives feedback you use for the final project.' },
    { id:'proj', short:'Final project', name:'Final project: report and presentation', weight:20, week:15, clo:'4, 5', type:'Project · group', covers:'All weeks: a dashboard, a report and a presentation', submit:'', due:'', page:'project.html',
      brief:'A data dashboard in Power BI, a written report (12 marks) and a group presentation (8 marks).',
      rubric:[['Report · question, data, cleaning, dashboard, insights, ethics (12)','Missing parts or no dashboard','Parts present, little evidence','Complete, clear, with numbers','Complete, clear, well argued, with a strong dashboard'],
              ['Presentation · story, live demo, Q&A (8)','Not presented','Reads slides, no clear message','Clear message and demo','Confident story, live demo, answers with numbers']] }
  ],

  /* ---------- syllabus details ---------- */
  description: 'Data Literacy for Everyday Decisions is a general education course that equips students to understand, work with, and communicate data effectively in everyday life, academics, and professional settings. Students will learn to collect, organize, analyze, visualize, and present data using tools such as Microsoft Excel, Microsoft Forms, and other digital platforms. Core topics include data fundamentals, descriptive and diagnostic analysis, data storytelling, and detecting misinformation. The course combines lectures, hands-on labs, real-world case discussions, quizzes, and a final project to develop practical skills in critical thinking, digital literacy, and data-informed communication.',
  books: [
    ['TB','Morrow, J. (2024). Be data literate: The data literacy skills everyone needs to succeed (2nd ed.). Kogan Page.'],
    ['TB','Klidas, A., & Hanegan, K. (2022). Data literacy in practice. Packt Publishing.'],
    ['TB','Sosulski, K. (2019). Data visualization made simple: Insights into becoming visual. Routledge.'],
    ['RB','Foreman, J. W. Data smart: Using data science to transform information into insight. Wiley.'],
    ['RB','Herzog, D. (2016). Data literacy: A user’s guide. SAGE Publications.'],
    ['SR','Knaflic, C. N. (2015). Storytelling with data. Wiley.'],
    ['SR','Berinato, S. (2016). Good charts. Harvard Business Review Press.'],
    ['SR','D’Ignazio, C., & Klein, L. (2020). Data feminism. MIT Press.'],
    ['SR','O’Neil, C. (2016). Weapons of math destruction. Crown.'],
    ['SR','Questback. (n.d.). A beginner’s guide to successful online surveys.'],
    ['SR','Microsoft Learn. Power BI documentation. https://learn.microsoft.com/power-bi']
  ],
  policies: [
    ['Attendance','Attending classes is compulsory. At 25% absence the grade is “FA” and you cannot take the final assessment.'],
    ['Academic integrity','Cheating and plagiarism are sanctioned under the Academic Integrity Policy. Written work goes through Turnitin.'],
    ['Incomplete work','An “I” grade may be granted for verifiable reasons beyond your control. You have 12 calendar months to complete the work; after that it becomes “F”.'],
    ['Grading scale','A+ 90–100 · A 80–89 · B+ 75–79 · B 70–74 · C+ 65–69 · C 60–64 · D+ 55–59 · D 50–54 · F 0–49']
  ],

  /* ---------- FAQ ---------- */
  faq: [
    ['How do I contact the professor?','Email {email}. Write your name, student ID and “GED 106” in the subject line.'],
    ['When are office hours?','{hours} in {office}.'],
    ['I missed a class. What should I do?','Open that week’s lecture and its lab page, then do “Practise & remember”. Bring questions to office hours.'],
    ['I missed a quiz or the midterm. What happens now?','Email the professor the same day with your reason and official evidence. A make-up needs an accepted excuse under university policy.'],
    ['How is my grade calculated?','Coursework 30% (Quiz 1 and Quiz 2), lab work 30% (Excel lab assignment and weekly lab work), midterm 20%, final project 20% (report and presentation).'],
    ['What do I need for the labs?','Your CUD Microsoft 365 account: Excel, Forms, OneDrive, and Power BI Desktop from Week 10.'],
    ['What happens in each class?','The lecture has the topics, then in-class activities and cases, and ends with “Practise & remember”. The lab is a separate session with its own page.'],
    ['What are the textbooks?','Morrow (2024) Be Data Literate · Klidas & Hanegan (2022) Data Literacy in Practice · Sosulski (2019) Data Visualization Made Simple. Reference books: Foreman (Data Smart) and Herzog (2016) Data Literacy.'],
    ['Can I use AI tools?','You can use AI to learn and check your understanding. The work you submit must be your own, and you must say how you used AI.'],
    ['What is the Data Nerd bonus?','Each lecture has a free unit from IBM SkillsBuild or Microsoft Learn. Finish it and send proof for a class-activity bonus. Track it on “My Credentials”.'],
    ['Where do I see my grades?','Press “Check my grades” to open the student portal.']
  ]
};
