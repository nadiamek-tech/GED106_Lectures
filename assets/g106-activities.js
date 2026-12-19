/* GED 106 · Part 3 "In class: activities & cases" for every week.
   Three models, named on each card:
   - Project Zero thinking routines (Harvard Graduate School of Education; Ritchhart, Church & Morrison, 2011)
   - Stanford d.school design thinking (Design Thinking Bootleg, 2018)
   - Storytelling with Data (Knaflic, 2015)
   Data in the activities is fictional unless a source is given. */
(function(){
  const PZ='Ritchhart, R., Church, M., & Morrison, K. (2011). <i>Making thinking visible</i>. Jossey-Bass. Project Zero, Harvard Graduate School of Education.';
  const DS='Hasso Plattner Institute of Design at Stanford (2018). <i>Design thinking bootleg</i>. Stanford d.school.';
  const SWD='Knaflic, C. N. (2015). <i>Storytelling with data</i>. Wiley.';
  const R=(id,o)=>el=>G6.routine(el,Object.assign({id},o));
  const tbl=(head,rows)=>`<div class="scroll"><table class="tbl"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const bars=(rows,unit,hi)=>{ const mx=Math.max(...rows.map(r=>r[1])); return `<svg viewBox="0 0 520 ${rows.length*34+16}" role="img" aria-label="Bar chart">${rows.map((r,i)=>`<text x="150" y="${26+i*34}" text-anchor="end" font-size="12" fill="currentColor">${r[0]}</text><rect x="158" y="${12+i*34}" width="${r[1]/mx*300}" height="20" rx="3" fill="${hi===undefined||hi===i?'var(--wk)':'var(--line)'}"/><text x="${164+r[1]/mx*300}" y="${27+i*34}" font-size="12" font-weight="700" fill="currentColor">${r[1]}${unit||''}</text>`).join('')}</svg>`; };

  window.G6ACT={
  1:[
    { type:'activity', nav:'See, Think, Wonder', title:'A student’s morning in data',
      narration:['Look at the timeline. Every tap leaves data behind. Write what you see, what you think it is used for, and what you wonder.'],
      src:PZ,
      fig:{label:'Project Zero · See, Think, Wonder', build:R('w1-stw',{model:'Project Zero',routine:'See · Think · Wonder',
        stimulus:tbl(['Time','Action','Data created'],[['7:02','Phone alarm stops','Wake-up time, sleep length'],['7:40','Metro card tap','Station, time, fare'],['8:05','Coffee with a loyalty app','Order, price, location, points'],['8:30','Moodle login','Login time, pages opened'],['12:15','Food delivery order','Address, dish, payment, rating']])+'<p class="mono" style="color:var(--muted);margin:6px 0 0">Fictional morning.</p>',
        steps:[['See','What data do you see being created? List three.'],['Think','Who uses this data, and for what decision?'],['Wonder','What question does this raise for you?']],
        share:'Pairs compare, then two pairs share one “wonder” with the class.'})} },
    { type:'activity', nav:'Empathy map', title:'A shop owner who has never used data',
      narration:['Design thinking starts with people, not tools. Build an empathy map for a small shop owner who keeps sales in a notebook, then write one “How might we…” question.'],
      src:DS,
      fig:{label:'Stanford d.school · Empathise → Define', build:R('w1-emp',{model:'Stanford d.school',routine:'Empathy map → How might we',
        steps:[['Says','What might she say about data or computers?'],['Thinks','What does she worry about?'],['Does','How does she decide what to order each week?'],['Feels','How does she feel when sales drop?'],['How might we…','Write one question: “How might we help her use data to…?”']]})} }
  ],
  2:[
    { type:'activity', nav:'Think, Puzzle, Explore', title:'What does a data-literate person do?',
      narration:['Before the four pillars: what do you already think data literacy is? What puzzles you? How could we find out?'],
      src:PZ,
      fig:{label:'Project Zero · Think, Puzzle, Explore', build:R('w2-tpe',{model:'Project Zero',routine:'Think · Puzzle · Explore',
        steps:[['Think','What do you think you know about data literacy?'],['Puzzle','What questions or puzzles do you have?'],['Explore','How could you explore one of them this week?']],
        share:'Collect the puzzles on the board. We come back to them at the end of the lecture.'})} },
    { type:'activity', nav:'One number, three audiences', title:'Communicating with data: same number, three audiences',
      narration:['“Attendance fell from 92% to 81% this term.” Rewrite the sentence for three audiences. Communicating with data means choosing what each audience needs.'],
      src:SWD+' Chapter 1: the importance of context (who, what, how).',
      fig:{label:'Storytelling with Data · Who, what, how', build:R('w2-aud',{model:'Storytelling with Data',routine:'Who · What · How',
        steps:[['The dean','One sentence: what should the dean do?'],['Your classmates','One sentence: why should they care?'],['Parents','One sentence: what does it mean for their child?']]})} }
  ],
  3:[
    { type:'activity', nav:'Claim, Support, Question', title:'“78% of students prefer online classes”',
      narration:['A student club posts this result from a poll shared on its Instagram page. Test the claim.'],
      src:PZ,
      fig:{label:'Project Zero · Claim, Support, Question', build:R('w3-csq',{model:'Project Zero',routine:'Claim · Support · Question',
        stimulus:'<p style="margin:0"><b>Claim:</b> “78% of students prefer online classes.”<br><b>Method:</b> poll on the club’s Instagram story, 214 votes, open for 24 hours.</p>',
        steps:[['Claim','Say the claim in your own words.'],['Support','What supports it? What is missing?'],['Question','Which questions about the sample would you ask?']]})} },
    { type:'activity', nav:'How might we → questions', title:'From a problem to three survey questions',
      narration:['Define the problem first, then write the questions. Start from a “How might we” statement about the campus cafeteria.'],
      src:DS+' Questback (n.d.). A beginner’s guide to successful online surveys.',
      fig:{label:'Stanford d.school · Define → Prototype → Test', build:R('w3-hmw',{model:'Stanford d.school',routine:'How might we → prototype → I like, I wish, What if',
        steps:[['How might we…','Write one: “How might we shorten the cafeteria queue at 1 PM?”'],['Prototype','Write three survey questions: one closed, one rating scale, one open.'],['Test','Swap with a pair. They answer, then give feedback: I like… I wish… What if…'],['Improve','Rewrite the weakest question.']]})} }
  ],
  4:[
    { type:'activity', nav:'Question Starts', title:'Twelve questions about one café',
      narration:['A café’s sales fell 15% in March. Write as many questions as you can, then sort them into the four levels: what happened, why, what will happen, what should we do.'],
      src:PZ+' Morrow (2024), Chapter 2.',
      fig:{label:'Project Zero · Question Starts', build:R('w4-qs',{model:'Project Zero',routine:'Question Starts',rows:3,
        steps:[['Generate','Use: Why…? What if…? How many…? What would change if…? Write six questions.'],['Sort','Label each D (descriptive), Dg (diagnostic), P (predictive) or Pr (prescriptive).'],['Choose','Which question would you answer first? Why?']]})} },
    { type:'activity', nav:'8 ideas in 8 minutes', title:'Prescriptive: eight ideas to bring sales back',
      narration:['Prescriptive analytics recommends an action. Fold a sheet into eight boxes and sketch one action per minute. Then pick the one your data can test.'],
      src:DS+' (Ideate mode).',
      fig:{label:'Stanford d.school · Ideate', build:R('w4-ide',{model:'Stanford d.school',routine:'Ideate: eight ideas, then choose',
        steps:[['Sketch','Eight ideas in eight minutes, on paper.'],['Vote','Each pair member puts a dot on two ideas.'],['Test','For the winning idea: which data would show it worked?']]})} }
  ],
  5:[
    { type:'activity', nav:'Headlines', title:'Write the headline for this table',
      narration:['Reading data carefully means the headline must match the numbers. Write one, then check it against the table.'],
      src:PZ,
      fig:{label:'Project Zero · Headlines', build:R('w5-hl',{model:'Project Zero',routine:'Headlines',
        stimulus:tbl(['Cafeteria','Answers','Satisfied','Median wait'],[['A','180','61%','12 min'],['B','24','83%','6 min']])+'<p class="mono" style="color:var(--muted);margin:6px 0 0">Fictional survey.</p>',
        steps:[['Headline','Write a headline of 10 words or fewer.'],['Check','Is it true for both cafeterias? Look at the number of answers.'],['Rewrite','Make it honest without making it boring.']]})} },
    { type:'activity', nav:'The Big Idea', title:'The Big Idea: one sentence that says it all',
      narration:['Knaflic’s Big Idea has two parts: your point of view, and what is at stake. Write it for the cafeteria data, then say it in 30 seconds.'],
      src:SWD+' Chapter 1.',
      fig:{label:'Storytelling with Data · Big Idea', build:R('w5-big',{model:'Storytelling with Data',routine:'Big Idea worksheet',
        steps:[['Point of view','What do you think the data shows?'],['What is at stake','Why should the manager care?'],['One sentence','Join both in one complete sentence.'],['30 seconds','Say it to your partner without notes.']]})} }
  ],
  6:[
    { type:'activity', nav:'Eight views', title:'Creativity: eight ways to show one number',
      narration:['“38 of 100 students drive to campus.” Sketch eight different ways to show it: icons, a bar, a map, a photo… Then choose the clearest one for first-year students.'],
      src:DS+' (Ideate mode). Morrow (2024), Chapter 8.',
      fig:{label:'Stanford d.school · Ideate', build:R('w6-ide',{model:'Stanford d.school',routine:'Ideate: many ideas first, judge later',
        steps:[['Sketch','Eight views in eight minutes.'],['Choose','Which view would first-year students understand fastest?'],['Why','One sentence: why that one?']]})} },
    { type:'activity', nav:'Circle of Viewpoints', title:'Critical thinking: one statistic, four viewpoints',
      narration:['“Students who study in the library score 10% higher.” Read it from four viewpoints, as the textbook’s critical thinking asks.'],
      src:PZ+' Morrow (2024), Chapter 8.',
      fig:{label:'Project Zero · Circle of Viewpoints', build:R('w6-cov',{model:'Project Zero',routine:'Circle of Viewpoints',
        steps:[['A student','I am thinking of… from the viewpoint of a student who works part-time.'],['The librarian','I think… because…'],['A statistician','A question I have from this viewpoint is…'],['A parent','What would this person want to know?']]})} }
  ],
  7:[
    { type:'activity', nav:'Circle of Viewpoints', title:'Free coffee for your location',
      narration:['A café app gives a free coffee if you share your location all day. Look at the deal from each viewpoint, using the five principles of data ethics.'],
      src:PZ+' Cote, C. (2021). 5 principles of data ethics for business. Harvard Business School Online.',
      fig:{label:'Project Zero · Circle of Viewpoints', build:R('w7-cov',{model:'Project Zero',routine:'Circle of Viewpoints',
        steps:[['The student','Ownership and privacy: what am I giving away?'],['The café','Intention: what will we do with the data?'],['A parent','Outcomes: what could go wrong?'],['The regulator','Transparency: is consent clear under UAE data protection law?']]})} },
    { type:'activity', nav:'Tug of War', title:'Should the university track attendance by Wi-Fi?',
      narration:['Find the reasons that pull each way. Then decide where you stand, and what would change your mind.'],
      src:PZ,
      fig:{label:'Project Zero · Tug of War', build:R('w7-tow',{model:'Project Zero',routine:'Tug of War',
        steps:[['Pulls for','Reasons for tracking attendance by Wi-Fi.'],['Pulls against','Reasons against.'],['What if…?','Questions that could change the balance.'],['My position','Where do you stand, and why?']]})} }
  ],
  8:[
    { type:'activity', nav:'Tug of War', title:'A hiring algorithm trained on past hires',
      narration:['A company screens CVs with a model trained on ten years of its own hiring. Find the pulls on each side, using the common ethical problems: biased data, proxy variables, misleading results.'],
      src:PZ+' O’Neil, C. (2016). <i>Weapons of math destruction</i>. Crown.',
      fig:{label:'Project Zero · Tug of War', build:R('w8-tow',{model:'Project Zero',routine:'Tug of War',
        steps:[['Pulls for','Why might the company want it?'],['Pulls against','Which ethical problems could appear?'],['What if…?','What check would make it fairer?'],['My position','Use it, change it, or stop it?']]})} },
    { type:'activity', nav:'I like, I wish, What if', title:'Ethics check on your own data plan',
      narration:['Swap your project data plan with another pair. Give feedback with the d.school feedback grid, focusing on privacy, consent and bias.'],
      src:DS,
      fig:{label:'Stanford d.school · Test', build:R('w8-fb',{model:'Stanford d.school',routine:'Feedback grid: I like · I wish · What if',
        steps:[['I like…','One strength of their plan.'],['I wish…','One ethical risk they should fix.'],['What if…','One idea to make it safer.']]})} }
  ],
  9:[
    { type:'activity', nav:'Point of view', title:'A campus decision, framed like a designer',
      narration:['Before you acquire data, define the decision. Write a point-of-view statement and a “How might we” question for the 1 PM cafeteria queue, then list the data you would acquire.'],
      src:DS+' Morrow (2024), Chapter 9: Ask, Acquire, Analyse, Integrate, Iterate.',
      fig:{label:'Stanford d.school · Define', build:R('w9-pov',{model:'Stanford d.school',routine:'Point of view → How might we → data to acquire',
        steps:[['User','Who has the problem?'],['Need','What do they need?'],['Insight','What surprised you about them?'],['How might we…','Turn it into a question.'],['Acquire','Which three data points would you collect?']]})} },
    { type:'activity', nav:'Compass Points', title:'Should the university move to a four-day week?',
      narration:['Use the four directions to think before you decide.'],
      src:PZ,
      fig:{label:'Project Zero · Compass Points', build:R('w9-cp',{model:'Project Zero',routine:'Compass Points',
        steps:[['E · Excited','What is good about the idea?'],['W · Worrisome','What worries you?'],['N · Need to know','Which data do you need before deciding?'],['S · Stance or suggestion','What is your position now?']]})} }
  ],
  10:[
    { type:'activity', nav:'Chart makeover', title:'Before and after: declutter, then focus attention',
      narration:['Press each step. Watch the same data become easier to read. These are the steps in Storytelling with Data.'],
      src:SWD+' Chapters 3–4. Sosulski (2019), Chapter 3.',
      fig:{label:'Storytelling with Data · Makeover', build:el=>G6.makeover(el,{
        steps:[{t:'Before',why:'A 3-D pie with a legend: you must look back and forth to match colours, and the slices are hard to compare.'},
               {t:'Right chart',why:'A bar chart: lengths are easy to compare.'},
               {t:'Sort',why:'Sorted from largest to smallest: the order is the message.'},
               {t:'Declutter',why:'No gridlines, no border, labels on the bars.'},
               {t:'Focus',why:'One colour for the point you want to make; grey for the rest.'},
               {t:'Message title',why:'The title says what the reader should see.'}],
        draw:k=>{ const D=[['Metro',22],['Car',38],['Bus',18],['Taxi',14],['Walk/bike',8]]; const S=[...D].sort((a,b)=>b[1]-a[1]);
          if(k===0){ let a=-Math.PI/2; const cols=['#4C78A8','#F58518','#54A24B','#E45756','#B279A2']; let s='<svg viewBox="0 0 520 240" role="img" aria-label="Pie chart, before">'; D.forEach((m,i)=>{ const b=a+m[1]/100*2*Math.PI; s+=`<path d="M150 125 L${150+100*Math.cos(a)} ${125+60*Math.sin(a)} A100 60 0 ${b-a>Math.PI?1:0} 1 ${150+100*Math.cos(b)} ${125+60*Math.sin(b)}Z" fill="${cols[i]}" stroke="#fff"/><rect x="300" y="${50+i*26}" width="14" height="14" fill="${cols[i]}"/><text x="320" y="${62+i*26}" font-size="12" fill="currentColor">${m[0]}</text>`; a=b; }); return s+'<text x="20" y="225" font-size="13" fill="currentColor">Transport survey results</text></svg>'; }
          const rows=k>=2?S:D, hi=k>=4?0:undefined;
          let s=`<svg viewBox="0 0 520 230" role="img" aria-label="Bar chart">`;
          if(k>=5) s+=`<text x="10" y="18" font-size="14" font-weight="700" fill="currentColor">Car is still the main way students reach campus</text>`;
          if(k<3) for(let g=0;g<=4;g++) s+=`<line x1="${110+g*85}" y1="28" x2="${110+g*85}" y2="210" stroke="var(--line)"/>`;
          rows.forEach((r,i)=>{ const w=r[1]*8.5, y=34+i*36; s+=`<text x="100" y="${y+15}" text-anchor="end" font-size="12" fill="currentColor">${r[0]}</text><rect x="110" y="${y}" width="${w}" height="22" fill="${hi===undefined?'#4C78A8':(i===hi?'var(--wk)':'#bbb')}"/>`+(k>=3?`<text x="${116+w}" y="${y+16}" font-size="12" font-weight="700" fill="currentColor">${r[1]}%</text>`:''); });
          if(k<3) s+=`<rect x="1" y="1" width="518" height="228" fill="none" stroke="currentColor" stroke-width="1"/>`;
          return s+'</svg>'; }})} },
    { type:'activity', nav:'See, Think, Wonder', title:'Read a famous chart slowly',
      narration:['Open Gapminder’s bubble chart. Look for one minute before you speak.'],
      src:PZ+' Gapminder Foundation, gapminder.org/tools.',
      fig:{label:'Project Zero · See, Think, Wonder', build:R('w10-stw',{model:'Project Zero',routine:'See · Think · Wonder',
        stimulus:'<p style="margin:0"><a class="btn" href="https://www.gapminder.org/tools/" target="_blank" rel="noopener">Open Gapminder Tools ↗</a> Press play and watch the bubbles move.</p>',
        steps:[['See','What do the axes, the bubble size and the colours show?'],['Think','What story does the movement tell?'],['Wonder','Which chart from today would show one part of it better?']]})} }
  ],
  11:[
    { type:'activity', nav:'Storyboard', title:'Storyboard a data story on sticky notes',
      narration:['Put the cards in story order: setup, insight, action. This is the storyboard step before you build any slide or dashboard.'],
      src:SWD+' Chapter 1 (storyboarding) and Chapter 7. Sosulski (2019), Chapter 6: the audience.',
      fig:{label:'Storytelling with Data · Storyboard', build:el=>Lecture.W.order(el,[
        {y:1,t:'Setup: queues at the cafeteria grew this term'},
        {y:2,t:'Data: 1,200 orders timed over two weeks'},
        {y:3,t:'Insight: 60% of the wait happens between 12:50 and 1:10 PM'},
        {y:4,t:'Why: three classes end at 12:50 in the same building'},
        {y:5,t:'Action: open a second till from 12:45 to 1:15 PM'},
        {y:6,t:'Next step: measure the wait again in four weeks'}],'Click the cards in story order: setup → data → insight → why → action → next step.')} },
    { type:'activity', nav:'Paper prototype', title:'Prototype your dashboard on paper, then test it',
      narration:['Draw your dashboard in three boxes: message title and KPIs on top, the main chart, the slicer. Then test it on another pair for one minute.'],
      src:DS+' (Prototype and Test modes).',
      fig:{label:'Stanford d.school · Prototype → Test', build:R('w11-proto',{model:'Stanford d.school',routine:'Paper prototype → I like · I wish · What if',
        steps:[['Prototype','Three boxes on paper, five minutes.'],['Test','Your tester says what they understand in 10 seconds.'],['I like… I wish… What if…','Write their feedback.'],['Change','One change before you build it in Power BI.']]})} }
  ],
  12:[
    { type:'activity', nav:'I used to think…', title:'How has your thinking about data changed?',
      narration:['Look back at Week 1. Complete both sentences, then share one with the class.'],
      src:PZ,
      fig:{label:'Project Zero · I used to think… Now I think…', build:R('w12-iut',{model:'Project Zero',routine:'I used to think… Now I think…',
        steps:[['I used to think…','About data, charts or ethics.'],['Now I think…','What changed, and which class changed it?']]})} },
    { type:'activity', nav:'Compass Points', title:'Your next step on the data journey',
      narration:['Plan your own data and analytics journey. Use the four directions, then write one step you will take this month.'],
      src:PZ+' Morrow (2024), Begin Your Data and Analytics Journey.',
      fig:{label:'Project Zero · Compass Points', build:R('w12-cp',{model:'Project Zero',routine:'Compass Points',
        steps:[['E · Excited','Which data skill excites you most?'],['W · Worrisome','Which one worries you?'],['N · Need to know','What do you need to learn next?'],['S · Step','One step this month (a credential, a course, a project).']]})} }
  ],
  13:[
    { type:'activity', nav:'How might we', title:'Frame your project problem',
      narration:['A good project starts with a sharp problem. Your team writes a point of view and a “How might we” question, then checks it against your data set.'],
      src:DS+' Klidas & Hanegan (2022), Chapter 13.',
      fig:{label:'Stanford d.school · Define', build:R('w13-hmw',{model:'Stanford d.school',routine:'Point of view → How might we',
        steps:[['Audience','Who will use your dashboard?'],['Need','What decision do they need to make?'],['Insight','What do you already suspect from the data?'],['How might we…','One question your dashboard will answer.'],['Data check','Which columns answer it? Name them.']]})} },
    { type:'activity', nav:'The Big Idea', title:'Your project in one sentence',
      narration:['Write your project’s Big Idea and the 3-minute story. If you cannot say it simply, the dashboard will not say it either.'],
      src:SWD+' Chapter 1.',
      fig:{label:'Storytelling with Data · Big Idea', build:R('w13-big',{model:'Storytelling with Data',routine:'Big Idea → 3-minute story',
        steps:[['Point of view','What does your team think the data shows?'],['What is at stake','Why should your audience care?'],['Big Idea','One complete sentence.'],['3-minute story','Setup, insight, action: say it to another team.']]})} }
  ],
  14:[
    { type:'activity', nav:'Feedback grid', title:'Draft feedback loop',
      narration:['Swap drafts with another team. Five minutes to read, five minutes to fill the grid. Then decide what you will change.'],
      src:DS+' Klidas & Hanegan (2022), Chapter 10.',
      fig:{label:'Stanford d.school · Test', build:R('w14-fb',{model:'Stanford d.school',routine:'Feedback grid',
        steps:[['I like…','What works in their report or dashboard?'],['I wish…','What is unclear or missing?'],['What if…','One idea to try.'],['We will change…','Your team’s decision after feedback.']]})} },
    { type:'activity', nav:'Makeover check', title:'Make over one chart from your draft',
      narration:['Pick your weakest chart. Apply the six makeover steps from Week 10 and compare before and after.'],
      src:SWD+' Chapters 3–6.',
      fig:{label:'Storytelling with Data · Makeover checklist', build:R('w14-mk',{model:'Storytelling with Data',routine:'Makeover checklist',write:false,
        steps:[['Right chart','Does the chart type fit the question?'],['Sort','Is the order meaningful?'],['Declutter','Remove gridlines, borders, extra colours.'],['Focus','One colour for the point; grey for the rest.'],['Message title','Does the title say what to see?'],['Source','Is the data source under the chart?']]})} }
  ],
  15:[
    { type:'activity', nav:'Connect, Extend, Challenge', title:'Peer feedback during presentations',
      narration:['For each presentation you watch, write one line in each box. Give your card to the team at the end.'],
      src:PZ,
      fig:{label:'Project Zero · Connect, Extend, Challenge', build:R('w15-cec',{model:'Project Zero',routine:'Connect · Extend · Challenge',
        steps:[['Connect','How does it connect to what you know?'],['Extend','What new idea did it give you?'],['Challenge','What question would you ask them?']]})} },
    { type:'activity', nav:'I used to think…', title:'Course reflection',
      narration:['Last routine of the course. Compare with what you wrote in Week 12.'],
      src:PZ,
      fig:{label:'Project Zero · I used to think… Now I think…', build:R('w15-iut',{model:'Project Zero',routine:'I used to think… Now I think…',
        steps:[['I used to think…','About making decisions with data.'],['Now I think…','After building your own dashboard.']]})} }
  ]
  };
})();
