// research-map 1.0.0, https://github.com/xuyiqing/research-map
// research-map: draws the map that build.py lays out. build.py puts the data and the styles into this
// file (the two placeholders below) and writes the result to site/research-map.js.
// Each theme is a bubble and each paper a dot (filled: published; hollow: working paper). Pointing at a
// dot shows its title and the papers it is linked to; clicking it opens a card. Clicking a bubble or a
// theme name shows only that theme. Map / Timeline switches the view. With layout: overlap the bubbles
// are overlapping circles, and a paper in two themes sits where they overlap. With timeline: beside, a
// wide box shows the map and the timeline side by side, and what you point at shows in both. A narrow screen (a phone) gets the
// same map turned on its side: themes stacked down the page, years running down the timeline.
(function () {
  var D = {"owner":"Eugen Dimant","style":"bubbles","layouts":{"wide":{"W":968,"H":480,"Ht":480,"map":[[314.2,353.9],[638.4,206.0],[530.4,319.8],[259.9,226.4],[503.1,87.5],[512.0,108.4],[340.7,131.9],[468.4,336.4],[369.5,338.8],[334.8,355.3],[498.1,304.2],[361.8,100.0],[346.0,337.5],[379.6,89.5],[358.7,141.9],[526.0,89.9],[322.3,374.5],[600.5,210.2],[344.5,376.7],[341.8,108.7],[522.4,339.2],[221.8,232.6],[620.7,217.0],[489.8,333.6],[520.8,361.9],[519.2,302.3],[381.6,111.1],[364.2,161.7],[484.8,97.0],[358.7,120.7],[357.9,318.8],[398.7,99.6],[325.6,145.9],[503.9,348.8],[382.6,151.3],[357.8,357.3],[378.7,359.5],[509.7,128.9],[499.2,368.8],[626.5,260.9],[345.1,88.0],[397.1,130.1],[242.1,240.2],[322.6,122.0],[344.1,156.3],[492.2,117.4],[606.1,253.4],[238.9,217.7],[338.0,313.0],[376.4,131.6],[658.9,215.1],[602.0,231.0],[618.3,196.2],[585.1,247.9],[644.0,249.0],[641.8,227.3],[508.2,322.9],[325.2,335.2],[480.4,315.2],[622.3,240.1],[480.6,353.5]],"time":[[928.0,332.5],[888.0,191.8],[937.5,271.7],[928.0,402.8],[928.0,121.5],[888.0,121.5],[888.0,41.7],[869.0,262.2],[888.0,323.0],[869.0,342.0],[888.0,262.2],[869.0,60.7],[888.0,342.0],[869.0,41.7],[928.0,51.2],[869.0,121.5],[869.0,323.0],[869.0,191.8],[828.9,332.5],[819.4,41.7],[819.4,252.7],[828.9,402.8],[828.9,191.8],[838.4,252.7],[819.4,271.7],[838.4,271.7],[838.4,41.7],[819.4,60.7],[779.4,121.5],[769.9,41.7],[769.9,332.5],[788.9,41.7],[769.9,60.7],[779.4,262.2],[729.8,51.2],[720.3,332.5],[739.3,332.5],[729.8,121.5],[729.8,262.2],[729.8,191.8],[670.8,41.7],[689.8,41.7],[680.3,402.8],[670.8,60.7],[689.8,60.7],[630.8,121.5],[630.8,191.8],[630.8,402.8],[581.2,332.5],[581.2,51.2],[581.2,191.8],[522.2,191.8],[541.2,191.8],[432.6,191.8],[383.1,191.8],[284.0,191.8],[918.5,252.7],[788.9,332.5],[937.5,252.7],[779.4,191.8],[918.5,271.7]],"ghost":[],"labels":[{"x":348.4,"y":37.3,"size":16.5,"lines":["Social Norms"],"w":111,"anchor":"middle"},{"x":518.4,"y":22.7,"size":14.7,"lines":["Honesty &","Behavioral Ethics"],"w":140,"anchor":"middle"},{"x":696.9,"y":224.6,"size":16.5,"lines":["Corruption, Terrorism","& Migration"],"w":194,"anchor":"start"},{"x":512.6,"y":426.6,"size":16.5,"lines":["Polarization &","Intergroup Conflict"],"w":176,"anchor":"middle"},{"x":336.2,"y":434.3,"size":16.5,"lines":["Nudging &","Behavior Change"],"w":139,"anchor":"middle"},{"x":178.1,"y":225.0,"size":13.9,"lines":["Meta-science","& Replication"],"w":101,"anchor":"end"}],"halos":[{"x":348.4,"y":112.3,"r":67.0},{"x":518.4,"y":96.4,"r":48.8},{"x":626.2,"y":228.3,"r":60.7},{"x":512.6,"y":347.3,"r":60.7},{"x":336.2,"y":356.8,"r":59.0},{"x":231.6,"y":228.1,"r":43.5}],"axis":{"left":284,"right":40,"top":8,"lane":70.3,"y0":2013,"y1":2026}},"tall":{"W":436,"H":592,"Ht":594,"map":[[347.8,231.1],[239.8,502.7],[297.0,344.5],[205.8,116.0],[93.5,344.1],[95.3,381.9],[112.8,234.8],[327.0,345.4],[321.4,201.8],[355.5,172.2],[289.2,365.4],[97.2,250.1],[327.8,223.1],[125.4,179.1],[136.0,242.9],[105.0,361.1],[361.0,193.5],[226.5,447.6],[320.5,177.8],[73.4,221.0],[353.9,371.3],[231.7,83.8],[221.8,490.7],[311.1,359.4],[330.9,365.9],[293.0,387.6],[151.2,203.9],[147.8,224.7],[73.0,344.3],[108.6,212.2],[300.1,196.3],[76.9,242.5],[127.7,220.5],[347.0,349.7],[88.4,205.7],[364.0,216.6],[344.2,210.1],[117.0,378.2],[336.6,387.6],[204.8,477.0],[108.2,191.3],[128.8,199.5],[209.2,86.5],[86.8,182.4],[93.6,227.1],[82.9,362.6],[185.5,464.8],[223.4,104.0],[306.2,216.4],[117.4,254.8],[219.8,514.5],[204.5,455.1],[241.9,480.5],[247.8,452.0],[183.9,488.4],[201.8,499.5],[312.5,330.5],[341.0,187.4],[314.6,379.7],[224.0,469.5],[335.5,324.9]],"time":[[333.5,561.0],[214.3,515.0],[278.7,570.5],[397.8,561.0],[140.5,561.0],[150.0,515.0],[85.7,505.5],[259.7,515.0],[343.0,505.5],[324.0,524.5],[278.7,515.0],[66.7,524.5],[343.0,524.5],[66.7,505.5],[76.2,561.0],[131.0,515.0],[324.0,505.5],[195.3,515.0],[333.5,469.0],[66.7,459.5],[259.7,459.5],[397.8,469.0],[204.8,469.0],[278.7,459.5],[259.7,478.5],[278.7,478.5],[85.7,459.5],[66.7,478.5],[140.5,423.0],[66.7,413.5],[324.0,423.0],[85.7,413.5],[66.7,432.5],[269.2,423.0],[76.2,386.5],[324.0,386.5],[343.0,386.5],[140.5,386.5],[269.2,386.5],[204.8,386.5],[66.7,340.5],[85.7,340.5],[397.8,350.0],[66.7,359.5],[85.7,359.5],[140.5,313.5],[204.8,313.5],[397.8,313.5],[333.5,286.5],[76.2,286.5],[204.8,286.5],[195.3,259.5],[214.3,259.5],[204.8,206.5],[204.8,179.5],[204.8,126.5],[259.7,551.5],[343.0,423.0],[278.7,551.5],[204.8,423.0],[259.7,570.5]],"ghost":[],"labels":[{"x":99.4,"y":131.2,"size":16.5,"lines":["Social Norms"],"w":111,"anchor":"middle"},{"x":83.5,"y":441.7,"size":14.7,"lines":["Honesty &","Behavioral Ethics"],"w":140,"anchor":"middle"},{"x":215.4,"y":563.2,"size":16.5,"lines":["Corruption, Terrorism","& Migration"],"w":194,"anchor":"middle"},{"x":334.5,"y":509.7,"size":16.5,"lines":["Polarization &","Intergroup Conflict"],"w":176,"anchor":"middle"},{"x":344.0,"y":108.0,"size":16.5,"lines":["Nudging &","Behavior Change"],"w":139,"anchor":"middle"},{"x":215.2,"y":21.9,"size":13.9,"lines":["Meta-science","& Replication"],"w":101,"anchor":"middle"}],"halos":[{"x":99.4,"y":206.2,"r":67.0},{"x":83.5,"y":376.2,"r":48.8},{"x":215.4,"y":484.0,"r":60.7},{"x":334.5,"y":370.4,"r":60.7},{"x":344.0,"y":194.0,"r":59.0},{"x":215.2,"y":89.4,"r":43.5}],"axis":{"tall":true,"left":44,"top":113,"colw":64.3,"y0":2013,"y1":2026,"names":[["Social Norms"],["Honesty &","Behavioral Ethics"],["Corruption,","Terrorism &","Migration"],["Polarization &","Intergroup","Conflict"],["Nudging &","Behavior Change"],["Meta-science &","Replication"]],"fs":12.5,"off":[0,49,0,49,0,49],"years":[[2013,126.5],[2014,153.0],[2015,179.5],[2016,206.5],[2017,233.0],[2018,259.5],[2019,286.5],[2020,313.5],[2021,350.0],[2022,386.5],[2023,423.0],[2024,469.0],[2025,515.0],[2026,561.0]]}}},"themes":[{"id":"social-norms","name":"Social Norms","color":"#c9a0dc"},{"id":"honesty-behavioral-ethics","name":"Honesty & Behavioral Ethics","color":"#7ee787"},{"id":"corruption-terrorism-migration","name":"Corruption, Terrorism & Migration","color":"#ffa657"},{"id":"polarization-intergroup-conflict","name":"Polarization & Intergroup Conflict","color":"#ff6b6b"},{"id":"nudging-behavior-change","name":"Nudging & Behavior Change","color":"#79c0ff"},{"id":"meta-science-replication","name":"Meta-science & Replication","color":"#f778ba"}],"papers":[{"t":"Promoting Safe Opioid Disposal: Experimental Evidence on Behavioral Messaging with Financial Incentives","h":"","a":["Eugen Dimant","M. Toma","R. Burnett","P. Debroy","J. Liu","E. Safran","U. Saya","B. Schultz"],"v":"Health Economics","y":"2026","w":false,"u":"https://drive.google.com/file/d/10gk74zTFYebExSJuHwrvfaYsIuVc14r7/view","s":"","ab":"We conduct a large-scale randomized controlled trial testing behavioral interventions to promote safe disposal of unused prescription opioids. Pharmacies delivered interventions including social norm messaging and reminders to patients, and we measured disposal rates and retention of unused medications. Our findings inform scalable public health strategies to reduce opioid diversion and accidental overdoses through low-cost behavioral nudges.","f":"","th":4,"sl":"#paper-1"},{"t":"Aid and Exodus: U.S. Military Assistance and Refugee Flows to the United States","h":"","a":["Eugen Dimant","T. Krieger","D. Meierrieks","L. Renner"],"v":"Under Review","y":"2025","w":true,"u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5414817","s":"","ab":"We examine the relationship between U.S. military assistance to foreign countries and subsequent refugee flows to the United States using panel data from 1975-2020. Our identification strategy exploits variation in aid allocation to isolate causal effects from confounding geopolitical factors. The results reveal that military aid can inadvertently increase displacement, suggesting policymakers should consider migration consequences when designing foreign assistance programs.","f":"","th":2,"sl":"#paper-2"},{"t":"The Language of Polarization: Hate Trumps Cooperation and Generosity Across Political Lines","h":"","a":["Eugen Dimant"],"v":"Under Review","y":"2026","w":true,"u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7034778","s":"","ab":"Is polarized political language mostly \"cheap talk,\" or does it reveal who will impose real costs on political opponents? Across 15 pre-registered experimental variations (N\u22488,600), participants wrote about their feelings toward Donald Trump and then made incentivized decisions with partners whose partisan identity was revealed. I score the writing with a custom dictionary and structured LLM annotations, aggregated into a composite of expressive polarization that captures the intensity and hostility \u2026","f":"","th":3,"sl":"#paper-60"},{"t":"Is This the B.E.S.T. We Can Do? Predicting Experimental Results from Small Pilots and Past Evidence","h":"","a":["Eugen Dimant"],"v":"Work in Progress","y":"2026","w":true,"u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7850261","s":"","ab":"How much can researchers learn from a small pilot experiment about what their main study will find? Because pilots tend to be small, their estimates are noisy. I developed the freely available Behavioral Experiment Simulation Tool (B.E.S.T.), which draws on past experiments to forecast what a later study will find. I calibrate it on 150 experimental papers from 15 leading journals. I then test its forecasts on a separate set \u2026","f":"","th":5,"sl":"#paper-62"},{"t":"Blue Lies","h":"","a":["Eugen Dimant","G. Charness","D. Grieco"],"v":"Under Review","y":"2026","w":true,"u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7113899","s":"","ab":"We introduce the \"blue lies game,\" a sender-receiver interaction where lying benefits both the liar and her ingroup member at the outgroup's expense. Across 9,672 U.S. participants assigned to groups based on either random allocation or political partisanship, 38\u201357% of senders lie. An ingroup truth-telling norm reduces blue lies, but the same norm attributed to the outgroup has no effect or backfires among strong identifiers. Adding the option to remain \u2026","f":"","th":1,"sl":"#paper-61"},{"t":"On the Limits of Moral Surrender to AI","h":"","a":["Eugen Dimant"],"v":"Reject & Resubmit: Journal of Economic Behavior & Organization","y":"2025","w":true,"u":"https://drive.google.com/file/d/1amRG12a6QAkJSub7CwzHBlrjjKI18hz6/view","s":"","ab":"I examine whether people who surrender to AI on cognitive tasks also surrender morally through a preregistered experiment with approximately 600 participants. Participants receive prosocial or antisocial behavioral advice attributed to AI, human sources, or no source, then make decisions across non-strategic allocation, strategic cooperation, and time-pressured deliberation paradigms. AI moral influence is large, directional, and asymmetric: prosocial AI advice substantially raises other-regarding transfers while antisocial AI advice fails to \u2026","f":"","th":1,"sl":"#paper-57"},{"t":"Pluralism Breeds Tolerance","h":"","a":["Eugen Dimant","F. Panizza","E. Kimbrough","A. Vostroknutov"],"v":"Under Review","y":"2025","w":true,"u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4649792","s":"","ab":"We investigate whether exposure to norm pluralism\u2014awareness that others hold diverse normative views\u2014increases tolerance for norm violations. Through incentivized experiments, we show that learning about normative diversity reduces punitive responses and increases acceptance of behavioral variation. These findings suggest that highlighting pluralism rather than consensus may be a more effective strategy for building tolerant societies.","f":"","th":0,"sl":"#paper-3"},{"t":"The Price of Identity: Overoptimism and Congruence Concerns","h":"","a":["Eugen Dimant","K. Donkor","L. G\u00f6tte","M. M\u00fcller","M. Kurschilgen"],"v":"Revise & Resubmit: American Economic Journal: Applied Economics","y":"2025","w":true,"u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4670092","s":"","ab":"We study how identity-based group membership interacts with economic incentives in shaping cooperation and competition in social dilemmas. Using lab experiments with real and minimal group paradigms, we test whether monetary incentives can overcome or amplify identity-driven biases. Our results inform organizational design and policy interventions aimed at promoting cooperation across identity divides.","f":"","th":3,"sl":"#paper-4"},{"t":"Making Information Stick: Goal Setting and Attention","h":"","a":["Eugen Dimant","A. Guido","R. Romaniuc","K. Boun My","D. Dubois","M. Chessa","D. Fares","X. Gassmann","et al."],"v":"Under Review","y":"2025","w":true,"u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4989494","s":"","ab":"We investigate how goal-setting interventions affect attention allocation and information retention in decision-making contexts through a multi-site experiment. Our design tests whether explicit goals help people focus on relevant information and remember it better when making subsequent choices. The findings provide actionable insights for designing more effective information campaigns and educational interventions.","f":"","th":4,"sl":"#paper-5"},{"t":"Do Planning Prompts Suggesting a Default Plan Increase Follow-through? Two, 1-million-person Field Experiments","h":"Do Planning Prompts Suggesting a Default Plan Increase\u2026","a":["Eugen Dimant","A. Duckworth","K. Milkman","BCFG Collective"],"v":"Revise & Resubmit: Journal of Consumer Research","y":"2025","w":true,"u":"","s":"","ab":"We conduct two massive field experiments (N>1 million each) testing whether planning prompts with suggested default plans improve follow-through on intended actions compared to open-ended planning prompts. The studies span diverse behavioral domains to assess generalizability of planning interventions. Our findings have direct implications for designing scalable behavioral interventions in public health and education.","f":"","th":4,"sl":"#paper-6"},{"t":"Divided We Act: The Role of Social Sanctions in a Polarized World","h":"","a":["Eugen Dimant","M. Gelfand","A. Hochleitner","S. Sonderegger"],"v":"Under Review","y":"2025","w":true,"u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5636792","s":"","ab":"We examine how political polarization affects the willingness to impose and receive social sanctions for norm violations across partisan lines. Using incentivized experiments, we measure whether people sanction norm violators differently based on shared versus opposing political identity. The research reveals how polarization undermines informal enforcement mechanisms that sustain cooperation in society.","f":"","th":3,"sl":"#paper-7"},{"t":"Becoming Friends or Foes? How Competitive Environments Shape Altruistic Preferences","h":"","a":["Eugen Dimant","A. Cao","K. Hyndman","N. Yang"],"v":"Work in Progress","y":"2025","w":true,"u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3326107","s":"","ab":"We study how exposure to competitive versus cooperative environments shapes subsequent prosocial preferences toward former competitors or collaborators. Through multi-stage experiments, we track how initial competitive interactions influence later altruistic behavior even when competition has ended. Our findings inform workplace design and educational settings where competition may have lasting effects on social cohesion.","f":"","th":0,"sl":"#paper-8"},{"t":"A National Megastudy Shows That Email Nudges to Elementary School Teachers Boost Student Math Achievement","h":"A National Megastudy Shows That Email Nudges to\u2026","a":["Eugen Dimant","A. Duckworth","A. Ko","K. Milkman","J. Kay","et al."],"v":"Proceedings of the National Academy of Sciences (PNAS)","y":"2025","w":false,"u":"https://drive.google.com/file/d/1b5fPBMT2eOilEqVr1pFjf6_Ytp6NENCx/view","s":"","ab":"We conduct a megastudy testing 52 different email nudge interventions with over 19,000 U.S. elementary school teachers to improve student math outcomes. The low-cost behavioral interventions include growth mindset messaging, goal-setting prompts, and social norm information delivered via weekly emails. Several nudges significantly boost student math achievement, demonstrating that scalable teacher-focused interventions can improve educational outcomes.","f":"","th":4,"sl":"#paper-9"},{"t":"Experimental Methods: Eliciting and Measuring Social Norms","h":"","a":["Eugen Dimant","G. Charness","U. Gneezy","E. Krupka"],"v":"Journal of Economic Behavior & Organization","y":"2025","w":false,"u":"https://drive.google.com/file/d/1CNBQk56U7WSVGSKSwGo9Ws-OPTK6sy3L/view","s":"","ab":"We provide a comprehensive methodological guide for researchers seeking to elicit and measure social norms in experimental settings. The paper compares different elicitation techniques including the Krupka-Weber coordination game, vignette methods, and incentivized belief elicitation. Our framework helps researchers choose appropriate methods based on their research questions and offers best practices for norm measurement.","f":"","th":0,"sl":"#paper-10"},{"t":"The 'I' in Egalitarianism: Hadza Hunter-Gatherers Are Averse to Inequality Primarily when Personally Unfavourable","h":"","a":["Eugen Dimant","K. Smith","D. Stibbard-Hawkes","I. Mabulla","C. Bicchieri","C. Apicella"],"v":"Proceedings of the National Academy of Sciences (PNAS) Nexus","y":"2026","w":false,"u":"https://drive.google.com/file/d/1j9UHzrvyjR2pvKOC56EGZ5EvkiqMODVp/view","s":"","ab":"We study inequality aversion among the Hadza, one of the last remaining hunter-gatherer populations, using economic games adapted for cross-cultural research. Contrary to assumptions about egalitarian societies, we find that Hadza individuals primarily reject inequality when it disadvantages them personally rather than from abstract fairness concerns. These findings challenge universal theories of fairness and highlight the importance of self-interest even in egalitarian contexts.","f":"","th":0,"sl":"#paper-11"},{"t":"The Science of Honesty: A Review and Research Agenda","h":"","a":["Eugen Dimant","S. Shalvi","E. Levine","I. Thielmann","et al."],"v":"Advances in Experimental Social Psychology","y":"2025","w":false,"u":"https://drive.google.com/file/d/1aG9KVUHWwHAS9laY0DfN5v3PJ4_QXKle/view","s":"","ab":"We provide a comprehensive review synthesizing decades of psychological research on honest and dishonest behavior, from individual determinants to contextual factors. The chapter covers measurement approaches, theoretical frameworks, and identifies key open questions in honesty research. Our research agenda outlines promising directions for understanding when and why people choose to be honest or deceive others.","f":"","th":1,"sl":"#paper-12"},{"t":"Norm-Nudging: Harnessing Social Expectations for Behavior Change","h":"","a":["Eugen Dimant","C. Bicchieri"],"v":"Elgar Encyclopedia of Behavioural and Experimental Economics","y":"2025","w":false,"u":"https://drive.google.com/file/d/1SnQjjADt01u_JYPE2at-Vc7X0Zwf5rJF/view","s":"","ab":"We synthesize the theory and evidence on norm-nudging\u2014interventions that leverage social expectations to promote behavior change without restricting choice. The entry explains how empirical and normative expectations combine to influence behavior and when norm-based interventions succeed or backfire. Our framework provides practitioners with guidelines for designing effective norm-nudges in policy contexts from public health to environmental conservation.","f":"","th":4,"sl":"#paper-13"},{"t":"Match Fixing and Sports Betting in Football: Empirical Evidence from the German Bundesliga","h":"","a":["Eugen Dimant","C. Deutscher","B. Humphreys","A. Nowak"],"v":"Public Finance Review","y":"2025","w":false,"u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2912890","s":"","ab":"We analyze over a decade of German Bundesliga football matches to detect statistical anomalies consistent with match-fixing linked to sports betting markets. We use betting odds and match outcomes to identify suspicious patterns that deviate from expected results based on team quality. Our methodology provides regulators with tools for detecting potential corruption and informs policies to protect sports integrity.","f":"","th":2,"sl":"#paper-14"},{"t":"A Synthesis of Evidence for Policy from Behavioural Science During COVID-19","h":"A Synthesis of Evidence for Policy from Behavioural\u2026","a":["Eugen Dimant","K. Ruggeri","F. Stock","S. Haslam","et al."],"v":"Nature","y":"2024","w":false,"u":"https://drive.google.com/file/d/1sHiKmZmDvhquJPM27u_XzcT3_9c3mJ23/view","s":"","ab":"We synthesize behavioral science evidence from the COVID-19 pandemic across 747 studies to identify which interventions effectively promoted protective behaviors like vaccination, masking, and distancing. The analysis reveals that interventions leveraging social norms, trusted messengers, and removing barriers consistently outperformed purely informational approaches. These lessons provide an evidence base for rapid behavioral response to future public health emergencies.","f":"","th":4,"sl":"#paper-15"},{"t":"Strategic Behavior with Tight, Loose, and Polarized Norms","h":"","a":["Eugen Dimant","M. Gelfand","A. Hochleitner","S. Sonderegger"],"v":"Management Science","y":"2024","w":false,"u":"https://drive.google.com/file/d/1N_ugrMwPomlefoFRgILd9vSqW33TzkvZ/view","s":"","ab":"We develop theory and experiments to study how norm tightness (consensus about what's appropriate), looseness (tolerance for deviation), and polarization (disagreement) affect strategic behavior in coordination and cooperation games. Our novel experimental paradigm induces different norm environments and measures their causal effects on behavior. The findings show that norm polarization creates coordination failures even when cooperation would benefit everyone, with implications for managing diverse teams.","f":"","th":0,"sl":"#paper-16"},{"t":"Hate Trumps Love: The Impact of Political Polarization on Social Preferences","h":"","a":["Eugen Dimant"],"v":"Management Science","y":"2024","w":false,"u":"https://drive.google.com/file/d/15aVL3kOh-A6L0XJbgJblNEazKpsypdUC/view","s":"","ab":"Through 15 pre-registered experiments with over 8,600 participants, I examine how political polarization affects altruism, cooperation, and willingness to harm others across partisan lines. The key finding is that outgroup-hate (punishing political opponents) dominates ingroup-love (favoring allies) in driving behavioral polarization. Standard behavioral interventions like defaults and norm-nudges improve prosociality overall but fail to close the partisan gap, suggesting polarization requires targeted interventions.","f":"","th":3,"sl":"#paper-17"},{"t":"Reproducibility in Management Science","h":"","a":["Eugen Dimant","M. Fi\u0161ar","B. Greiner","C. Huber","E. Katok","A. Ozkes","et al."],"v":"Management Science","y":"2024","w":false,"u":"https://doi.org/10.1287/mnsc.2023.03556","s":"","ab":"We conduct a large-scale replication project assessing whether experimental results published in Management Science can be reproduced by independent research teams. Following pre-registered protocols, multiple labs attempt to replicate key findings from influential papers. The results inform best practices for experimental economics and highlight the importance of transparency and pre-registration for scientific credibility.","f":"","th":5,"sl":"#paper-18"},{"t":"Paying Them to Hate US: The Effect of U.S. Military Aid on Anti-American Terrorism, 1968-2018","h":"","a":["Eugen Dimant","T. Krieger","D. Meierrieks"],"v":"The Economic Journal","y":"2024","w":false,"u":"https://drive.google.com/file/d/1YHvdv6fOfoQUbydwCObyPQAIQ-qjM_0C/view","s":"","ab":"We analyze 50 years of data to test whether U.S. military aid to foreign countries increases anti-American terrorism originating from those recipient nations. We employ instrumental variable strategies to address endogeneity and isolate causal effects from confounding factors. The findings provide robust evidence that military assistance fuels grievance-based terrorism against the United States, suggesting that foreign policy decisions about military aid should account for potential blowback effects on U.S. security.","f":"","th":2,"sl":"#paper-19"},{"t":"Measuring Norm Pluralism and Perceived Polarization in U.S. Politics","h":"Measuring Norm Pluralism and Perceived Polarization in\u2026","a":["Eugen Dimant","F. Panizza","E. Kimbrough","A. Vostroknutov"],"v":"Proceedings of the National Academy of Sciences (PNAS) Nexus","y":"2024","w":false,"u":"https://drive.google.com/file/d/1-t7OuZUAh0CHNVcRpBzYVVIk8KU-Zurp/view","s":"","ab":"We develop and validate new measures of norm pluralism (actual diversity in normative beliefs) and perceived polarization (beliefs about how divided others are) using large U.S. samples. Our approach distinguishes between real disagreement and exaggerated perceptions of division, which often diverge substantially. The measures reveal that Americans overestimate polarization on many issues, suggesting interventions correcting misperceptions could reduce intergroup conflict.","f":"","th":3,"sl":"#paper-20"},{"t":"Unraveling Polarization: Insights into Individual and Collective Dynamics","h":"","a":["Eugen Dimant","K. Kish Bar-On","Y. Lelkes","D. Rand"],"v":"Proceedings of the National Academy of Sciences (PNAS) Nexus","y":"2024","w":false,"u":"https://drive.google.com/file/d/13hRDYbCGYZkBynmfeeWEPKTJshS9HP7O/view","s":"","ab":"We provide an integrative framework for understanding political polarization that bridges individual psychology, social dynamics, and institutional factors. The paper synthesizes insights from psychology, economics, and political science to distinguish affective polarization (emotional dislike) from ideological polarization (policy disagreement). Our framework identifies intervention points at each level and offers guidance for researchers and practitioners working to reduce destructive polarization.","f":"","th":3,"sl":"#paper-21"},{"t":"Polarization in Multidisciplinary Perspective","h":"","a":["Eugen Dimant","E. Kimbrough"],"v":"Proceedings of the National Academy of Sciences (PNAS) Nexus","y":"2024","w":false,"u":"https://drive.google.com/file/d/1jmNLb6ddDDE25_6zG19HjiFGnoDMMokO/view","s":"","ab":"As editors of a special issue on polarization, we synthesize contributions from economics, psychology, political science, and sociology to map the current state of polarization research. The introduction highlights how different disciplines define, measure, and explain polarization, identifying points of convergence and divergence. We outline a research agenda for building integrative theories that can inform interventions to address societal division.","f":"","th":3,"sl":"#paper-22"},{"t":"Motivated Information Acquisition and Social Norm Formation","h":"","a":["Eugen Dimant","F. Galeotti","M. Villeval"],"v":"European Economic Review","y":"2024","w":false,"u":"https://drive.google.com/file/d/1ZsKCqS5vjcYX6ylksCtAA2j2UfAW6PE9/view","s":"","ab":"We demonstrate that people strategically acquire information about social norms to justify self-interested behavior while maintaining a positive moral self-image. In experiments where participants can choose whether to learn about others' behavior before making ethical decisions, information acquisition is biased toward learning permissive norms. These findings reveal how motivated cognition shapes norm perceptions and has implications for designing transparent information environments.","f":"","th":0,"sl":"#paper-23"},{"t":"Social Norms: Enforcement, Breakdown & Polarization","h":"","a":["Eugen Dimant","L. Balafoutas","S. G\u00e4chter","E. Krupka"],"v":"European Economic Review","y":"2024","w":false,"u":"https://doi.org/10.1016/j.euroecorev.2024.104885","s":"","ab":"As editors of a special issue, we introduce cutting-edge research on how social norms are enforced, why they break down, and how norm polarization affects economic behavior. The collection brings together theoretical and experimental work examining informal enforcement mechanisms, norm erosion dynamics, and the consequences of normative disagreement. We identify key research frontiers at the intersection of norms and polarization for future investigation.","f":"","th":0,"sl":"#paper-24"},{"t":"Competition and Moral Behavior: A Meta-Analysis of 45 Crowd-Sourced Experimental Designs","h":"","a":["Eugen Dimant","C. Huber","A. Dreber","J. Huber","et al."],"v":"Proceedings of the National Academy of Sciences (PNAS)","y":"2023","w":false,"u":"https://drive.google.com/file/d/1YSrvHciP3zGp1-nm3KBRbr9ylxeejREy/view","s":"","ab":"We conduct a meta-analysis of 45 different experimental designs testing whether competitive environments lead to more unethical behavior, with over 18,000 participants across research teams worldwide. The crowd-sourced approach allows us to estimate effects across diverse operationalizations of competition and morality. We find that competition has a small but significant negative effect on ethical conduct, with important heterogeneity across contexts and populations.","f":"","th":1,"sl":"#paper-25"},{"t":"It's Not a Lie If You Believe the Norm Does Not Apply: Conditional Norm-Following and Belief Distortion","h":"","a":["Eugen Dimant","C. Bicchieri","S. Sonderegger"],"v":"Games and Economic Behavior","y":"2023","w":false,"u":"https://drive.google.com/file/d/1YxNfVuI_yArjgmCLJKmsWSuC1Q-_z034/view","s":"","ab":"We show that people distort their beliefs about whether honesty norms apply to justify self-interested dishonesty while maintaining a self-image as norm followers. Through experiments manipulating norm ambiguity, we demonstrate that individuals exploit situational uncertainty to convince themselves that lying is acceptable when it benefits them. This mechanism explains how people can behave unethically without experiencing guilt or cognitive dissonance.","f":"","th":0,"sl":"#paper-26"},{"t":"Social Norms and Behavior Change: The Interdisciplinary Research Frontier","h":"","a":["Eugen Dimant","C. Bicchieri","M. Gelfand","S. Sonderegger"],"v":"Journal of Economic Behavior & Organization","y":"2023","w":false,"u":"https://drive.google.com/file/d/1t3WsxAQpCpcAyt0kSHkgHgpRZjbmd4Fu/view","s":"","ab":"We introduce a special issue bringing together economists, psychologists, and sociologists studying how social norms form, persist, and can be changed to promote beneficial behaviors. The collection showcases innovative methods for measuring norms, testing interventions, and understanding the micro-foundations of norm dynamics. Our synthesis identifies cross-disciplinary insights and outlines priorities for building a unified science of norm-based behavior change.","f":"","th":4,"sl":"#paper-27"},{"t":"Nudging Enforcers: How Norm Perceptions and Motives for Lying Shape Sanctions","h":"","a":["Eugen Dimant","T. Gesche"],"v":"Proceedings of the National Academy of Sciences (PNAS) Nexus","y":"2023","w":false,"u":"https://drive.google.com/file/d/1L_4s_P2eNMlsx-5X-j8EsMIDIy3CVBIm/view","s":"","ab":"We investigate how providing third-party enforcers with information about social norms and perpetrators' motives affects punishment decisions for dishonesty. Experiments show that enforcers punish less when informed that dishonesty is common (descriptive norm) or when lies were motivated by altruism rather than greed. These findings have implications for designing criminal justice systems and organizational disciplinary processes that account for context.","f":"","th":0,"sl":"#paper-28"},{"t":"Beyond Average: A Method for Measuring the Tightness, Looseness, and Polarization of Social Norms","h":"","a":["Eugen Dimant"],"v":"Economics Letters","y":"2023","w":false,"u":"https://drive.google.com/drive/u/0/folders/1PoqgVvW3Go0SeK9G-UOoBqpjvG6DIByT","s":"","ab":"I develop a method for measuring not just average normative beliefs but also their distributional properties: tightness (consensus), looseness (tolerance for deviation), and polarization (bimodal disagreement). Using data from norm elicitation studies, I demonstrate how these measures capture distinct dimensions of normative environments that average measures miss. The approach enables researchers to test theories about how norm distributions affect compliance and coordination.","f":"","th":0,"sl":"#paper-29"},{"t":"Beyond Belief: How Social Engagement Motives Influence the Spread of Conspiracy Theories","h":"","a":["Eugen Dimant","B. Ren","M. Schweitzer"],"v":"Journal of Experimental Social Psychology","y":"2023","w":false,"u":"https://drive.google.com/file/d/1t8FUvtElykVdrc_ducEe46rH9Ota9pQC/view","s":"","ab":"We show that people share conspiracy theories not primarily because they believe them but because sharing serves social functions like signaling group loyalty, entertaining others, and expressing identity. Across experiments, sharing intentions are driven more by social engagement motives than belief accuracy, especially for politically charged conspiracies. These findings suggest fact-checking alone is insufficient\u2014reducing conspiracy spread requires addressing underlying social motivations.","f":"","th":3,"sl":"#paper-30"},{"t":"Social Proximity and the Erosion of Norm Compliance","h":"","a":["Eugen Dimant","C. Bicchieri","S. G\u00e4chter","D. Nosenzo"],"v":"Games and Economic Behavior","y":"2022","w":false,"u":"https://drive.google.com/file/d/14rF-R8gkZQk9PpYxfztuAZI80ZuFpi-_/view","s":"","ab":"We study how social proximity affects norm contagion using dynamic experiments where participants observe peers' prosocial behavior over time. Without social proximity, norm compliance erodes rapidly because people copy violations but ignore compliant behavior\u2014an asymmetric contagion effect. With social proximity (shared group identity), people follow both good and bad examples, halting erosion and suggesting that fostering social connections can sustain cooperative norms.","f":"","th":0,"sl":"#paper-31"},{"t":"Persuading Republicans and Democrats to Comply with Mask Wearing: An Intervention Tournament","h":"","a":["Eugen Dimant","M. Gelfand","R. Li","E. Stamkou","et al."],"v":"Journal of Experimental Social Psychology","y":"2022","w":false,"u":"https://drive.google.com/file/d/18Cn35day_7MZLj7aGq6iEEtWtugBK69T/view","s":"","ab":"We conduct an intervention tournament testing multiple messaging strategies to increase mask-wearing compliance among both Republicans and Democrats during COVID-19. Different messages emphasized patriotism, personal freedom, social responsibility, or in-group norms. The results reveal the difficulty of finding universally effective messages across partisan groups, with most interventions failing to move Republican attitudes despite strong baseline partisan differences.","f":"","th":4,"sl":"#paper-32"},{"t":"Politicizing Mask-Wearing: Predicting the Success of Behavioral Interventions Among Republicans and Democrats","h":"","a":["Eugen Dimant","E. Clemente","D. Pieper","A. Dreber","M. Gelfand"],"v":"Nature: Scientific Reports","y":"2022","w":false,"u":"https://drive.google.com/file/d/1L4xDXjuRE3dW7QsqQcKdvDqIjp6DBs77/view","s":"","ab":"We examine how political identity mediates the effectiveness of different behavioral interventions promoting mask-wearing during the pandemic. Testing norm-based, health-focused, and autonomy-preserving messages, we find substantial partisan asymmetries in responsiveness. Republicans perceive lower COVID threat and respond differently to interventions than Democrats, demonstrating how politicization of health behaviors limits the reach of standard behavioral tools.","f":"","th":4,"sl":"#paper-33"},{"t":"Meta-Nudging Honesty: Past, Present, and Future of the Research Frontier","h":"","a":["Eugen Dimant","S. Shalvi"],"v":"Current Opinion in Psychology","y":"2022","w":false,"u":"https://drive.google.com/file/d/1C7aeGsZ5kLI0ZsTOKVs0P_GbO5tJFWrs/view","s":"","ab":"We review the state of research on behavioral interventions designed to promote honest behavior, synthesizing what works, what doesn't, and why. The paper covers honesty pledges, moral reminders, observability manipulations, and norm-based nudges, identifying boundary conditions for effectiveness. Our framework guides practitioners in selecting appropriate interventions and researchers in advancing the science of ethical behavior promotion.","f":"","th":1,"sl":"#paper-34"},{"t":"Authoritarian Leaders Share Conspiracy Theories to Attack Opponents, Galvanize Followers, Shift Blame, and Undermine Democratic Institutions","h":"Authoritarian Leaders Share Conspiracy Theories to Attack\u2026","a":["Eugen Dimant","B. Ren","A. Carton","M. Schweitzer"],"v":"Current Opinion in Psychology","y":"2022","w":false,"u":"https://drive.google.com/file/d/1YEIMRLz2jg0fQw_UDp13d9fWKB6490eC/view","s":"","ab":"We analyze how authoritarian leaders strategically deploy conspiracy theories as political tools rather than genuine beliefs. Drawing on political psychology and historical examples, we identify four functions: attacking opponents, mobilizing supporters, deflecting blame, and undermining institutional trust. Understanding these instrumental uses helps explain conspiracy spread and informs strategies to protect democratic discourse from manipulation.","f":"","th":3,"sl":"#paper-35"},{"t":"Understanding Cross-Cultural Differences in Peer Reporting Practices: Evidence from Tax Evasion Games in Moldova and France","h":"Understanding Cross-Cultural Differences in Peer\u2026","a":["Eugen Dimant","R. Romaniuc","D. Dubois","A. Lupusor","V. Prohnitchi"],"v":"Public Choice","y":"2022","w":false,"u":"https://drive.google.com/file/d/1t0PzQKhzkTUe5kVcDdOQnf5yNgv1fvJ9/view","s":"","ab":"We compare whistleblowing behavior in tax evasion contexts between Moldova and France using identical experimental protocols to isolate cultural factors. Moldovans report tax cheaters less frequently than French participants despite similar detection rates, reflecting different norms around peer reporting. The findings highlight how cultural context shapes the effectiveness of reporting-based enforcement mechanisms and inform cross-national policy design.","f":"","th":2,"sl":"#paper-36"},{"t":"Deviant or Wrong? The Effects of Norm Information on the Efficacy of Punishment","h":"","a":["Eugen Dimant","C. Bicchieri","E. Xiao"],"v":"Journal of Economic Behavior & Organization","y":"2021","w":false,"u":"https://drive.google.com/file/d/12fmAUHenvKiqVKuoYwr4UO_L70YlG_mv/view","s":"","ab":"We test whether framing norm violations as statistically deviant (unusual) versus morally wrong affects punishment behavior and its perceived legitimacy. Experiments show that 'deviant' framing leads to harsher punishment than 'wrong' framing, even for identical violations, because deviants are seen as more threatening to social order. These findings inform how institutions should communicate about misconduct to achieve desired enforcement outcomes.","f":"","th":0,"sl":"#paper-37"},{"t":"Observability and Social Image: On the Robustness and Fragility of Reciprocity","h":"","a":["Eugen Dimant","G. Bolton","U. Schmidt"],"v":"Journal of Economic Behavior & Organization","y":"2021","w":false,"u":"https://drive.google.com/file/d/1RCUgxQVsQm-C-vaBNbLUfWFneRkDogNB/view","s":"","ab":"We investigate how observation by others affects reciprocal behavior, testing whether public scrutiny enhances or undermines the motivation to reciprocate kindness or unkindness. Our experiments reveal context-dependent effects: observation increases positive reciprocity when reputation benefits are salient but can crowd out intrinsic reciprocal motives in other settings. The findings have implications for designing institutions that rely on reciprocity to sustain cooperation.","f":"","th":0,"sl":"#paper-38"},{"t":"A Creative Destruction Approach to Replication: Implicit Work and Sex Morality Across Cultures","h":"","a":["Eugen Dimant","W. Tierney","J. Hardy","et al."],"v":"Journal of Experimental Social Psychology","y":"2021","w":false,"u":"https://doi.org/10.1016/j.jesp.2020.104060","s":"","ab":"We demonstrate a 'creative destruction' approach to replication that simultaneously tests original findings and competing theoretical predictions across multiple cultures. Focusing on implicit associations between work/sex and morality, international teams attempt replications while proposing alternative hypotheses. The methodology advances replication science by turning replications into generative theory-testing exercises rather than simple pass/fail verdicts.","f":"","th":5,"sl":"#paper-39"},{"t":"Efficient Institutions and Effective Deterrence: On Timing and Uncertainty of Formal Sanctions","h":"","a":["Eugen Dimant","J. Buckenmaier","A. Posten","U. Schmidt"],"v":"Journal of Risk and Uncertainty","y":"2021","w":false,"u":"https://drive.google.com/file/d/1Mp0ugvj-tCQ6Scqxyj8vsrquoaqDtECM/view","s":"","ab":"We study how the timing (immediate vs. delayed) and uncertainty of formal punishment affect its deterrent power against unethical behavior. Experiments reveal that immediate certain punishment deters most effectively, but uncertain punishment can be efficient by reducing enforcement costs while maintaining deterrence. The findings provide guidance for designing sanction regimes that balance effectiveness with resource constraints.","f":"","th":0,"sl":"#paper-40"},{"t":"The Experience is (Not) Everything: Sequential Outcomes and Social Decision-Making","h":"","a":["Eugen Dimant","J. Buckenmaier"],"v":"Economics Letters","y":"2021","w":false,"u":"https://drive.google.com/file/d/1lm0mgy4Cr6biIDASDbvkwRgcaBxluaxu/view","s":"","ab":"We examine how the sequence of positive and negative experiences in social interactions affects subsequent prosocial behavior toward the same and different partners. Our findings show that recent experiences disproportionately influence current choices\u2014a recency effect in social decision-making. The results inform understanding of how relationship histories shape ongoing cooperation and trust.","f":"","th":0,"sl":"#paper-41"},{"t":"Requiem for a Nudge: Framing Effects in Nudging Honesty","h":"","a":["Eugen Dimant","G. van Kleef","S. Shalvi"],"v":"Journal of Economic Behavior & Organization","y":"2020","w":false,"u":"https://drive.google.com/file/d/1hSaCg6ZVPofoa7phBDBgX9OryAqPItQM/view","s":"","ab":"We test whether honesty nudges work and find that their effectiveness depends critically on how they are framed\u2014some framings even backfire and increase dishonesty. Experiments comparing different nudge formats reveal that highlighting high dishonesty rates (descriptive norms) can license cheating rather than deter it. The findings caution practitioners against assuming nudges will work universally and emphasize the importance of pilot testing.","f":"","th":1,"sl":"#paper-42"},{"t":"Effects of Institutional History and Leniency on Collusive Corruption and Tax Evasion","h":"Effects of Institutional History and Leniency on\u2026","a":["Eugen Dimant","J. Buckenmaier","L. Mittone"],"v":"Journal of Economic Behavior & Organization","y":"2020","w":false,"u":"https://drive.google.com/file/d/1lJJA1a7B31DhJrQ1EMftBBX62eljXEZS/view","s":"","ab":"We study how a society's institutional history of corruption and the availability of leniency programs affect collusive behavior and tax evasion using laboratory experiments. Participants exposed to historically corrupt institutions continue evading even after reforms, showing persistence effects. Leniency programs that forgive confessors can break corruption equilibria, informing anti-corruption policy design in transitional contexts.","f":"","th":2,"sl":"#paper-43"},{"t":"Creative Destruction in Science","h":"","a":["Eugen Dimant","W. Tierney","J. Hardy","et al."],"v":"Organizational Behavior and Human Decision Processes","y":"2020","w":false,"u":"https://doi.org/10.1016/j.obhdp.2020.09.004","s":"","ab":"We propose and demonstrate a new approach to replication that harnesses theoretical disagreement productively by having multiple teams simultaneously test original hypotheses alongside competing alternatives. Applied to classic findings in organizational behavior, the method generates new knowledge even when replications fail. The creative destruction framework transforms replication from a verification exercise into a catalyst for theoretical progress.","f":"","th":5,"sl":"#paper-44"},{"t":"Nudging with Care: The Risks and Benefits of Social Information","h":"","a":["Eugen Dimant","C. Bicchieri"],"v":"Public Choice","y":"2019","w":false,"u":"https://drive.google.com/file/d/1L_4s_P2eNMlsx-5X-j8EsMIDIy3CVBIm/view","s":"","ab":"We provide a comprehensive framework analyzing when social information nudges\u2014messages about what others do or approve\u2014promote versus undermine desirable behavior. Drawing on social norms theory, we identify conditions under which norm-based nudges backfire, such as when they reveal undesirable behavior is common. The paper offers practitioners a decision framework for deploying social information interventions responsibly in policy contexts.","f":"","th":4,"sl":"#paper-45"},{"t":"Contagion of Pro- and Anti-Social Behavior Among Peers and the Role of Social Proximity","h":"Contagion of Pro- and Anti-Social Behavior Among Peers\u2026","a":["Eugen Dimant"],"v":"Journal of Economic Psychology","y":"2019","w":false,"u":"https://drive.google.com/file/d/1K3irvHbjNidhGDtUmQJ_ayTyll7Pz3sJ/view","s":"","ab":"I demonstrate that both prosocial and antisocial behaviors spread contagiously among peers, and that social proximity (shared identity) amplifies this contagion. Laboratory experiments show that observing generous or selfish behavior by group members shifts subsequent behavior in the same direction. The findings reveal behavioral contagion as a key mechanism in norm dynamics with implications for organizational culture and community interventions.","f":"","th":0,"sl":"#paper-46"},{"t":"The Economics of Doping in Sports\u2014A Special Case of Corruption","h":"","a":["Eugen Dimant","C. Deutscher"],"v":"The SAGE Handbook of Sports Economics","y":"2019","w":false,"u":"http://papers.ssrn.com/sol3/papers.cfm?abstract_id=2546029","s":"","ab":"We analyze doping in sports as a special case of corruption, applying economic frameworks of cheating, detection, and deterrence to understand why athletes dope despite risks. The chapter examines incentive structures, testing regimes, and penalties to explain persistent doping across sports. Our economic lens suggests policy reforms including improved detection technology and restructured incentives to reduce the competitive pressure to dope.","f":"","th":2,"sl":"#paper-47"},{"t":"Causes and Effects of Corruption: What Has Past Decade's Empirical Research Taught Us? A Survey","h":"","a":["Eugen Dimant","G. Tosato"],"v":"Journal of Economic Surveys","y":"2018","w":false,"u":"https://drive.google.com/file/d/1Xddf2dLrMz-bnI5kPwqU0GfpDMrR15Lg/view","s":"","ab":"We provide a comprehensive survey of empirical research on corruption's causes (institutions, culture, economic conditions) and consequences (growth, investment, inequality, migration). Synthesizing a decade of studies, we contrast newer findings with earlier conclusions and identify where the evidence has evolved. The survey serves as a reference for researchers and informs evidence-based anti-corruption policy design.","f":"","th":2,"sl":"#paper-48"},{"t":"Causes and Effects of Corruption: New Developments in Empirical Research","h":"","a":["Eugen Dimant","S. Dabbous"],"v":"Handbook on the Geographies of Corruption (Edward Elgar)","y":"2018","w":false,"u":"https://www.elgaronline.com/edcollchap/edcoll/9781786434746/9781786434746.00007.xml","s":"","ab":"We open the Handbook on the Geographies of Corruption with a chapter tracing corruption as a deeply engrained feature of human societies, from ancient Egypt, Greece, and Rome to the present day across diverse economic systems and religious institutions. We review newer empirical developments on the multifaceted causes of corruption operating at the micro-, meso-, and macro-levels, and on its wide-ranging effects\u2014including poverty, brain drain, and hindered economic growth. The \u2026","f":"","th":2,"sl":"#paper-58"},{"t":"The Nature of Corruption: An Interdisciplinary Perspective","h":"","a":["Eugen Dimant","T. Schulte"],"v":"German Law Journal","y":"2016","w":false,"u":"https://drive.google.com/file/d/1ksN28VgMLDqBau-9F2CagKO3jDY-7y6u/view","s":"","ab":"We provide an interdisciplinary analysis of corruption integrating perspectives from law, economics, psychology, and political science to understand its nature and persistence. The paper examines how corruption definitions vary across disciplines and how different frameworks explain corrupt behavior. Our synthesis identifies complementary insights and gaps that require cross-disciplinary collaboration to address.","f":"","th":2,"sl":"#paper-49"},{"t":"A Crook is a Crook... But is He Still a Crook Abroad? On the Effect of Immigration on Destination-Country Corruption","h":"","a":["Eugen Dimant","T. Krieger","M. Redlin"],"v":"German Economic Review","y":"2015","w":false,"u":"https://drive.google.com/file/d/1lhN6bOhFACFoAxZ81lyKhEkc_UvsbYEX/view","s":"","ab":"We examine whether immigration from high-corruption countries increases corruption in destination countries using cross-country panel data and instrumental variable methods. The analysis finds that immigrants can transmit corruption norms, but the effect depends on institutional quality in the destination country. Strong destination institutions can absorb corruption-prone immigrants without negative spillovers, informing integration policy design.","f":"","th":2,"sl":"#paper-50"},{"t":"The Effect of Corruption on Migration, 1985\u20132000","h":"","a":["Eugen Dimant","T. Krieger","D. Meierrieks"],"v":"Applied Economics Letters","y":"2013","w":false,"u":"https://drive.google.com/file/d/1BTxuO1tLsQrXX44GKNK2FJk9n5Uvj40b/view","s":"","ab":"We analyze how corruption in origin countries affects emigration patterns using global migration data from 1985-2000. Higher corruption significantly increases emigration, particularly among skilled workers who face greater opportunity costs from corrupt environments. The findings quantify corruption as a push factor for migration and inform policies addressing root causes of international population movements.","f":"","th":2,"sl":"#paper-51"},{"t":"Racial Identity, Reactions to Inequality, and Fairness Concepts among Americans","h":"Racial Identity, Reactions to Inequality, and Fairness\u2026","a":["Eugen Dimant","L. Reinhardt","N. Sambanis"],"v":"Journal of Experimental Political Science","y":"2026","w":false,"u":"https://drive.google.com/file/d/1uVed-HTPTvbSWeoZ9jQTy6MJDc3ohlwr/view","s":"","ab":"We investigate how racial identity shapes reactions to economic inequality and concepts of fairness using a series of incentivized experiments with diverse American participants. The study examines whether different racial groups respond differently to advantageous versus disadvantageous inequality and what fairness principles they invoke. Our findings reveal important heterogeneity in fairness preferences that has implications for understanding intergroup dynamics and designing inclusive policies.","f":"","th":3,"sl":"#paper-52"},{"t":"The Long-Run Causal Effects of Single-Sex Schooling on Work-Related Outcomes in South Korea","h":"The Long-Run Causal Effects of Single-Sex Schooling on\u2026","a":["Eugen Dimant","H. Kim","C. Ahn","J. Behrman","J. Choi","E. Hannum","A. Lee","D. Mutz","et al."],"v":"Research in Social Stratification and Mobility","y":"2023","w":false,"u":"https://doi.org/10.1016/j.rssm.2023.100876","s":"","ab":"We exploit quasi-random assignment to single-sex versus coeducational high schools in South Korea to estimate long-run causal effects on labor market outcomes. We link administrative school records to employment outcomes decades later and find significant effects of single-sex schooling on occupational choices and earnings. The findings inform debates about gender-segregated education and its lasting economic consequences.","f":"","th":4,"sl":"#paper-53"},{"t":"Norms and Coordination on Democratic Principles","h":"","a":["Eugen Dimant","F. Panizza","J. Druckman","E. Kimbrough"],"v":"Under Review","y":"2026","w":true,"u":"https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6963680","s":"","ab":"We study whether U.S. citizens perceive coordinated beliefs on democratic principles through a large-scale, pre-registered survey. While citizens across political leanings agree that most democratic violations are inappropriate, they don't perceive a normative consensus on specific violations. Most notably, they perceive Americans as uncoordinated on what constitutes a democratic violation. Such discoordination can undermine normative enforcement of democratic principles, posing a distinct threat beyond personal endorsements of anti-democratic actions.","f":"","th":3,"sl":"#paper-54"},{"t":"Nation Building Through Military Aid? Unintended Consequences of US Interventionism","h":"","a":["Eugen Dimant","T. Krieger","D. Meierrieks"],"v":"Nation Building: Big Lessons from Successes and Failures","y":"2023","w":false,"u":"","s":"","ab":"We examine the unintended consequences of U.S. military assistance on nation-building efforts and state stability in recipient countries. We analyze historical data on military aid flows to assess how external military support affects institutional development, governance quality, and domestic conflict. The chapter highlights the complex trade-offs inherent in using military aid as a tool for promoting state capacity and stability abroad.","f":"","th":2,"sl":"#paper-55"},{"t":"From Single Fixes to Intervention Bundles: Combating Polarization in Complex Information and Norm Systems","h":"","a":["Eugen Dimant","K. Kish Bar-On","A. Berinsky","Y. Lelkes","D. Rand"],"v":"Revise & Resubmit: Nature Communications","y":"2026","w":true,"u":"https://dx.doi.org/10.2139/ssrn.6642958","s":"","ab":"We propose that polarization research should move beyond single interventions toward multi-level 'intervention bundles' that simultaneously address attention, social norms, identities, and institutional trust. The paper develops a decision framework for selecting and coordinating complementary intervention components and pre-registering success metrics. We propose concrete design principles and measurement strategies for evaluating bundles, including methods for assessing discernment, trust, norm change, and cross-level spillovers in complex intervention environments.","f":"","th":3,"sl":"#paper-56"}],"links":[[0,7,0.222,"incentives, promoting, interventions"],[0,9,0.268,"behavioral, scalable, interventions"],[0,12,0.43,"messaging, nudges, interventions"],[0,18,0.21,"behavioral, interventions, public health"],[0,36,0.208,"behavioral, behavioral interventions, promoting"],[1,22,0.66,"military, aid, foreign"],[1,59,0.453,"military, aid, flows"],[2,3,0.127,"language, predicts, real"],[2,4,0.189,"outgroup, political, sharply"],[2,5,0.145,"cooperation, strategic cooperation, non-strategic allocation"],[2,7,0.162,"cooperation, group, identity"],[2,10,0.212,"political, polarization, lines"],[2,20,0.398,"trumps, hate trumps, political"],[3,37,0.131,"past, researchers, behavioral"],[3,51,0.154,"past, earlier, researchers"],[4,29,0.179,"lie, lying, norm"],[4,31,0.217,"lies, lying, motives"],[5,28,0.115,"moral"],[5,49,0.183,"contagion, antisocial, prosocial"],[6,19,0.136,"tolerance, norm, consensus"],[6,23,0.31,"pluralism, norm pluralism, normative"],[6,32,0.15,"tolerance, normative, norm"],[6,58,0.116,"normative, violations, consensus"],[7,11,0.128,"competition, competition social, social"],[7,33,0.126,"group, identity, social"],[7,49,0.148,"group, identity, organizational"],[8,26,0.232,"information, making"],[8,48,0.186,"information, contexts, interventions"],[8,60,0.186,"information, attention, interventions"],[9,12,0.3,"prompts, improve, interventions"],[9,18,0.192,"behavioral, interventions, public health"],[9,57,0.104,"education"],[10,20,0.281,"polarization, political, political polarization"],[10,27,0.276,"polarization, enforcement, informal enforcement"],[10,41,0.196,"undermines, sustain cooperation, sustain"],[10,43,0.132,"sanctions, sanction, enforcement"],[10,49,0.201,"role social, role, social"],[11,28,0.372,"competition, competitive, competitive environments"],[11,44,0.267,"shape, subsequent prosocial, interactions"],[12,45,0.183,"nudges, nudge, testing"],[12,57,0.2,"school"],[13,27,0.194,"social norms, norms, social"],[13,30,0.224,"social norms, norms, measuring"],[13,32,0.337,"measuring, social norms, elicitation"],[14,39,0.155,"cross-cultural, games, contexts"],[14,56,0.472,"inequality, fairness"],[15,37,0.314,"honesty, honest, covers"],[15,45,0.124,"honesty"],[15,47,0.124,"science, theoretical, behavior"],[16,18,0.217,"synthesize, interventions, public health"],[16,30,0.415,"behavior change, change, behavior"],[16,48,0.305,"social, behavior, policy contexts"],[17,50,0.324,"sports, corruption, analyze"],[17,51,0.235,"empirical, decade, corruption"],[17,52,0.204,"empirical, corruption"],[17,55,0.206,"corruption, patterns, policies"],[18,21,0.136,"science"],[18,30,0.223,"synthesis, social norms, science"],[18,35,0.114,"covid-, interventions, norms"],[19,23,0.175,"polarization, measures, norm"],[19,27,0.199,"polarization, norms, norm"],[19,28,0.137,"behavior, teams, diverse"],[19,32,0.567,"tightness, looseness, polarization"],[20,24,0.228,"polarization, political, political polarization"],[20,36,0.183,"behavioral, behavioral interventions, interventions"],[21,42,0.265,"replication, attempt, science"],[21,47,0.26,"science, replication, multiple"],[22,54,0.213,"countries, variable, instrumental variable"],[22,59,0.534,"military, military aid, aid"],[23,32,0.339,"measuring, measures, polarization"],[24,25,0.362,"polarization, psychology, points"],[24,27,0.208,"polarization, dynamics, disagreement"],[24,38,0.104,"political, psychology, institutional"],[24,60,0.199,"polarization, intervention, institutional"],[25,27,0.244,"polarization, editors special, editors"],[25,53,0.399,"perspective, psychology political, economics psychology"],[26,28,0.141,"moral, behavior, ethical"],[26,29,0.225,"norm, self-interested, self-image"],[26,31,0.326,"motivated, norm perceptions, information"],[26,40,0.169,"information, norm, social"],[26,48,0.21,"information, social, behavior"],[26,60,0.17,"information, norm, environments"],[27,30,0.338,"social norms, norms, collection"],[27,32,0.283,"polarization, social norms, polarization social"],[27,34,0.176,"erosion, social, norm"],[27,39,0.113,"enforcement, mechanisms, enforcement mechanisms"],[29,33,0.154,"belief, believe"],[30,37,0.182,"frontier, behavior, promote"],[30,53,0.215,"interdisciplinary, cross-disciplinary, synthesis"],[31,40,0.202,"punishment, norm, affects punishment"],[31,43,0.13,"sanctions, punishment"],[31,45,0.184,"nudging, dishonesty, descriptive"],[32,58,0.166,"normative, coordination, norms"],[33,38,0.346,"conspiracy, spread, share conspiracy"],[34,44,0.145,"social, prosocial behavior, prosocial"],[34,49,0.563,"social proximity, proximity, contagion"],[35,36,0.447,"republicans, democrats, republicans democrats"],[35,60,0.152,"intervention, norms, interventions"],[36,56,0.121,"identity, respond differently, respond"],[37,48,0.2,"nudges, norm-based nudges, conditions"],[38,58,0.23,"democratic, undermine, political"],[39,46,0.429,"tax, tax evasion, evasion"],[40,43,0.229,"punishment, institutions, enforcement"],[41,44,0.187,"social, positive, cooperation"],[41,48,0.136,"benefits, social, behavior"],[42,47,0.804,"destruction, creative destruction, creative"],[45,48,0.204,"nudging, nudges, backfire"],[46,53,0.172,"corruption, persistence, corrupt"],[46,54,0.24,"corruption, institutional, informing"],[50,53,0.256,"corruption, economics, understand"],[50,55,0.138,"corruption, analyze"],[51,52,0.529,"causes, causes corruption, empirical"],[51,55,0.242,"corruption, migration, causes"],[52,55,0.248,"corruption, causes"],[54,55,0.252,"corruption, countries, increases"],[54,59,0.133,"abroad, countries, institutional"],[56,58,0.114,"principles, americans"]]}, CSS = "/* research-map styles. Everything sits under .rmap, so the map keeps its look on any page and leaves\n   the page alone. Change the colors here; theme colors are in themes.yaml. */\n.rmap { --rmap-ink: #e6edf3; --rmap-muted: #8b949e; --rmap-title: #79c0ff; --rmap-link: #79c0ff;\n  --rmap-line: rgba(255, 255, 255, .08); --rmap-mat: #1c2128;\n  position: relative; margin: 6px 0 12px; color: var(--rmap-ink); line-height: 1.6; }\n.rmap *, .rmap *::before, .rmap *::after { box-sizing: border-box; }\n.rmap a { color: var(--rmap-link); text-decoration: none; }\n.rmap a:hover { text-decoration: underline; }\n.rmap-wrap { position: relative; }\n.rmap-row { position: relative; display: flex; align-items: center; gap: 28px; }  /* timeline: beside */\n.rmap-row > .rmap-wrap { min-width: 0; }\n.rmap-svg { width: 100%; height: auto; display: block; overflow: visible; margin: 0 auto; }\n.rmap-key { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 18px; color: var(--rmap-muted); font-size: 13px; margin: 6px 0 0; }\n.rmap-views a.rmap-on { color: var(--rmap-ink); font-weight: 600; }\n.rmap-key .rmap-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--rmap-muted); border: 2px solid var(--rmap-muted); margin: 0 4px -1px 10px; }\n.rmap-key .rmap-dot:first-child { margin-left: 0; }\n.rmap-key .rmap-dot.rmap-hollow { background: #0d1117; }\n.rmap-link { stroke: #6e7681; stroke-opacity: 0; fill: none; transition: stroke-opacity .2s; }\n.rmap-node { cursor: pointer; transition: opacity .2s; outline: none; }\n.rmap-node circle { stroke-width: 2.4; transition: transform .18s ease-out; }\n.rmap-node.rmap-hot circle { transform: scale(1.6); }\n.rmap-node:focus-visible circle { stroke-width: 4; }\n.rmap-label { font-size: 13.5px; font-weight: 600; text-anchor: middle; paint-order: stroke; stroke: #0d1117; stroke-width: 5px; stroke-linejoin: round; transition: opacity .4s; cursor: pointer; }\n.rmap-label:hover { text-decoration: underline; text-underline-offset: 3px; }\n.rmap-halo { fill-opacity: .09; cursor: pointer; transition: fill-opacity .2s, opacity .4s; }\n.rmap-halo:hover { fill-opacity: .17; }\n.rmap-halo { stroke-opacity: 0; }\n/* layout: overlap: each circle drawn with a thin edge, so the overlaps read */\n.rmap-venn .rmap-halo { fill-opacity: .1; stroke-opacity: .35; stroke-width: 1.2; }\n.rmap-venn .rmap-halo:hover { fill-opacity: .17; }\n.rmap-halo.rmap-held, .rmap-venn .rmap-halo.rmap-held { fill-opacity: .22; }\n.rmap-svg.rmap-grabbing, .rmap-svg.rmap-grabbing * { cursor: grabbing !important; -webkit-user-select: none; user-select: none; }\n/* the year a published paper first came out (posted:), shown on the timeline while you point at it */\n.rmap-ghost { pointer-events: none; }\n.rmap-ghost path { fill: none; stroke-width: 1.8; stroke-opacity: .8; }\n.rmap-ghost circle { fill: #0d1117; stroke-width: 2.4; stroke-dasharray: 3 2.4; }\n.rmap-band { fill: none; stroke: #30363d; stroke-opacity: .7; stroke-linecap: round; pointer-events: none; }\n.rmap-bands { transition: opacity .4s; }\n.rmap-hover { font-size: 12.5px; fill: var(--rmap-ink); paint-order: stroke; stroke: #0d1117; stroke-width: 4px; stroke-linejoin: round; pointer-events: none; }\n.rmap-axis { opacity: 0; transition: opacity .4s; pointer-events: none; }\n.rmap-axis line { stroke: var(--rmap-line); }\n.rmap-axis .rmap-lane { font-size: 12.5px; font-weight: 600; text-anchor: end; dominant-baseline: middle; }\n.rmap-axis .rmap-year { font-size: 12px; fill: var(--rmap-muted); text-anchor: middle; }\n.rmap-axis .rmap-lane-top { text-anchor: middle; dominant-baseline: auto; font-size: 12.5px; }\n.rmap-axis .rmap-year-side { text-anchor: end; }\n/* pointing at a dot, or showing one theme, dims the rest */\n.rmap-svg.rmap-dim .rmap-bands { opacity: .25; }\n.rmap-svg.rmap-dim .rmap-halo { opacity: .5; }\n.rmap-svg.rmap-dim .rmap-node { opacity: .2; }\n.rmap-svg.rmap-dim .rmap-node.rmap-on { opacity: 1; }\n.rmap-svg.rmap-dim .rmap-link.rmap-on { stroke-opacity: .85; stroke: #8b949e; }\n.rmap-svg.rmap-dim .rmap-label { opacity: .35; }\n.rmap-svg.rmap-dim .rmap-label.rmap-on { opacity: 1; }\n/* the timeline hides the bubbles, bands and theme names */\n.rmap-svg.rmap-time .rmap-halos, .rmap-svg.rmap-time .rmap-bands { opacity: 0; pointer-events: none; }\n.rmap-svg.rmap-time .rmap-axis { opacity: 1; }\n.rmap-svg.rmap-time .rmap-label, .rmap-svg.rmap-time.rmap-dim .rmap-label { opacity: 0; pointer-events: none; }\n/* the card */\n.rmap-pop { position: absolute; z-index: 5; width: 540px; max-width: 100%; background: rgba(22,27,34,.94);\n  -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); border: 1px solid #30363d; border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(0, 0, 0, .55); padding: 20px 22px 16px; font-size: 15px; line-height: 1.6; }\n.rmap-pop[hidden] { display: none; }\n@media (hover: hover) { .rmap-pop { cursor: grab; } .rmap-pop a, .rmap-pop button { cursor: pointer; } }\n/* touch: a held finger scans or moves the map's dots and circles, and a finger drags the card, so no text\n   selection or press menu there */\n.rmap-svg, .rmap-pop { -webkit-touch-callout: none; }\n.rmap-pop { touch-action: none; }\n@media (hover: none) { .rmap-svg, .rmap-pop { -webkit-user-select: none; user-select: none; } }\n.rmap-pop.rmap-drag { cursor: grabbing; user-select: none; -webkit-user-select: none; box-shadow: 0 12px 36px rgba(0, 0, 0, .65); }\n.rmap-pop .rmap-x { position: absolute; top: 6px; right: 8px; border: 0; background: none; font-size: 24px; line-height: 1; color: var(--rmap-muted); cursor: pointer; padding: 4px; }\n.rmap-pop .rmap-head { display: grid; grid-template-columns: 180px 1fr; gap: 18px; align-items: start; padding-right: 14px; }\n.rmap-pop .rmap-head:not(:has(img)) { grid-template-columns: 1fr; }\n.rmap-pop img { width: 180px; height: 180px; object-fit: contain; background: var(--rmap-mat); border-radius: 4px; }\n.rmap-pop .rmap-tag { display: block; font-size: 13px; margin-bottom: 2px; font-weight: 600; }\n.rmap-pop .rmap-t { display: block; font-weight: 600; font-size: 18px; color: var(--rmap-title); line-height: 1.35; margin: 1px 0 6px; }\n.rmap-pop .rmap-au, .rmap-pop .rmap-ve { color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-s { margin: 14px 0 0; }\n.rmap-pop .rmap-ab { margin: 14px 0 0; color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-go { margin: 12px 0 0; font-weight: 600; }\n.rmap-pop .rmap-sep { color: var(--rmap-muted); font-weight: 400; }\n.rmap-pop .rmap-site { font-weight: 500; }\n@media (prefers-reduced-motion: reduce) { .rmap-node circle { transition: none; } }\n/* narrow screens: a smaller card, the picture above the text */\n@media (max-width: 640px) {\n  .rmap-pop { padding: 14px 16px 12px; font-size: 14px; line-height: 1.5; }\n  .rmap-pop .rmap-head { grid-template-columns: 1fr; }\n  .rmap-pop img { width: 100%; height: 140px; }\n  .rmap-pop .rmap-t { font-size: 16.5px; }\n}\n";
  if (!D) return;
  var script = document.currentScript;
  // images sit next to this file, wherever the page that shows the map is
  var here = script && script.src ? script.src.replace(/[^\/]*([?#].*)?$/, "") : "";

  // the map goes into the first empty <div data-research-map></div> on the page; without one, where
  // this script sits in the page, or at the end of the page if the script sits in <head>
  var draw = function (box) {
    box.dataset.rmapDone = "1";
    box.classList.add("rmap");
    if (!document.getElementById("rmap-style")) {
      var st = document.createElement("style");
      st.id = "rmap-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }

    var T = D.themes, R = 8, NS = "http://www.w3.org/2000/svg", cur = {};
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var safeUrl = function (u) {  // only web, mail and same-site addresses
      if (!u) return "";
      try { var p = new URL(u, location.href).protocol; } catch (e) { return ""; }
      return p === "http:" || p === "https:" || p === "mailto:" ? u : "";
    };
    var el = function (tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    };
    var short = function (t) { return t.split(/[:?]/)[0]; };
    // touch screens: a dot is smaller than a fingertip, so a tap opens the nearest dot within reach, and
    // the fake hover a browser sends after a tap is ignored
    var lastTouch = 0, touchy = navigator.maxTouchPoints > 0;
    document.addEventListener("touchstart", function () { lastTouch = Date.now(); }, { passive: true, capture: true });
    var fromTouch = function () { return Date.now() - lastTouch < 900; };
    // a finger held still for a moment, then slid: the page does not scroll, and the slide drives
    // start/move/end. A finger that moves first scrolls the page as usual.
    var hold = function (elm, ok, start, move, end) {
      elm.addEventListener("touchstart", function (e) {
        if (e.touches.length !== 1 || !ok(e)) return;
        var last = e.touches[0], x0 = last.clientX, y0 = last.clientY, on = false;
        var timer = setTimeout(function () { on = true; start(last); }, 250);
        var tm = function (m) {
          last = m.touches[0];
          if (on) { m.preventDefault(); move(last); }
          else if (Math.abs(last.clientX - x0) + Math.abs(last.clientY - y0) > 10) stop();
        };
        var stop = function () {
          clearTimeout(timer);
          elm.removeEventListener("touchmove", tm); window.removeEventListener("touchend", stop); window.removeEventListener("touchcancel", stop);
          if (!on) return;
          on = false; end();
          // the tap a browser may send when the finger lifts must not open or close a card
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 500);
        };
        elm.addEventListener("touchmove", tm, { passive: false });
        window.addEventListener("touchend", stop); window.addEventListener("touchcancel", stop);
      }, { passive: true });
    };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur.esc) cur.esc(); });
    document.addEventListener("click", function (e) { if (cur.outside && !box.contains(e.target)) cur.outside(); });

    var render = function (mode) {
      var beside = mode === "beside", B = D.layouts[mode], panes = [];
      box.innerHTML = '<div class="' + (beside ? "rmap-row" : "rmap-wrap") + '"></div>' +
        '<p class="rmap-key"><span class="rmap-k"><i class="rmap-dot"></i>Published <i class="rmap-dot rmap-hollow"></i>Working paper</span>' +
        (beside ? "" : '<span class="rmap-views"><a href="#" data-mv="map" class="rmap-on">Map</a> \u00b7 <a href="#" data-mv="time">Timeline</a></span>') + "</p>";
      var host = box.firstChild;
      if (beside) {
        // the map and the timeline side by side, each pane as wide as its drawing, so both share one scale
        ["map", "time"].forEach(function (v) {
          var w = document.createElement("div");
          w.className = "rmap-wrap";
          w.style.flex = B[v].W + " 1 0";
          host.appendChild(w);
          panes.push(pane(w, host, B[v], v, panes));
        });
      } else panes.push(pane(host, host, B, "both", panes));
      cur.esc = function () { panes.forEach(function (q) { q.esc(); }); };
      cur.outside = function () { panes.forEach(function (q) { q.outside(); }); };
    };

    // one drawing: view "both" (the map, which switches to the timeline), "map" or "time". The card goes
    // in popHost, so a card opened on the timeline may reach over the map beside it. A pane tells the
    // other panes what the reader points at, opens or filters, and they show the same paper or theme.
    var pane = function (wrap, popHost, L, view, panes) {
      var W = L.W, H = L.H, Ht = L.Ht || L.H, M = L.map || L.time, TM = L.time || L.map, api = {};
      var others = function (fn) { panes.forEach(function (q) { if (q !== api) fn(q); }); };

      var venn = D.style === "overlap";
      var count = T.map(function () { return 0; });
      var P = D.papers.map(function (f) {
        var ts = f.ts || [f.th];  // every theme the paper is in; f.th, its home theme, sets its color
        ts.forEach(function (k) { count[k]++; });
        return { f: f, theme: f.th, ts: ts, nb: {} };
      });
      P.forEach(function (p, i) { p.m = M[i]; p.tm = TM[i]; var at = view === "time" ? p.tm : p.m; p.x = at[0]; p.y = at[1]; });

      wrap.innerHTML = '<svg class="rmap-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' +
        (view === "time" ? "Timeline" : "Map") + " of " + P.length + ' papers, grouped by theme"></svg>';
      var svg = wrap.querySelector("svg"), pop = document.createElement("div");
      pop.className = "rmap-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "Paper details"); pop.hidden = true;
      popHost.appendChild(pop);
      if (view === "time") svg.classList.add("rmap-time");
      svg.style.maxWidth = Math.round(W * 1.3) + "px";  // a small map is not blown up past 1.3 times its size
      if (venn) svg.classList.add("rmap-venn");

      var byLine = function (f) {
        return f.a.map(function (a) { return a === D.owner ? "<b>" + esc(a) + "</b>" : esc(a); }).join(", ");
      };
      var yearOf = function (f) { return f.y && f.v.toLowerCase().indexOf(String(f.y).toLowerCase()) < 0 ? (f.v ? ", " : "") + esc(f.y) : ""; };

      // timeline scaffolding. Wide: a lane per theme (names in the left margin), years along the bottom.
      // Tall: a column per theme (names on top), years down the left side.
      var A = L.axis || {}, span = Math.max(A.y1 - A.y0, 1), every = span > 12 ? 2 : 1;
      var axis = el("g", { class: "rmap-axis" }, svg);
      if (!L.axis) {  // a map-only pane has no timeline
      } else if (A.tall) {
        T.forEach(function (t, i) {
          if (i) el("line", { x1: A.left + i * A.colw, x2: A.left + i * A.colw, y1: 4, y2: Ht - 4 }, axis);
          var e = el("text", { x: A.left + (i + .5) * A.colw, y: 16 + A.off[i], style: "fill:" + t.color + ";font-size:" + A.fs + "px", class: "rmap-lane rmap-lane-top" }, axis);
          A.names[i].forEach(function (s, j) { el("tspan", { x: A.left + (i + .5) * A.colw, dy: j ? Math.round(A.fs * 1.2) : 0 }, e).textContent = s; });
        });
        el("line", { x1: 4, x2: W - 4, y1: A.top - 6, y2: A.top - 6 }, axis);
        A.years.forEach(function (yy) {
          if (yy[0] === A.y1 || (yy[0] - A.y0) % every === 0 && A.y1 - yy[0] >= every) el("text", { x: A.left - 8, y: yy[1] + 4, class: "rmap-year rmap-year-side" }, axis).textContent = yy[0];
        });
      } else {
        if ((W - A.left - A.right) / span < 34) every = 2;  // a label on every other year when years sit close
        var xOf = function (y) { return A.y1 > A.y0 ? A.left + (y - A.y0) / span * (W - A.left - A.right) : (A.left + W - A.right) / 2; };
        T.forEach(function (t, i) {
          el("line", { x1: 8, x2: W - 8, y1: A.top + i * A.lane, y2: A.top + i * A.lane }, axis);
          el("text", { x: A.left - 30, y: A.top + (i + .5) * A.lane + 8, style: "fill:" + t.color, class: "rmap-lane" }, axis).textContent = t.name;
        });
        el("line", { x1: 8, x2: W - 8, y1: A.top + T.length * A.lane, y2: A.top + T.length * A.lane }, axis);
        for (var y = A.y0; y <= A.y1; y++) if (y === A.y1 || (y - A.y0) % every === 0 && A.y1 - y >= every) el("text", { x: xOf(y), y: Ht - 18, class: "rmap-year" }, axis).textContent = y;
      }

      var haloG = el("g", { class: "rmap-halos" }, svg), bandG = el("g", { class: "rmap-bands" }, svg);
      var linkG = el("g", {}, svg), labelG = el("g", {}, svg), ghostG = el("g", { class: "rmap-ghost" }, svg);
      var nodeG = el("g", {}, svg), hoverG = el("g", {}, svg);

      var tapNearest = function (ev) {
        var m = svg.getScreenCTM(); if (!m) return false;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        var best = -1, bd = (R * 3.2) * (R * 3.2);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        if (best < 0) return false;
        if (pinned === best) closePop(); else openPop(best);
        return true;
      };

      // a click on a bubble or a theme name shows only that theme; a second click shows all again
      var themeOn = null, held = null;  // held: a paper whose card is open in the other pane
      var setTheme = function (k) {
        if (pinned !== null) { pinned = null; pop.hidden = true; moved = null; }
        held = null;
        themeOn = k;
        svg.classList.toggle("rmap-dim", k !== null);
        P.forEach(function (p) { p.g.classList.toggle("rmap-on", p.ts.indexOf(k) >= 0); });
        labels.forEach(function (e, j) { e.classList.toggle("rmap-on", j === k); });
      };
      var showTheme = function (k) {
        closePop();
        var to = themeOn === k ? null : k;
        setTheme(to);
        others(function (q) { q.peerTheme(to); });
      };
      var haloEl = [];
      (L.halos || []).forEach(function (h, k) {
        var c = haloEl[k] = el("circle", { class: "rmap-halo", cx: h.x, cy: h.y, r: h.r, style: "fill:" + T[k].color + ";stroke:" + T[k].color }, haloG);
        el("title", {}, c).textContent = T[k].name + ": " + count[k] + (count[k] === 1 ? " paper" : " papers");
        c.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (touchy && fromTouch() && tapNearest(ev)) return;
          showTheme(k);
        });
      });
      // one soft band per pair of linked themes, thicker for more links; paper-to-paper lines show only for
      // the paper you point at
      var pair = {};
      if (!venn && L.halos) D.links.forEach(function (l) {  // overlapping circles need no bands
        var a = P[l[0]], b = P[l[1]];
        if (a.theme === b.theme) return;
        var k = Math.min(a.theme, b.theme) + "-" + Math.max(a.theme, b.theme);
        pair[k] = (pair[k] || 0) + 1;
      });
      // the halos as drawn: a finger may move one for a moment (below)
      var H0 = (L.halos || []).map(function (h) { return { x: h.x, y: h.y, r: h.r }; });
      var bandPath = function (a, b) {
        var h1 = H0[a], h2 = H0[b];
        var dx = h2.x - h1.x, dy = h2.y - h1.y, d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d;
        var x1 = h1.x + ux * h1.r, y1 = h1.y + uy * h1.r, x2 = h2.x - ux * h2.r, y2 = h2.y - uy * h2.r;
        var bend = 0.12 * (d - h1.r - h2.r), cx = (x1 + x2) / 2 - uy * bend, cy = (y1 + y2) / 2 + ux * bend;
        return "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2;
      };
      var bands = Object.keys(pair).map(function (k) {
        var ab = k.split("-").map(Number);
        return { a: ab[0], b: ab[1], e: el("path", { class: "rmap-band", d: bandPath(ab[0], ab[1]), "stroke-width": Math.min(1 + 1.1 * pair[k], 14) }, bandG) };
      });
      var labels = !L.labels ? [] : T.map(function (t, k) {
        var lb = L.labels[k], lines = lb.lines || [t.name], size = lb.size || 13.5, an = lb.anchor || "middle";
        var wd = Math.max.apply(null, lines.map(function (s) { return s.length; })) * size * 0.56;
        var lo = an === "start" ? 6 : an === "end" ? wd + 6 : wd / 2 + 6, hi = an === "start" ? W - wd - 6 : an === "end" ? W - 6 : W - wd / 2 - 6;
        var x = Math.min(Math.max(lb.x, lo), hi);
        var e = el("text", { class: "rmap-label", x: x, y: lb.y, style: "fill:" + t.color }, labelG);
        e.style.fontSize = size + "px";
        e.style.textAnchor = an;
        lines.forEach(function (s, i) { el("tspan", { x: x, dy: i ? size * 1.15 : 0 }, e).textContent = s; });
        e.addEventListener("click", function (ev) { ev.stopPropagation(); showTheme(k); });
        return e;
      });

      var pinned = null, links = [];
      P.forEach(function (p, i) {
        var c = T[p.theme].color;
        var g = el("g", { class: "rmap-node", transform: "translate(" + p.x + "," + p.y + ")", tabindex: 0, role: "button",
                          "aria-label": p.f.t + (p.f.y ? " (" + p.f.y + ")" : "") }, nodeG);
        el("circle", { r: R, style: "fill:" + (p.f.w ? "#0d1117" : c) + ";stroke:" + c }, g);  // inline, so the host page's CSS cannot recolor it
        // hover: the title at once; the card only on a click or tap
        g.addEventListener("mouseenter", function () { if (!fromTouch() && !grip) enter(i); });
        g.addEventListener("mouseleave", function () { if (!fromTouch() && !grip) leave(); });
        var toggle = function () { if (pinned === i) closePop(); else openPop(i); };
        g.addEventListener("click", function (ev) { ev.stopPropagation(); toggle(); });
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(); } });
        p.g = g;
      });
      // touch: hold a finger on the map for a moment, then slide it; the paper nearest the finger shows as
      // if pointed at (its title and links), and lifting the finger clears it
      var touched = null;
      var nearest = function (t) {
        var m = svg.getScreenCTM(); if (!m) return null;
        var pt = new DOMPoint(t.clientX, t.clientY).matrixTransform(m.inverse()), best = null, bd = (R * 4) * (R * 4);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        return best;
      };
      var scrub = function (t) {
        var i = nearest(t);
        if (i === touched) return;
        if (touched !== null) leave();
        touched = i;
        if (i !== null) enter(i);
      };
      // on the map (not the timeline), a held finger on a dot picks it up and moves it, its title and links
      // showing; on a theme circle's empty space it moves the circle with its papers and name. Both glide back
      // home when the finger lifts. Elsewhere the finger scans, as above.
      var grip = null;
      var toMap = function (t) { var m = svg.getScreenCTM(); return m ? new DOMPoint(t.clientX, t.clientY).matrixTransform(m.inverse()) : null; };
      var showTheme1 = function (k, ox, oy) {  // draw circle k, its name and its bands moved by (ox, oy)
        var h = H0[k];
        haloEl[k].setAttribute("cx", h.x + ox); haloEl[k].setAttribute("cy", h.y + oy);
        if (labels[k]) labels[k].setAttribute("transform", "translate(" + ox + "," + oy + ")");
        H0[k] = { x: h.x + ox, y: h.y + oy, r: h.r };
        bands.forEach(function (b) { if (b.a === k || b.b === k) b.e.setAttribute("d", bandPath(b.a, b.b)); });
        H0[k] = h;
      };
      var circleHome = function (g) {
        var k = g.theme, ox = g.mx, oy = g.my;
        P.forEach(function (q) { if (q.theme === k) { q.x -= ox; q.y -= oy; q.dx += ox; q.dy += oy; } });
        kick();
        var step = function () {
          ox *= 0.86; oy *= 0.86;
          if (Math.abs(ox) + Math.abs(oy) < 0.3) ox = oy = 0;
          showTheme1(k, ox, oy);
          if (ox || oy) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      var gripStart = function (t, mouse) {  // mouse: no scan when the press is not on a dot or circle
        var pt = toMap(t); if (!pt) return;
        grip = null;
        if (!svg.classList.contains("rmap-time")) {
          var i = null, bd = (R * 2.4) * (R * 2.4);
          P.forEach(function (q, j) { var dx = q.x + q.dx - pt.x, dy = q.y + q.dy - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; i = j; } });
          if (i !== null) {
            grip = { dot: i, ox: P[i].x - pt.x, oy: P[i].y - pt.y, hx: P[i].x, hy: P[i].y };
            enter(i);
            return;
          }
          for (var k = H0.length - 1; k >= 0; k--) {
            var h = H0[k];
            if ((h.x - pt.x) * (h.x - pt.x) + (h.y - pt.y) * (h.y - pt.y) < h.r * h.r) {
              grip = { theme: k, px: pt.x, py: pt.y, mx: 0, my: 0 };
              haloEl[k].classList.add("rmap-held");
              return;
            }
          }
        }
        if (!mouse) scrub(t);
      };
      var gripMove = function (t) {
        if (!grip) return scrub(t);
        var pt = toMap(t); if (!pt) return;
        if (grip.dot !== undefined) {
          var q = P[grip.dot];
          q.x = Math.max(R, Math.min(W - R, pt.x + grip.ox)); q.y = Math.max(R, Math.min(H - R, pt.y + grip.oy));
          nudge(grip.dot); hoverLabel(q); place();
        } else {
          var k = grip.theme, h = H0[k];
          var mx = Math.max(h.r - h.x, Math.min(W - h.r - h.x, grip.mx + pt.x - grip.px)), my = Math.max(h.r - h.y, Math.min(H - h.r - h.y, grip.my + pt.y - grip.py));
          var dx = mx - grip.mx, dy = my - grip.my;
          grip.mx = mx; grip.my = my; grip.px = pt.x; grip.py = pt.y;
          showTheme1(k, mx, my);
          P.forEach(function (q) { if (q.theme === k) { q.x += dx; q.y += dy; } });
          place();
        }
      };
      var gripEnd = function () {
        if (grip) {
          if (grip.theme !== undefined) { haloEl[grip.theme].classList.remove("rmap-held"); circleHome(grip); }
          else {
            var q = P[grip.dot];
            q.dx += q.x - grip.hx; q.dy += q.y - grip.hy; q.x = grip.hx; q.y = grip.hy;
            leave();
          }
          grip = null;
          return;
        }
        if (touched !== null) leave();
        touched = null;
      };
      hold(svg, function () { return true; }, gripStart, gripMove, gripEnd);
      // the mouse drags a dot or a circle too: press on it and move; a short wobble is still a click, and
      // what was moved glides back when the button is let go
      svg.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch" || e.button !== 0) return;
        var x0 = e.clientX, y0 = e.clientY, on = false;
        var off = function () { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
        var move = function (m) {
          if (!on) {
            var dx = m.clientX - x0, dy = m.clientY - y0;
            if (dx * dx + dy * dy < 16) return;
            gripStart({ clientX: x0, clientY: y0 }, true);
            if (!grip) { off(); return; }
            on = true; svg.classList.add("rmap-grabbing");
            var sel = window.getSelection && window.getSelection(); if (sel) sel.removeAllRanges();
          }
          m.preventDefault();
          gripMove(m);
        };
        var up = function () {
          off();
          if (!on) return;
          svg.classList.remove("rmap-grabbing");
          gripEnd();
          // the click that ends a drag must not open a card or a theme
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); window.removeEventListener("click", eat, true); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 0);
        };
        window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
      });
      svg.addEventListener("click", function (ev) {
        if (touchy && fromTouch() && tapNearest(ev)) return;
        if (pinned !== null) closePop();
        else if (held !== null) others(function (q) { q.closePop(); });
        else if (themeOn !== null) showTheme(themeOn);
      });

      D.links.forEach(function (l) {
        var a = l[0], b = l[1];
        var e = el("line", { class: "rmap-link", "stroke-width": 0.6 + 5 * l[2] }, linkG);
        P[a].nb[b] = l[3]; P[b].nb[a] = l[3];
        links.push({ a: a, b: b, e: e });
      });
      var place = function () {
        P.forEach(function (p) { p.g.setAttribute("transform", "translate(" + (p.x + p.dx) + "," + (p.y + p.dy) + ")"); });
        links.forEach(function (l) {
          var a = P[l.a], b = P[l.b];
          l.e.setAttribute("x1", a.x + a.dx); l.e.setAttribute("y1", a.y + a.dy);
          l.e.setAttribute("x2", b.x + b.dx); l.e.setAttribute("y2", b.y + b.dy);
        });
      };

      // the dots drift a little away from the pointer as it moves through them; a hovered dot grows and its
      // neighbours step aside; all settle back when the pointer leaves
      var GROW = 1.6, PUSH = 9, REACH = 46, DRIFT = 5, FIELD = 60, hot = null;
      var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      P.forEach(function (p) { p.dx = p.dy = p.tx = p.ty = 0; });
      var easing = false;
      var ease = function () {
        var moving = false;
        P.forEach(function (p) {
          p.dx += (p.tx - p.dx) * 0.14; p.dy += (p.ty - p.dy) * 0.14;
          if (Math.abs(p.tx - p.dx) > 0.05 || Math.abs(p.ty - p.dy) > 0.05) moving = true; else { p.dx = p.tx; p.dy = p.ty; }
        });
        place();
        easing = moving;
        if (moving) requestAnimationFrame(ease);
      };
      var kick = function () { if (!easing) { easing = true; requestAnimationFrame(ease); } };
      // a dot drifts away from the pointer, most at a third of FIELD and not at all right under it, so a dot
      // never slips away from the pointer that reaches for it
      var drift = function (mx, my) {
        if (still || hot !== null) return;
        P.forEach(function (q) {
          q.tx = q.ty = 0;
          if (mx === null) return;
          var ex = q.x - mx, ey = q.y - my, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= FIELD) return;
          var u = d / FIELD, f = DRIFT * 6.75 * u * (1 - u) * (1 - u);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };
      svg.addEventListener("mousemove", function (ev) {
        if (grip) return;  // a dragged dot or circle: no drift
        var m = svg.getScreenCTM();
        if (!m) return;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        drift(pt.x, pt.y);
      });
      svg.addEventListener("mouseleave", function () { drift(null, null); });
      var nudge = function (i) {
        hot = i;
        P.forEach(function (q, j) {
          q.g.classList.toggle("rmap-hot", j === i);
          q.tx = q.ty = 0;
          if (i === null || j === i || still) return;
          var ex = q.x - P[i].x, ey = q.y - P[i].y, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= REACH) return;
          var f = PUSH * (1 - d / REACH) * (1 - d / REACH) + (d < R * GROW + R ? R * GROW + R + 2 - d : 0);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };

      var hoverLabel = function (p) {
        hoverG.textContent = "";
        var s = p.f.h || short(p.f.t);  // a long title's short handle (papers.yaml, handle:)
        var t = el("text", { class: "rmap-hover", x: p.x, y: p.y - R * GROW - 5, "text-anchor": "middle" }, hoverG);
        t.textContent = s.length > 60 ? s.slice(0, 58) + "\u2026" : s;
        // keep it inside the box: shorten it if it is wider than the box, then slide it in from the edge
        var w = t.getComputedTextLength ? t.getComputedTextLength() : 0;
        while (w > W - 8 && s.length > 8) { s = s.slice(0, Math.floor(s.length * (W - 8) / w) - 1); t.textContent = s + "\u2026"; w = t.getComputedTextLength(); }
        if (w) t.setAttribute("x", Math.min(Math.max(p.x, w / 2 + 4), W - w / 2 - 4));
      };
      var enter = function (i) {
        if (pinned === null && themeOn === null && held === null) focus(i); else hoverLabel(P[i]);
        nudge(i);
        others(function (q) { q.peerHover(i); });
      };
      var leave = function () {
        nudge(null);
        if (pinned === null && themeOn === null && held === null) unfocus(); else hoverG.textContent = "";
        others(function (q) { q.peerLeave(); });
      };
      var focus = function (i, quiet) {  // quiet: no title (the reader points at the paper in the other pane)
        var p = P[i];
        svg.classList.add("rmap-dim");
        P.forEach(function (q, j) { q.g.classList.toggle("rmap-on", j === i || p.nb[j] !== undefined); });
        links.forEach(function (l) { l.e.classList.toggle("rmap-on", l.a === i || l.b === i); });
        if (quiet) hoverG.textContent = ""; else hoverLabel(p);
        showPosted(i);
      };
      // on the timeline, a published paper with posted: also shows the year it first came out (a hollow
      // dot in a slot kept free for it), joined to the published dot by a curve
      var G = {};
      (L.ghost || []).forEach(function (g) { G[g[0]] = [g[1], g[2]]; });
      var showPosted = function (i) {
        ghostG.textContent = "";
        var g = G[i], p = P[i];
        if (!g || !svg.classList.contains("rmap-time")) return;
        // an arc that bows over the dots between the two years (to the left of them on the tall timeline)
        var c = T[p.theme].color, x = p.tm[0], y = p.tm[1];
        var bow = Math.min(0.22 * Math.hypot(x - g[0], y - g[1]) + 8, A.tall ? 0.45 * A.colw : 0.45 * A.lane);
        var d = "M" + g[0] + "," + g[1] + " Q" + (A.tall ? Math.min(g[0], x) - 2 * bow + "," + (g[1] + y) / 2
                                                          : (g[0] + x) / 2 + "," + (Math.min(g[1], y) - 2 * bow)) + " " + x + "," + y;
        el("path", { d: d, style: "stroke:" + c }, ghostG);
        el("circle", { cx: g[0], cy: g[1], r: R, style: "stroke:" + c }, ghostG);
      };
      var unfocus = function () {
        hoverG.textContent = ""; ghostG.textContent = "";
        svg.classList.remove("rmap-dim");
        P.forEach(function (p) { p.g.classList.remove("rmap-on"); });
        links.forEach(function (l) { l.e.classList.remove("rmap-on"); });
      };

      // the card: opens beside the dot, inside the map's box, never over the dot
      var openPop = function (i) {
        var p = P[i], f = p.f, u = safeUrl(f.u), img = safeUrl(f.f);
        if (themeOn !== null) { themeOn = null; labels.forEach(function (e) { e.classList.remove("rmap-on"); }); }
        pinned = i; held = null; focus(i);
        others(function (q) { q.peerPin(i); });
        pop.innerHTML =
          '<button type="button" class="rmap-x" aria-label="Close">\u00d7</button>' +
          '<div class="rmap-head">' + (img ? '<img src="' + esc(/^(https?:|\/)/i.test(img) ? img : here + img) + '" alt="">' : "") +
          '<div><span class="rmap-tag">' + p.ts.map(function (k) { return '<span style="color:' + esc(T[k].color) + '">' + esc(T[k].name) + "</span>"; }).join(" \u00b7 ") + "</span>" +
          (u ? '<a class="rmap-t" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(f.t) + "</a>" : '<span class="rmap-t">' + esc(f.t) + "</span>") +
          '<div class="rmap-au">' + byLine(f) + '</div><div class="rmap-ve"><em>' + esc(f.v) + "</em>" + yearOf(f) + "</div>" +
          (f.ps ? '<div class="rmap-ve">Working paper ' + esc(f.ps) + " \u2192 published " + esc(f.y) + "</div>" : "") + "</div></div>" +
          (f.s ? '<p class="rmap-s">' + esc(f.s) + "</p>" : f.ab ? '<p class="rmap-ab">' + esc(f.ab) + "</p>" : "") +
          (u || f.sl ? '<p class="rmap-go">' + (u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">Read the paper \u2197</a>' : "") +
            (u && f.sl ? '<span class="rmap-sep"> \u00b7 </span>' : "") +
            (f.sl ? '<a class="rmap-site" href="' + esc(f.sl) + '">Show in the publication list</a>' : "") + "</p>" : "");
        pop.hidden = false;
        pop.querySelector(".rmap-x").addEventListener("click", function (e) { e.stopPropagation(); closePop(); });
        placePop(p);
      };
      pop.addEventListener("click", function (e) { e.stopPropagation(); });
      // drag the card with the mouse to see the dots under it; it then stays where it was put, for the
      // next paper too, until it is closed (a finger: hold it on the card first)
      var moved = null;
      pop.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch" || e.button !== 0 || e.target.closest("button")) return;
        var x0 = e.clientX, y0 = e.clientY, l0 = pop.offsetLeft, t0 = pop.offsetTop, on = false;
        var move = function (m) {
          var dx = m.clientX - x0, dy = m.clientY - y0;
          if (!on) {
            if (dx * dx + dy * dy < 16) return;  // a short wobble is still a click
            on = true; pop.classList.add("rmap-drag");
            var sel = window.getSelection && window.getSelection(); if (sel) sel.removeAllRanges();
          }
          m.preventDefault();
          var w = popHost.getBoundingClientRect();
          moved = [Math.max(0, Math.min(l0 + dx, w.width - pop.offsetWidth)), Math.max(0, Math.min(t0 + dy, w.height - 30))];
          pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px";
        };
        var up = function () {
          window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
          if (!on) return;
          pop.classList.remove("rmap-drag");
          // the click that ends a drag must not close the card
          var eat = function (c) { c.stopPropagation(); window.removeEventListener("click", eat, true); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 0);
        };
        window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
      });
      // no ghost copy of the card's picture or link when the mouse drags the card
      pop.addEventListener("dragstart", function (e) { e.preventDefault(); });
      // a finger drags the card at once, from anywhere on it; a tap on its links still works
      var grab = null;
      pop.addEventListener("touchstart", function (e) {
        if (e.touches.length !== 1) { grab = null; return; }
        var t = e.touches[0]; grab = { x: t.clientX, y: t.clientY, l: pop.offsetLeft, t: pop.offsetTop, on: false };
      }, { passive: true });
      pop.addEventListener("touchmove", function (e) {
        if (!grab || e.touches.length !== 1) return;
        e.preventDefault();  // the page never scrolls under the card
        var t = e.touches[0], dx = t.clientX - grab.x, dy = t.clientY - grab.y;
        if (!grab.on) { if (Math.abs(dx) + Math.abs(dy) < 6) return; grab.on = true; pop.classList.add("rmap-drag"); }
        var w = popHost.getBoundingClientRect();
        moved = [Math.max(0, Math.min(grab.l + dx, w.width - pop.offsetWidth)), Math.max(0, Math.min(grab.t + dy, w.height - 30))];
        pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px";
      }, { passive: false });
      pop.addEventListener("touchend", function () {
        if (grab && grab.on) {
          pop.classList.remove("rmap-drag");
          // the tap a browser may send when the finger lifts must not follow a link or close the card
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 500);
        }
        grab = null;
      });
      var placePop = function (p) {
        if (moved) { pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px"; return; }
        var r = svg.getBoundingClientRect(), w = popHost.getBoundingClientRect(), k = r.width / W;
        var x = r.left - w.left + (p.x + p.dx) * k, y = r.top - w.top + (p.y + p.dy) * k, pw = pop.offsetWidth, ph = pop.offsetHeight, gap = R * k + 14;
        // beside the dot if a side has room; otherwise above or below it
        var side = x + gap + pw <= w.width ? x + gap : x - gap - pw >= 0 ? x - gap - pw : null, top;
        if (side !== null) top = Math.max(0, Math.min(y - 40, w.height - ph));
        else {
          side = Math.max(0, Math.min(x - pw / 2, w.width - pw));
          var dn = y + R * GROW * k + 10, up = y - (R * GROW * k + 24) - ph;
          top = dn + ph <= w.height || up < 0 && w.height - y >= y ? dn : up;
        }
        pop.style.left = side + "px";
        pop.style.top = top + "px";
      };
      var closePop = function () {
        var was = pinned;
        pinned = null; pop.hidden = true; moved = null; unfocus();
        if (was !== null) others(function (q) { q.peerUnpin(); });
      };

      // Map / Timeline
      var animate = function (to, done) {
        var from = P.map(function (p) { return [p.x, p.y]; }), t0 = performance.now(), dur = still ? 1 : 650;
        var step = function (now) {
          var u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          P.forEach(function (p, i) { p.x = from[i][0] + (to[i][0] - from[i][0]) * e; p.y = from[i][1] + (to[i][1] - from[i][1]) * e; });
          place();
          if (u < 1) requestAnimationFrame(step); else if (done) done();
        };
        requestAnimationFrame(step);
      };
      // the map and the timeline may differ in height: grow the box before the dots move, shrink it after
      var setH = function (h) { svg.setAttribute("viewBox", "0 0 " + W + " " + h); };
      box.querySelectorAll("[data-mv]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          box.querySelectorAll("[data-mv]").forEach(function (b) { b.classList.toggle("rmap-on", b === a); });
          closePop(); nudge(null);
          if (themeOn !== null) showTheme(themeOn);
          var time = a.dataset.mv === "time";
          svg.classList.toggle("rmap-time", time);
          var h = time ? Ht : H, now = +svg.getAttribute("viewBox").split(" ")[3];
          if (h > now) setH(h);
          animate(P.map(function (p) { return time ? p.tm : p.m; }), function () { setH(h); });
        });
      });
      // what the other pane asks for
      api.peerHover = function (i) { if (pinned === null && themeOn === null && held === null) focus(i, true); nudge(i); };
      api.peerLeave = function () { nudge(null); if (pinned === null && themeOn === null && held === null) unfocus(); };
      api.peerPin = function (i) { setTheme(null); held = i; focus(i, true); };
      api.peerUnpin = function () { held = null; if (pinned === null && themeOn === null) unfocus(); };
      api.peerTheme = function (k) { unfocus(); setTheme(k); };
      api.closePop = function () { closePop(); };
      api.esc = function () { if (pinned !== null) closePop(); else if (themeOn !== null) showTheme(themeOn); };
      api.outside = function () { if (pinned !== null) closePop(); };
      place();
      return api;
    };

    // a narrow box (a phone, or a narrow column) gets the tall layout; redraw when the width crosses over.
    // The switch point moves 20 px away from the current layout, so a scrollbar that comes and goes with
    // the new layout cannot flip it back and forth.
    // With timeline: beside, a box wide enough to show both at four fifths of their size or more gets them
    // side by side.
    var mode = null, S = D.layouts.beside;
    var fit = function () {
      var w = box.clientWidth, cut = mode === "wide" ? 580 : mode === "tall" ? 620 : 600;
      var m = w && w < cut ? "tall" : "wide";
      if (S && w >= 0.8 * (S.map.W + S.time.W + 28) + (mode === "beside" ? -20 : mode ? 20 : 0)) m = "beside";
      if (m !== mode) { mode = m; render(m); }
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener("resize", fit);
  };
  var slot = function () {
    var s = document.querySelectorAll("[data-research-map]");
    for (var i = 0; i < s.length; i++) if (!s[i].dataset.rmapDone) return s[i];
    return null;
  };
  if (script && document.body && document.body.contains(script)) {
    var b = slot();
    if (!b) { b = document.createElement("div"); script.parentNode.insertBefore(b, script); }
    draw(b);
  } else {
    var later = function () {
      var b = slot();
      if (!b) { b = document.createElement("div"); document.body.appendChild(b); }
      draw(b);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", later); else later();
  }
})();
