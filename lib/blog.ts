// First person stories, one for each idea that runs through the work, shown on Writing and About.
// The views are Julian's own (December 2026 and earlier notes); facts match the project
// pages and the Design Hub wiki. Do not add an opinion Julian has not voiced.
// Sources named in the text are listed under References. Cite only what has been opened.
export type BlogPart = string | { text: string; href: string };
export type BlogImage = { src: string; width: number; height: number; alt: string; caption: string };
export type BlogBlock = { h: string } | { p: BlogPart[] } | { image: BlogImage };

export type BlogPost = {
  slug: string;
  date: string;
  title: string;
  summary: string;
  // A small line drawing of what the post is about.
  cover: string;
  blocks: BlogBlock[];
  references: { text: string; href: string }[];
};

export const BLOG: BlogPost[] = [
  {
    slug: "the-body-is-the-controller",
    date: "Dec 2026",
    title: "The body is the controller",
    summary: "Four years of moving from gestures a machine obeys to a presence it notices.",
    cover: "/writing/covers/body.webp",
    blocks: [
      { h: "A body moved" },
      {
        p: [
          "In the summer of 2021, at the end of my first year at art school in Chongqing, a classmate and I used a Kinect camera to capture movement. A body moved, and the picture moved with it. I was excited. It was only a camera and some code, and still it felt as if the body had grown a new part, made of light. That became part of ",
          { text: "X-GENERATE", href: "/craft/graphic-glitch" },
          ", a short film of faces broken into barcodes.",
        ],
      },
      {
        p: [
          "By December, with a different classmate, I had made BURN. A small sensor watched a hand, and projected flames answered it. We called it finding order in chaos. There was no mouse and no button. You raised your hand, and the fire moved.",
        ],
      },
      {
        p: [
          "The idea is older than I am. In 1977 the artist and computer scientist ",
          { text: "Myron Krueger", href: "https://doi.org/10.1145/1499402.1499476" },
          " described responsive environments: spaces that perceive what people do and answer with sound and image. Krueger's argument was that the exchange itself could be composed, as an art form of its own. That is the part I care about. The flames were only half of BURN. The other half was the moment between a hand and its answer.",
        ],
      },
      { h: "Where a body ends" },
      {
        p: [
          "Think about your phone. It keeps the faces of the people you love, the way home, and the thing you meant to say and did not send. When it is lost, it does not feel like losing a tool. In 2014 the ",
          { text: "United States Supreme Court", href: "https://openbooks.lib.msu.edu/cj275/chapter/riley-v-california-2014/" },
          " remarked that a visitor from Mars might take the phone for a part of human anatomy.",
        ],
      },
      {
        p: [
          { text: "Marshall McLuhan", href: "https://web.mit.edu/21l.015/fall98/classes/mcluhan.html" },
          " had said it fifty years earlier. Every technology extends some part of us. The wheel extends the foot, and electric media extend the nervous system itself. McLuhan added a warning that is easy to forget: each extension also numbs the part it extends, and people can end up serving the thing they made.",
        ],
      },
      {
        p: [
          "Philosophy went further inside. In 1998 ",
          { text: "Andy Clark and David Chalmers", href: "https://doi.org/10.1093/analys/58.1.7" },
          " imagined Otto, who has Alzheimer's disease and keeps a notebook. Otto trusts it and looks things up in it as other people consult their memory. If it does the work of a memory, they argue, it is part of the mind. Clark later called all of us ",
          { text: "natural-born cyborgs", href: "https://edge.org/node/21088" },
          ", a species that has always finished itself with tools.",
        ],
      },
      {
        p: [
          "The word cyborg carries another history too. For ",
          { text: "Donna Haraway", href: "https://faculty.uca.edu/rnovy/Haraway--A%20Cyborg%20Manifesto.htm" },
          " it names a creature that is both organism and machine, and a way of thinking without the old borders between the two. Haraway asks for two things at once: pleasure in blurring those borders, and responsibility for how they are drawn.",
        ],
      },
      {
        p: [
          "I read BURN differently after this. The fire was not on the wall, waiting for a command. For a few seconds it was the far end of someone's arm.",
        ],
      },
      { h: "A gesture needs a reason" },
      {
        p: [
          "In the autumn of 2022 I drew ",
          { text: "a heart in pink light", href: "/craft#cat-sound" },
          ". It tightened when I closed my fingers and turned when I turned my wrist.",
        ],
      },
      {
        image: {
          src: "/play/highlights/pink-figure.jpg",
          width: 1600,
          height: 900,
          alt: "A heart drawn in pink wireframe on black",
          caption: "Pink Figure, 2022",
        },
      },
      {
        p: [
          "It is a small exercise, but it holds a rule I still use. A closing hand already looks like a contraction, so nobody has to be taught what it does. Google's team behind Soli, a radar chip that reads movement, ",
          { text: "worked in a similar way", href: "https://design.google/library/a-new-interaction-language/" },
          ". They studied how people already push things away or reach for them, then paired each movement with an intent that needed no explanation. In interaction design this is called mapping. A good mapping borrows something the body knows.",
        ],
      },
      {
        p: [
          "You cannot find it by drawing screens. ",
          { text: "Klemmer, Hartmann and Takayama", href: "https://doi.org/10.1145/1142405.1142429" },
          " call this thinking through doing. ",
          { text: "Dag Svanæs", href: "https://doi.org/10.1145/2442106.2442114" },
          ", working from the philosopher Merleau-Ponty, calls it kinaesthetic creativity: the body's ability to work directly with how something feels while it is still being designed. The movement comes first, and the reason for it becomes clear afterwards.",
        ],
      },
      { h: "The design is in the mapping" },
      {
        p: [
          "Then the hand met something larger. In ",
          { text: "Wildfire Whispers", href: "/work/wildfire-whispers" },
          ", a visitor stands in front of a wall of projected fire and moves it with a hand. The data behind it is five years of wildfires seen from space.",
        ],
      },
      {
        p: [
          "The data was public. Anyone could download the same records. What I designed was the link between a gesture and a fire: how much movement it takes, how quickly the image answers, and whether you feel in control of it. The same data can produce very different feelings, depending on what the body has to do to meet it.",
        ],
      },
      { h: "The body goes quiet" },
      {
        p: [
          "With ",
          { text: "Synco-E", href: "/work/syncoe" },
          ", the body went quiet. It is a concept headset for people who train in esports. They hardly move, and the pressure they are under does not show. So the input became brain activity, and the design makes that pressure visible to the player and the coach.",
        ],
      },
      {
        image: {
          src: "/press/ida.jpg",
          width: 1200,
          height: 675,
          alt: "A player wearing the Synco-E headset",
          caption: "Synco-E, concept headset",
        },
      },
      {
        p: [
          "This changed the question. A gesture is explicit input: you decide to make it. A body signal is implicit: it is read whether you mean it or not. The field is called physiological computing, and ",
          { text: "Stephen Fairclough", href: "https://doi.org/10.1016/j.intcom.2008.10.011" },
          " puts the inference first among its problems. A signal is not a feeling. Someone has to decide what a reading stands for, how to show it, and what the system may do with it.",
        ],
      },
      {
        p: [
          { text: "Kristina Höök", href: "https://ixdf.org/literature/book/the-encyclopedia-of-human-computer-interaction-2nd-ed/affective-computing" },
          " draws a line I find useful here. One approach tries to detect the correct emotion. The other gives people something to interpret, so that they can reflect on their own state. Synco-E is a design concept, not a tested product. If I took it further, I would begin on the second side of that line, with one question: who is allowed to see the pressure, and what happens to the player when they do?",
        ],
      },
      { h: "The flower draws back" },
      {
        p: [
          "For my graduation in 2024 I went back to the hand. In ",
          { text: "Poetic Form", href: "/work/poeticform" },
          ", a gesture turns a digital stone that began as a Song dynasty poem.",
        ],
      },
      {
        p: [
          "Then, in London in early 2025, four of us built a soft robot called Retreating Bloom. It asks for no gesture at all. A camera counts the people in front of it. The more people it sees, the further a motor pulls the flower in, and a ring of light dims with it. I was asking how a robot could respond to a person in a way that feels organic rather than mechanistic.",
        ],
      },
      {
        p: [
          "The distance between bodies has its own field of study. The anthropologist Edward Hall named it proxemics in the 1960s, and ",
          { text: "Saul Greenberg and colleagues", href: "https://doi.org/10.1145/1897239.1897250" },
          " turned it into five things a system can sense: distance, orientation, movement, identity and location. In most of their examples, coming closer gives you more: more detail, more connection, more control. Our flower does the opposite. You come closer, and there is less of it. It sensed very little, only that people were there. The meaning came from the direction of the answer.",
        ],
      },
      { h: "From command to presence" },
      {
        p: [
          "Looking back, the input kept getting quieter. First a whole body, then a hand, then a signal under the skin, and at last only being there. Each step asks less of the person, and each step asks more of the designer. A gesture is something you give. Presence is something a system takes, so it has to be answered with care.",
        ],
      },
      {
        p: [
          "In 2005 ",
          { text: "Petra Sundström, Anna Ståhl and Kristina Höök", href: "https://doi.org/10.1145/1056808.1057078" },
          " described an affective loop: a gesture that carries a feeling, a response in colour and shape, and a person drawn further in by both body and mind. That is close to what I was looking for.",
        ],
      },
      {
        p: [
          "It began with a machine that followed the body. Four years later there was a flower that moved away from it. The sensors changed each time. What connects these works is emotion.",
        ],
      },
      { h: "The next controller" },
      {
        p: [
          "Now the machine on the other side is learning too. For most of the history of computing, people learned the language of the machine: the command, the click, the swipe. With AI the learning starts to run the other way. A system can read a hand, a pause, a change in the voice, and make its own guess about what they mean.",
        ],
      },
      {
        p: [
          "So picture a room with no screen in it. You come in tired, and the room knows before you say so. The light lowers. Nothing was pressed. It could be the kindest interface ever made, or the most invasive one, and the technology in both rooms would be the same. The difference is whether you were asked, and whether you can say no.",
        ],
      },
      {
        p: [
          "McLuhan's warning belongs in that room, and so does Haraway's responsibility. The controller of the future is not an object that we hold. It is warm, it gets tired, and it has a heartbeat. The body is the new controller, and it should stay in control.",
        ],
      },
    ],
    references: [
      { text: "Clark, A. (2000). Natural born cyborgs? Edge.", href: "https://edge.org/node/21088" },
      { text: "Clark, A. and Chalmers, D. J. (1998). The extended mind. Analysis, 58(1), 7 to 19.", href: "https://doi.org/10.1093/analys/58.1.7" },
      { text: "Fairclough, S. H. (2009). Fundamentals of physiological computing. Interacting with Computers, 21, 133 to 145.", href: "https://doi.org/10.1016/j.intcom.2008.10.011" },
      { text: "Google Design. A new interaction language.", href: "https://design.google/library/a-new-interaction-language/" },
      { text: "Greenberg, S., Marquardt, N., Ballendat, T., Diaz-Marino, R. and Wang, M. (2011). Proxemic interactions: the new ubicomp? interactions, 18(1), 42 to 50.", href: "https://doi.org/10.1145/1897239.1897250" },
      { text: "Haraway, D. (1985). A cyborg manifesto: science, technology, and socialist-feminism in the late twentieth century. Read in excerpt.", href: "https://faculty.uca.edu/rnovy/Haraway--A%20Cyborg%20Manifesto.htm" },
      { text: "Höök, K. Affective computing. The Encyclopedia of Human-Computer Interaction, 2nd edition. Interaction Design Foundation.", href: "https://ixdf.org/literature/book/the-encyclopedia-of-human-computer-interaction-2nd-ed/affective-computing" },
      { text: "Klemmer, S. R., Hartmann, B. and Takayama, L. (2006). How bodies matter: five themes for interaction design. DIS 2006, 140 to 149.", href: "https://doi.org/10.1145/1142405.1142429" },
      { text: "Krueger, M. W. (1977). Responsive environments. AFIPS National Computer Conference, 423.", href: "https://doi.org/10.1145/1499402.1499476" },
      { text: "McLuhan, M. (1964). Understanding media: the extensions of man. Read in excerpt.", href: "https://web.mit.edu/21l.015/fall98/classes/mcluhan.html" },
      { text: "Riley v. California, 573 U.S. 373 (2014).", href: "https://openbooks.lib.msu.edu/cj275/chapter/riley-v-california-2014/" },
      { text: "Sundström, P., Ståhl, A. and Höök, K. (2005). eMoto: affectively involving both body and mind. CHI 2005 Extended Abstracts, 2005 to 2008.", href: "https://doi.org/10.1145/1056808.1057078" },
      { text: "Svanæs, D. (2013). Interaction design for and with the lived body. ACM Transactions on Computer-Human Interaction, 20(1).", href: "https://doi.org/10.1145/2442106.2442114" },
    ],
  },
  {
    slug: "giving-data-and-sound-a-shape",
    date: "Dec 2026",
    title: "Giving data and sound a shape",
    summary: "What a shape keeps, what it loses, and why feeling is part of reading data.",
    cover: "/writing/covers/shape.webp",
    blocks: [
      { h: "A fire in rows" },
      {
        p: [
          "Start with one row. It holds a place, a time and a heat reading, taken by a satellite that was passing over. The row does not know the name of the hill. It does not know who was awake that night.",
        ],
      },
      {
        p: [
          "In August 2022 a wildfire burned on Jinyun Mountain in Chongqing, the city where I was studying. I went to the public satellite records of fires like it, took five years of them, from 2017 to 2021, and began to draw.",
        ],
      },
      { h: "How to read a fire" },
      {
        p: [
          "The first idea came from the film Arrival, where a whole sentence is written as one circle, with no first word and no last. A fire also has a shape in time. It begins, it spreads and it fades. So here is the legend. The centre is where a fire starts. The rays are its spread, up to a peak. The edge thins out where the fire does.",
        ],
      },
      {
        p: [
          "Read one, and it is a single event. Step back, and five years stand together like a forest made of the thing that burns forests. That work is ",
          { text: "Wildfire Whispers", href: "/work/wildfire-whispers" },
          ".",
        ],
      },
      {
        image: {
          src: "/play/highlights/wildfire-film.jpg",
          width: 1280,
          height: 720,
          alt: "A column of starbursts beside the words satellite detection",
          caption: "Wildfire Whispers, from the film",
        },
      },
      { h: "Read, or felt" },
      {
        p: [
          "I wanted to know if the same data could be felt rather than read, without losing its integrity. That sentence holds a real tension.",
        ],
      },
      {
        p: [
          { text: "Stephen Few", href: "https://ixdf.org/literature/book/the-encyclopedia-of-human-computer-interaction-2nd-ed/data-visualization-for-human-perception" },
          " gives data visualisation two jobs, making sense and communicating, and is wary of beauty that gets in the way of either. By that measure a bar chart beats my starbursts. If you need to compare two years, use the bars.",
        ],
      },
      {
        p: [
          "But reading is not all that happens in front of data. ",
          { text: "Helen Kennedy and Rosemary Hill", href: "https://doi.org/10.1177/0038038516674675" },
          " studied how people meet data in daily life and found that emotion is part of how they make sense of it, not noise around it. They call this the feeling of numbers. So feeling is not decoration added after the facts. It is one of the ways a person gets to the facts.",
        ],
      },
      {
        p: [
          "Memory is on the same side. In ",
          { text: "a small study of twenty students", href: "https://doi.org/10.1145/1753326.1753716" },
          ", charts with illustrations were read as accurately as plain ones, and they were remembered better two to three weeks later. The authors warn that a picture can also carry a bias with it. I keep both halves of that finding.",
        ],
      },
      {
        p: [
          "There are limits, and I want to be honest about them. Researchers who study ",
          { text: "data visceralization", href: "https://doi.org/10.1109/tvcg.2020.3030435" },
          ", data you experience at full scale, found that it works best when one unit of data is one unit of experience. A starburst on a poster is not the size of a fire. Another team tested whether ",
          { text: "graphics designed to create compassion", href: "https://doi.org/10.1145/3411764.3445637" },
          " lead people to give more. The effect was small at best. A strong image can hold someone's attention. I cannot claim that it changes what they do next.",
        ],
      },
      { h: "What the rows leave out" },
      {
        p: [
          "The designer I return to here is Giorgia Lupi, a partner at Pentagram. Lupi's ",
          { text: "data humanism", href: "https://giorgialupi.com/data-humanism-my-manifesto-for-a-new-data-wold" },
          " begins from a plain fact: data is made by people, so it is partial, and it carries their choices. The answer is not to hide this under a clean chart. It is to let the complexity in, draw slowly, and show what is uncertain.",
        ],
      },
      {
        p: [
          "You can see what that means in ",
          { text: "1,374 Days", href: "https://pentagram.com/work/1-374-days-my-life-with-long-covid/story" },
          ", Lupi's record of living with long Covid. It began as a private spreadsheet. On the page, days become brushstrokes, and each group of symptoms has its own colour. In ",
          { text: "another work", href: "https://www.dezeen.com/2025/08/19/dezeen-awards-judge-giorgia-lupi-five-projects/" },
          " a life is embroidered, one stitch for one day. Nothing in these pieces is there only to be pretty. Each mark stands for something that happened to someone, and the legend is an invitation to stay long enough to find it.",
        ],
      },
      {
        p: [
          "That is the taste I am trying to train in my own work. I like a graphic that is quiet from far away and generous up close. I like a legend that reads like a sentence. And I trust a drawing more when it tells me what it could not hold.",
        ],
      },
      {
        p: [
          { text: "Dietmar Offenhuber", href: "https://doi.org/10.1109/tvcg.2019.2934788" },
          " describes a gap between a data set and the thing it came from. Once a fire is a row, the smoke, the slope and the people on the mountain are gone.",
        ],
      },
      {
        p: [
          "Drawing cannot put them back. What it can do is admit that the gap is there. Wildfire Whispers has two parts that share one logic. The posters hold the record. The installation lets a hand move the fire. Neither is enough alone.",
        ],
      },
      { h: "A heart that listens" },
      {
        p: [
          "That same year I also worked with sound. In ",
          { text: "Mercury Records", href: "/craft/mercury-records" },
          ", I play the piano and a heart listens. Each note reaches its veins, its rotation and its glow. I made the music and the image by myself.",
        ],
      },
      {
        image: {
          src: "/play/highlights/mercury-records.jpg",
          width: 1080,
          height: 604,
          alt: "Hands on a keyboard beside a glowing heart",
          caption: "Mercury Records, 2022",
        },
      },
      {
        p: [
          "Artists have been looking for this for a long time. In the 1930s ",
          { text: "Oskar Fischinger", href: "https://www.tate.org.uk/tate-etc/issue-7-summer-2006/where-abstraction-and-comics-collide" },
          " animated abstract shapes so closely to music that they seem to play it. Science has taken the opposite road, turning data into sound. ",
          { text: "A review of 60 sonification projects", href: "https://doi.org/10.1371/journal.pone.0082491" },
          " counted 495 ways of linking a quantity to a sound. Pitch was by far the most common choice, and very few projects tested whether their choice worked.",
        ],
      },
      {
        p: [
          "That describes a habit. High becomes up, loud becomes big, and nobody checks. In Mercury Records one note does three things at once, so the test is whether they feel like one body or like three effects. The better question is not which parameter to move. It is what a heart would do if it heard this.",
        ],
      },
      { h: "The shape of a poem" },
      {
        p: [
          "Two years later the material was poetry. I read Song dynasty poems and asked what in them could be given a form. I settled on three things: mood, imagery and rhythm. In my notes from that spring I wrote that the goal was a workflow for the shape of a poem, one that really runs. It did, and six poems became the sculptures of ",
          { text: "Poetic Form", href: "/work/poeticform" },
          ".",
        ],
      },
      {
        image: {
          src: "/artist/story/sculptures.jpg",
          width: 800,
          height: 513,
          alt: "Six small sculptures on plinths, each below a line of poetry",
          caption: "Poetic Form, graduation exhibition, 2024",
        },
      },
      {
        p: [
          "There is a term close to this: data physicalization, ",
          { text: "an object whose geometry or material encodes data", href: "https://doi.org/10.1145/2702123.2702180" },
          ". You can walk around it, and you understand volume with your eyes and hands instead of decoding it from a screen. My sculptures borrow that strength, but they do not fully meet the definition. You cannot look at the stone and read the poem back. A poem does not contain numbers waiting to be measured. I had to interpret it first, and the shape records my interpretation.",
        ],
      },
      { h: "What comes back" },
      {
        p: [
          "At the Royal College of Art I returned to wildfire data, this time as a research poster about how land recovers after a severe fire. The first work was about the burning. This one was about what comes back.",
        ],
      },
      {
        p: [
          "Across these works I have come to ask the same three things of a shape. What does it keep? What does it lose? And can someone find their way back from it to the source? A chart is strong on the third. A sculpture is strong on the first. The choice depends on what a person needs in that moment, to compare or to stay.",
        ],
      },
      {
        p: [
          "This is data visualisation, or information visualisation. The data has been a fire, a piece of music and a poem. Each one began as something that happened, and became a row, a note or a line. My part is the way back: to give it a shape in which someone can find what happened.",
        ],
      },
    ],
    references: [
      { text: "Bateman, S., Mandryk, R. L., Gutwin, C. and others (2010). Useful junk? The effects of visual embellishment on comprehension and memorability of charts. CHI 2010, 2573 to 2582.", href: "https://doi.org/10.1145/1753326.1753716" },
      { text: "Dezeen (2025). Data is always a fragment of a story, says information designer Giorgia Lupi.", href: "https://www.dezeen.com/2025/08/19/dezeen-awards-judge-giorgia-lupi-five-projects/" },
      { text: "Dubus, G. and Bresin, R. (2013). A systematic review of mapping strategies for the sonification of physical quantities. PLoS ONE, 8(12).", href: "https://doi.org/10.1371/journal.pone.0082491" },
      { text: "Few, S. Data visualization for human perception. The Encyclopedia of Human-Computer Interaction, 2nd edition. Interaction Design Foundation.", href: "https://ixdf.org/literature/book/the-encyclopedia-of-human-computer-interaction-2nd-ed/data-visualization-for-human-perception" },
      { text: "Jansen, Y., Dragicevic, P., Isenberg, P. and others (2015). Opportunities and challenges for data physicalization. CHI 2015, 3227 to 3236.", href: "https://doi.org/10.1145/2702123.2702180" },
      { text: "Kennedy, H. and Hill, R. L. (2018). The feeling of numbers: emotions in everyday engagements with data and their visualisation. Sociology, 52(4), 830 to 848.", href: "https://doi.org/10.1177/0038038516674675" },
      { text: "Lee, B., Brown, D., Lee, B. and others (2020). Data visceralization: enabling deeper understanding of data using virtual reality. IEEE Transactions on Visualization and Computer Graphics.", href: "https://doi.org/10.1109/tvcg.2020.3030435" },
      { text: "Leslie, E. (2006). Where abstraction and comics collide. Tate Etc., issue 7.", href: "https://www.tate.org.uk/tate-etc/issue-7-summer-2006/where-abstraction-and-comics-collide" },
      { text: "Lupi, G. (2016). Data humanism: my manifesto for a new data world.", href: "https://giorgialupi.com/data-humanism-my-manifesto-for-a-new-data-wold" },
      { text: "Morais, L., Jansen, Y., Andrade, N. and Dragicevic, P. (2021). Can anthropographics promote prosociality? CHI 2021.", href: "https://doi.org/10.1145/3411764.3445637" },
      { text: "Offenhuber, D. (2019). Data by proxy: material traces as autographic visualizations. IEEE Transactions on Visualization and Computer Graphics.", href: "https://doi.org/10.1109/tvcg.2019.2934788" },
      { text: "Pentagram (2023). 1,374 Days: My Life with Long Covid. The New York Times.", href: "https://pentagram.com/work/1-374-days-my-life-with-long-covid/story" },
    ],
  },
  {
    slug: "nature-is-the-other-side-of-the-conversation",
    date: "Dec 2026",
    title: "Nature is not the background, it is the other side of the conversation",
    summary: "Fire, plants, a flower that withdraws, and the limits of speaking for them.",
    cover: "/writing/covers/nature.webp",
    blocks: [
      { h: "Fire as an image" },
      {
        p: [
          "Fire came first as an image. In 2021 a classmate and I projected flames for BURN and let a hand move them. The fire was beautiful and obedient. It had no side of its own.",
        ],
      },
      { h: "The mountain burned" },
      {
        p: [
          "The next summer the river valley I lived in went short of rain. Across eastern China ",
          { text: "high temperature warnings", href: "https://doi.org/10.1016/j.xinn.2023.100406" },
          " stayed in force for 41 days in a row. In Sichuan, the province next door, hydropower fell by half because the rivers were too low. From 17 to 26 August, fire burned in the forests of Chongqing. Jinyun Mountain was one of the places that burned.",
        ],
      },
      {
        p: [
          "It is tempting to call that a natural disaster. Climate scientists who studied the August heat and drought in the Yangtze valley put it at about ",
          { text: "a one in 662 year event", href: "https://doi.org/10.1038/s41612-024-00720-3" },
          ", and found that human influence had made it more than ten times as likely. Their study is about the heat and the drought, not about how one fire began. But the ground that fire found was partly our work.",
        ],
      },
      { h: "What we have done" },
      {
        p: [
          "The larger record is hard to read calmly. Around ",
          { text: "one million species", href: "https://www.unep.org/news-and-stories/press-release/natures-dangerous-decline-unprecedented-species-extinction-rates" },
          " of animals and plants are threatened with extinction. People have significantly altered three quarters of the land and about two thirds of the sea. The first cause on the list is how we use land and sea. The second is how much we take. Climate change comes third.",
        ],
      },
      {
        p: [
          "In about 2020, by ",
          { text: "one estimate in Nature", href: "https://doi.org/10.1038/s41586-020-3010-5" },
          ", the mass of everything people have made came to outweigh everything alive: more concrete, metal and plastic than forest, animal and human. Every week, on average, for each person on Earth, more than that person's own weight in new material is produced. And between 2003 and 2023 the number of ",
          { text: "extreme wildfires", href: "https://www.utas.edu.au/about/news-and-stories/articles/2024/extreme-bushfires-increasing-in-number-and-intensity" },
          " more than doubled.",
        ],
      },
      {
        p: [
          "I am a designer. I am trained to add things to that side of the scale, so I do not write this from outside.",
        ],
      },
      {
        p: [
          "Most of this damage makes no picture. ",
          { text: "Rob Nixon", href: "https://law.unimelb.edu.au/__data/assets/pdf_file/0008/3006539/Nixon%2C-Introduction%2C-Slow-Violence-and-the-Environmentalism-of-the-Poor-with-endnotes.pdf" },
          " calls it slow violence: harm that is gradual, delayed and out of sight, so that it is rarely seen as violence at all. For Nixon part of the difficulty is one of form, how to find images and stories for something so slow. That is a design problem. Nature has been answering us for a long time, in drought, in smoke and in silence. We called it weather.",
        ],
      },
      { h: "Taking the other side" },
      {
        p: [
          { text: "Wildfire Whispers", href: "/work/wildfire-whispers" },
          " came out of that August. I imagined a world where wildfire has a deep connection with people and animals, and where you can take the side of either one. As a New Human you protect the plants and animals. As an Animal you run from the flames and look for food. It is the same fire, and it means two different things.",
        ],
      },
      {
        p: [
          "Design school teaches you to begin with the user. ",
          { text: "Laura Forlano", href: "https://doi.org/10.1016/j.sheji.2017.08.001" },
          " traces how that human-centred habit has led the field since the 1980s, and why it struggles with problems like climate, where people are one part of a larger system. ",
          { text: "Elisa Giaccardi and Johan Redström", href: "https://doi.org/10.1162/desi_a_00612" },
          " ask what design should do when putting the human at the centre is no longer enough. The name for this direction is more-than-human design. I did not have that name in 2022. I had a fire with two sides.",
        ],
      },
      { h: "How a plant might answer" },
      {
        p: [
          "Later that year I worked with living plants. In ",
          { text: "Botanictrum", href: "/work/botanictrum" },
          ", a course project with two classmates, I worked on the concept and the interactive hardware, which wires plants to a panel of light. It is a prototype for an imagined future, not a measurement of what a plant feels. The question was how a plant might answer.",
        ],
      },
      {
        image: {
          src: "/artist/story/plants.jpg",
          width: 800,
          height: 600,
          alt: "Plants wired to a lit panel on a table",
          caption: "Botanictrum",
        },
      },
      {
        p: [
          "Two decisions shaped it. The first was to translate, not control. A dashboard would have turned the plant into a machine to monitor. The second was to respect plant time. People expect an answer at once, and a plant does not work that way.",
        ],
      },
      {
        p: [
          "Other people have asked the same question. ",
          { text: "Project Florence", href: "https://www.microsoft.com/en-us/research/project/project-florence/" },
          ", made at Microsoft Research, lets a person type a message to a plant. The feeling in the text becomes red or blue light, and a printed reply is written from the plant's electrical response and its surroundings. The team presents it as an artistic interpretation, and I think that honesty is its strength. ",
          { text: "A survey of human-plant interaction", href: "https://doi.org/10.1145/3532106.3533555" },
          " shows how wide this field has become, from art to bioengineering.",
        ],
      },
      {
        p: [
          "What I learned from Botanictrum is a warning about explanation. The more the interface tried to explain the plant, the less alive it felt. The strongest moments were the ones that only suggested something.",
        ],
      },
      { h: "When life becomes material" },
      {
        p: [
          "In 2023 the question became research. I am one of five authors of ",
          { text: "a paper on biodesign", href: "/writing" },
          ". It looks at 25 cases and asks what happens to the vitality of living things when they become part of a design. A material can be grown from fungus and then dried, and the organism that made it is gone from the product.",
        ],
      },
      {
        p: [
          { text: "Elvin Karana and colleagues", href: "https://doi.org/10.1017/btd.2023.10" },
          " describe another path: living artefacts, everyday things in which the organism stays alive while they are used. This moves the responsibility. If a thing is alive, using it also means looking after it. That is a harder brief than sustainability, because it does not end when the product is made.",
        ],
      },
      { h: "A flower answers" },
      {
        p: [
          "Then, in London, a flower answered. Retreating Bloom is a soft robot that four of us made in early 2025. You come closer, and it draws back.",
        ],
      },
      {
        p: [
          "It is not nature. It is a motor, a cord and a camera. But it gave us something the plants could not, a refusal that people can see at once. In most interactive work, technology leans towards the person. Here the flower had a limit, and the visitor had to notice it.",
        ],
      },
      {
        p: [
          "There are gentler ways to change who is listening. In ",
          { text: "Calling in our Corals", href: "https://experiments.withgoogle.com/calling-in-our-corals" },
          ", the public listens to recordings of reefs and marks the sounds of fish, so that scientists can follow how a reef recovers. People do not speak for the reef. They learn to hear it.",
        ],
      },
      { h: "From flames to regrowth" },
      {
        p: [
          "Around the same time I went back to wildfire once more, for a poster on how land recovers after a severe fire. I had started with flames and arrived at regrowth.",
        ],
      },
      {
        image: {
          src: "/thumbnails/pulse.jpg",
          width: 1600,
          height: 1130,
          alt: "Research poster titled Living with wildfire",
          caption: "Living with Wildfire, Royal College of Art, 2025",
        },
      },
      { h: "Who is speaking" },
      {
        p: [
          "There is a problem in all of this, and I would rather name it. Every one of these works was made by people, for people to look at. The plant did not ask for a panel of light. ",
          { text: "Iohanna Nicenboim and co-authors", href: "https://doi.org/10.1080/07370024.2023.2283535" },
          " write about the same difficulty: designers cannot fully step out of the centre, so decentring is something you keep practising rather than something you finish. They offer a question I now put to my own work. What has been moved out of the centre, and what is taken into account instead?",
        ],
      },
      {
        p: [
          "In BURN, nothing had been. In Wildfire Whispers, an animal had a side. In Botanictrum, the plant had its own time. In Retreating Bloom, the flower could say no.",
        ],
      },
      {
        p: [
          "This is biodesign, and more-than-human design. In these works nature is the subject, and it responds to people. None of them will cool a river or bring back a species. What they can do is smaller, and I think it comes first. They can make a person stop, in front of a fire or a flower, and notice that someone else is in the room.",
        ],
      },
    ],
    references: [
      { text: "Chang, M., Shen, C., Maheshwari, A., Danielescu, A. and Yao, L. (2022). Patterns and opportunities for the design of human-plant interaction. DIS 2022, 925 to 948.", href: "https://doi.org/10.1145/3532106.3533555" },
      { text: "Chen, D., Qiao, S., Yang, J. and others (2024). Contribution of anthropogenic influence to the 2022-like Yangtze River valley compound heatwave and drought event. npj Climate and Atmospheric Science, 7.", href: "https://doi.org/10.1038/s41612-024-00720-3" },
      { text: "Elhacham, E., Ben-Uri, L., Grozovski, J. and others (2020). Global human-made mass exceeds all living biomass. Nature, 588, 442 to 444.", href: "https://doi.org/10.1038/s41586-020-3010-5" },
      { text: "Forlano, L. (2017). Posthumanism and design. She Ji, 3(1), 16 to 29.", href: "https://doi.org/10.1016/j.sheji.2017.08.001" },
      { text: "Giaccardi, E. and Redström, J. (2020). Technology and more-than-human design. Design Issues, 36(4), 33 to 44.", href: "https://doi.org/10.1162/desi_a_00612" },
      { text: "IPBES (2019). Nature's dangerous decline unprecedented, species extinction rates accelerating. UN Environment Programme press release.", href: "https://www.unep.org/news-and-stories/press-release/natures-dangerous-decline-unprecedented-species-extinction-rates" },
      { text: "Karana, E., McQuillan, H., Rognoli, V. and Giaccardi, E. (2023). Living artefacts for regenerative ecologies. Research Directions: Biotechnology Design, 1.", href: "https://doi.org/10.1017/btd.2023.10" },
      { text: "Nicenboim, I., Oogjes, D., Biggs, H. and Nam, S. (2023). Decentering through design: bridging posthuman theory with more-than-human design practices. Human-Computer Interaction.", href: "https://doi.org/10.1080/07370024.2023.2283535" },
      { text: "Nixon, R. (2011). Slow violence and the environmentalism of the poor. Harvard University Press. Introduction.", href: "https://law.unimelb.edu.au/__data/assets/pdf_file/0008/3006539/Nixon%2C-Introduction%2C-Slow-Violence-and-the-Environmentalism-of-the-Poor-with-endnotes.pdf" },
      { text: "Simpson, S., Shodipo, M. and Erasmus, D. (2023). Calling in our Corals. Experiments with Google.", href: "https://experiments.withgoogle.com/calling-in-our-corals" },
      { text: "Steiner, H., Johns, P., Roseway, A. and others (2017). Project Florence: a plant to human experience. CHI 2017 Extended Abstracts, 1415 to 1420.", href: "https://doi.org/10.1145/3027063.3052550" },
      { text: "Sun, H., Duan, S., Huang, K., Wang, Y. and Zhu, Y. (2024). Dynamic classification framework based on bio-vitality. Cumulus Beijing 2023, 63 to 69.", href: "https://cumulusassociation.org/wp-content/uploads/2025/03/Beijing-2024_Cumulus_proceedings_parallel.pdf" },
      { text: "University of Tasmania (2024). Extreme bushfires increasing in number and intensity. On Cunningham and colleagues, Nature Ecology and Evolution.", href: "https://www.utas.edu.au/about/news-and-stories/articles/2024/extreme-bushfires-increasing-in-number-and-intensity" },
      { text: "Yin, Z., Zhou, B., Duan, M., Chen, H. and Wang, H. (2023). Climate extremes become increasingly fierce in China. The Innovation, 4(2).", href: "https://doi.org/10.1016/j.xinn.2023.100406" },
    ],
  },
  {
    slug: "rewriting-chinese-tradition-with-new-technology",
    date: "Dec 2026",
    title: "Rewriting Chinese tradition with new technology",
    summary: "From copying a seal by hand to stones that no water has touched.",
    cover: "/writing/covers/stone.webp",
    blocks: [
      { h: "Copying a seal" },
      {
        p: [
          "At Sichuan Fine Arts Institute I learned calligraphy and seal carving. The training starts with copying. My seal was a copy too, carved in reverse so that it would print the right way round.",
        ],
      },
      {
        p: [
          "From outside, copying can look like the opposite of making something new. In Chinese calligraphy it is the way in. ",
          { text: "Xiongbo Shi", href: "https://doi.org/10.5406/jaesteduc.54.4.0089" },
          " describes two ways of learning from earlier masters: linmo, copying the work by hand, and dutie, reading and contemplating the original. Shi also makes a point that opens up the word tradition. The past in calligraphy is not a fixed set of rules. It is a collection that keeps growing, and each generation adds to it.",
        ],
      },
      {
        p: [
          "Copying also trains the body. ",
          { text: "Dawn Delbanco", href: "https://www.metmuseum.org/essays/chinese-calligraphy" },
          ", writing for the Metropolitan Museum, compares the calligrapher to a dancer, who learns the steps first and finds freedom inside them. With a seal the lesson is even more physical. The stone does not let you undo a cut.",
        ],
      },
      { h: "Moving the characters" },
      {
        p: [
          "In 2022 I began to move the characters. ",
          { text: "Solar Terms", href: "/craft#cat-motion-and-film" },
          " takes five points of the old Chinese calendar, from the Beginning of Winter to Rain Water, and draws each name as rounded shapes that move. The same year I drew ",
          { text: "a tiger", href: "/craft/year-of-the-tiger-2022" },
          " for the Year of the Tiger, printed it in layers of colour and sent it to friends.",
        ],
      },
      {
        image: {
          src: "/play/highlights/solar-terms.jpg",
          width: 1440,
          height: 1080,
          alt: "The characters for Beginning of Winter drawn as rounded white shapes",
          caption: "Solar Terms, 2022",
        },
      },
      {
        p: [
          "A Chinese character is already halfway to a picture. ",
          { text: "Xu Bing", href: "https://studiointernational.com/an-exhibition-to-see-landscape-landscript-nature-as-language-in-the-art-of-xu-bing" },
          " builds whole landscapes from this: in his landscripts, the word for tree stands where the tree would be, and the painting can be read as well as seen. My experiment was smaller. The question it raises is how far a character can move and soften before it stops being a word. The limit is legibility, and it is a useful one, because it keeps the form tied to its meaning.",
        ],
      },
      { h: "Reading the poems" },
      {
        p: [
          "In 2024 I chose Song dynasty poems for my graduation work, ",
          { text: "Poetic Form", href: "/work/poeticform" },
          ". I am in awe of them. A few lines hold a season, a room and a person who has just left it, and something in me answers. That feeling is why I wanted to bring them to a computer, and also why I was careful. Science and art could meet here, but the poem had to stay the elder of the two.",
        ],
      },
      {
        p: [
          "I did not want to illustrate them. I read each poem for its mood, its imagery and its rhythm, wrote that reading down as a structure, and worked with AI to look for a form.",
        ],
      },
      {
        p: [
          "The easy way is to give a model the poem and take the picture. What comes back is often a style: ink, mist, a small figure in a boat. It looks Chinese, and it could belong to any poem. So the interpretation had to come first, in fields I could see and change, such as emotion, object, material and perspective.",
        ],
      },
      {
        p: [
          "Training the model taught me the same lesson from the other side. My first round of labels was only about 80 percent accurate, so I labelled the images again and retrained. A model learns a tradition through the words someone attaches to it. Labelling is slow, careful looking, and in that it is close to copying a seal.",
        ],
      },
      { h: "Stones without water" },
      {
        p: [
          "The search also led to Taihu stones, the scholar stones of Chinese gardens. Water wears them into hollows, and people have long looked into them and seen mountains. ",
          { text: "My digital stones", href: "/craft/digital-taihu" },
          " look like metal and ice. No water touched them. They stand on a lake that exists only on a screen, and a hand can turn them.",
        ],
      },
      {
        image: {
          src: "/craft/digital-taihu/pair.jpg",
          width: 1600,
          height: 1200,
          alt: "Two digital Taihu stones, one in translucent blue and one in chrome",
          caption: "Digital Taihu Stone",
        },
      },
      {
        p: [
          "I am not the first to remake these stones. ",
          { text: "Zhan Wang", href: "https://www.metmuseum.org/art/collection/search/73294" },
          " pressed sheets of stainless steel over a real scholar's rock, welded them together and polished away the seams. The Metropolitan Museum reads the work as a question about what counts as tradition and how it stays alive. In 2026 ",
          { text: "Daniel Stempfer and Tobias Klein", href: "https://doi.org/10.1145/3829215.3843683" },
          " scanned a Taihu stone and turned its surface into instructions for a printed weave, treating the rock as a kind of punch card written by erosion.",
        ],
      },
      {
        p: [
          "The stones themselves never stood still either. ",
          { text: "A recent study", href: "https://doi.org/10.1038/s40494-026-02894-w" },
          " compared 3D scans of Taihu stones from different dynasties and found that the later ones are more slender, with more holes and more complex forms. Taste changed, and the tradition changed with it.",
        ],
      },
      {
        p: [
          "Each version moves the author. In the garden, water is the author, and a person chooses. In steel, the artist follows the rock. On my screen there is no rock underneath. What remains is the way of looking: you turn the stone, and you look for a mountain.",
        ],
      },
      { h: "From the screen to the room" },
      {
        p: [
          "Six of the poems left the screen and became sculptures. They were shown in Chongqing, and then in Chengdu that summer.",
        ],
      },
      {
        p: [
          "A digital file can be printed a thousand times, and a hand-carved seal cannot. ",
          { text: "Amit Zoran and Leah Buechley", href: "https://doi.org/10.1162/leon_a_00477" },
          " see this as the central tension between craft and digital fabrication, and they worked with it by breaking a handmade piece and rebuilding it with a 3D print, leaving the damage visible. My sculptures do not solve that tension. What makes each of them single is the reading behind it. Another person, reading the same poem, would arrive at another stone.",
        ],
      },
      { h: "Continuing, and changing" },
      {
        p: [
          "Shi closes his essay with an old idea, tongbian: to continue and to change, as one movement. I find it more useful than asking whether a work is traditional or modern. It asks two things of me. Do I know the old form well enough to continue it? And is there a reason for the change, beyond a new tool being available?",
        ],
      },
      {
        p: [
          "The seal was a copy. The stones are not. I learned the old forms by hand first, and then I rewrote them.",
        ],
      },
    ],
    references: [
      { text: "Delbanco, D. (2008). Chinese calligraphy. The Metropolitan Museum of Art.", href: "https://www.metmuseum.org/essays/chinese-calligraphy" },
      { text: "Gan, J., Liu, J., Wen, C., Yang, Y. and Li, K. (2026). Research on digital atlas construction and identification for Taihu stones. npj Heritage Science, 14.", href: "https://doi.org/10.1038/s40494-026-02894-w" },
      { text: "Shi, X. (2020). Being a disciple of the past: the tradition and creativity in Chinese calligraphy criticism. Journal of Aesthetic Education, 54(4), 89 to 100.", href: "https://doi.org/10.5406/jaesteduc.54.4.0089" },
      { text: "Stempfer, D. and Klein, T. (2026). Erosion as instruction: translating scholar's rocks into computational weaves.", href: "https://doi.org/10.1145/3829215.3843683" },
      { text: "Stuart, J. (2013). An exhibition to see: Landscape Landscript, nature as language in the art of Xu Bing. Studio International.", href: "https://studiointernational.com/an-exhibition-to-see-landscape-landscript-nature-as-language-in-the-art-of-xu-bing" },
      { text: "Zhan Wang (2001). Stainless steel scholar's rock. The Metropolitan Museum of Art.", href: "https://www.metmuseum.org/art/collection/search/73294" },
      { text: "Zoran, A. and Buechley, L. (2012). Hybrid reassemblage: an exploration of craft, digital fabrication and artifact uniqueness. Leonardo, 46(1), 4 to 10.", href: "https://doi.org/10.1162/leon_a_00477" },
    ],
  },
  {
    slug: "ai-is-a-collaborator-and-i-still-question-it",
    date: "Dec 2026",
    title: "AI is a collaborator, and I still question it",
    summary: "Why the most useful AI partner is one that slows you down at the right moment.",
    cover: "/writing/covers/ai.webp",
    blocks: [
      { h: "A note about graffiti" },
      {
        p: [
          "In 2023, on a board about graffiti, I left myself a note: the freedom of graffiti, can AI understand it? The relationship between people and AI is a subject I have kept returning to.",
        ],
      },
      { h: "Clumsy machines" },
      {
        p: [
          "The first model I trained could not write a sentence. Before chatbots were everywhere, I learned StyleGAN beside a senior student in the lab, and fed it pictures of graffiti. It gave back small squares, 256 pixels wide, that had the colours of a wall and none of the reasons for painting one.",
        ],
      },
      {
        p: [
          "Also in 2023 I made ",
          { text: "AISEE", href: "/craft#cat-motion-and-film" },
          ", an AI film finished in 48 hours. The tools were clumsy, and a lot of what came out was what people now call slop. When I asked a chatbot for project ideas, it was fast. It could fill a page before I had finished a thought. But the ideas were rarely specific. They walked around the point and did not touch it.",
        ],
      },
      {
        image: {
          src: "/play/highlights/isee-16x9.jpg",
          width: 1280,
          height: 720,
          alt: "A silhouetted figure facing a burnt orange river landscape, seen through a dark frame",
          caption: "AISEE, 2023",
        },
      },
      {
        p: [
          "I am glad I met AI when it was bad at things. It taught me to look at the output before I looked at the promise.",
        ],
      },
      { h: "Which one is faithful" },
      {
        p: [
          "The next year I worked with AI on something I loved. For ",
          { text: "Poetic Form", href: "/work/poeticform" },
          ", it gave me one variation of a poem after another. It never told me which one was faithful. That was my part: to read the poem, choose the images, and decide which ones deserved to become sculptures.",
        ],
      },
      {
        image: {
          src: "/work/poeticform/case/poem-sculpture-collage.jpg",
          width: 2200,
          height: 1237,
          alt: "A grid of generated sculpture variations",
          caption: "Poetic Form, generated variations",
        },
      },
      {
        p: [
          "A single prompt gave me decorative pictures with no traceable link to the poem. So I changed the order of the work. I wrote my reading of the poem down first, as a set of variables, and only then asked the model for images. If a result was wrong, I could see whether the reading or the generation had failed.",
        ],
      },
      {
        p: [
          "Later research suggests why that order matters. In ",
          { text: "an experiment with 60 people", href: "https://doi.org/10.1145/3613904.3642919" },
          ", those who sketched ideas with an AI image generator produced fewer ideas, with less variety, and held on more tightly to the first example they saw. Designers call this fixation. ",
          { text: "A study of short stories", href: "https://doi.org/10.1126/sciadv.adn5290" },
          " found that AI ideas made individual writers seem more creative, while the stories as a group became more alike. One person gains, and the whole field narrows. Abundance is not the same as range.",
        ],
      },
      {
        p: [
          "The writer ",
          { text: "Ted Chiang", href: "https://www.newyorker.com/culture/the-weekend-essay/why-ai-isnt-going-to-make-art" },
          " makes the strongest case against all this. Art, Chiang argues, is made of a great many choices, large and small, and a short prompt makes only a few of them. The machine fills in the rest with an average. I do not think this closes the door, and Chiang leaves it open for artists who work slowly and choose again and again. It does tell me where to stand. The part I hand over is the part I no longer decide.",
        ],
      },
      { h: "Where it breaks down" },
      {
        p: [
          "Then I looked at how other designers work with it. Zixiang Feng and I ran workshops on speculative design with generative AI, and watched where the collaboration broke down. In ",
          { text: "our paper", href: "https://doi.org/10.1007/978-3-032-13187-4_7" },
          " we name three points of friction. The image drifts away from the idea. The designer loses their hold on the thinking when the exchange is slow and clumsy. And unstable results stall the work.",
        ],
      },
      {
        p: [
          "The second one worries me most, because it is quiet. ",
          { text: "A survey of 319 knowledge workers", href: "https://doi.org/10.1145/3706598.3713778" },
          " found that the more people trusted the AI, the less critical thinking they reported. The more they trusted themselves, the more they reported. Their effort also moved, from finding information to checking it, and from doing a task to looking after it. In ",
          { text: "a trial by Anthropic", href: "https://www.anthropic.com/research/AI-assistance-coding-skills" },
          ", engineers who learned a new tool with AI help scored lower on a quiz afterwards than those who worked by hand, about 50 percent against 67. How they used it mattered. The ones who kept asking why held on to more than the ones who handed the work over.",
        ],
      },
      { h: "A new material" },
      {
        p: [
          "There is a larger way to see this. In ",
          { text: "Steam, Steel, and Infinite Minds", href: "https://www.notion.com/blog/steam-steel-and-infinite-minds-ai" },
          ", Ivan Zhao, who co-founded Notion, calls AI the miracle material of our time, as steel was for an earlier one. The part I keep is the story of the factories. When steam arrived, owners first took out the waterwheel, put an engine in its place, and left everything else as it was. Little changed. The gains came when they redesigned the whole factory around the new power. Zhao thinks we are still at the waterwheel, with chatbots attached to tools that were made for another age.",
        ],
      },
      {
        p: [
          "I think design is at the waterwheel too. Asking a model for ten more pictures is an engine in an old mill. The real question is what a studio, a classroom or a conversation looks like when it is drawn again from the ground.",
        ],
      },
      {
        p: [
          "I part from the essay in one place. Zhao would rather have people supervise the work from above than stand inside every step of it. For code, which can be tested, I can see it. But nobody can run a test on a poem. Where the result cannot be checked, the person has to stay close, because the checking is the work.",
        ],
      },
      {
        p: [
          { text: "Kevin Kelly", href: "https://www.ted.com/ideas/why-we-need-to-create-ais-that-think-in-ways-that-we-cant-even-imagine/" },
          " helps me with the other half. Kelly suggests that AI could stand for alien intelligence: human thinking is one species among many, and the most valuable machines will be the ones that think differently from us. If that is right, a collaborator that agrees with me is a waste of a stranger.",
        ],
      },
      { h: "A critical ally" },
      {
        p: [
          "In 2025, while researching my final project in London, I wrote on a whiteboard that AI should collaborate, not replace humans. On the same board I tried new names for its role in teaching: co thinker, critical ally.",
        ],
      },
      {
        p: [
          { text: "Advait Sarkar", href: "https://doi.org/10.1145/3649404" },
          " at Microsoft Research has a sharper word, provocateur. An assistant finishes your report. A provocateur asks where your argument is thin and what you have assumed. Sarkar points to Edward de Bono's Six Thinking Hats as one way to give those questions different voices.",
        ],
      },
      {
        p: [
          "That is the method behind ",
          { text: "Co Cerebral", href: "/work/co-cerebral" },
          ". Six AI roles each speak from a different angle: facts, emotion, critique, optimism, creativity and process. A group can compare how an answer is formed before it decides.",
        ],
      },
      {
        image: {
          src: "/home/co-cerebral.jpg",
          width: 870,
          height: 800,
          alt: "The Co Cerebral agent, a soft round character",
          caption: "Co Cerebral",
        },
      },
      {
        p: [
          "The important decision was a constraint. An open chat gives one fluent reply, and a fluent reply looks finished. Six voices that disagree do not. I have not yet tested whether a group reasons better with six roles than with an open chat. That is the next study, and until then it is a design argument, not a result.",
        ],
      },
      { h: "Friction, on purpose" },
      {
        p: [
          "With four others at the Royal College of Art I also worked on the opposite move. Reflect AI is a concept that slows a student down. It adds moments to check a source and to ask whose argument this is.",
        ],
      },
      {
        p: [
          "In product design, friction is usually the thing you remove. There is good evidence for putting some back. ",
          { text: "Zana Buçinca and colleagues", href: "https://doi.org/10.1145/3449287" },
          " tested interfaces that make people think before they accept an AI suggestion. People relied less on wrong answers. They also liked those designs the least. This is the real difficulty, and it is not a technical one: the version that helps you most may be the version you enjoy least.",
        ],
      },
      {
        p: [
          "The industry is working on the same problem in its own words. Google's ",
          { text: "People + AI Guidebook", href: "https://pair.withgoogle.com/chapter/People%20+%20AI%20Guidebook%20-%20Explainability%20+%20Trust.pdf" },
          " speaks of calibrated trust, which means knowing when to rely on a system and when to rely on yourself. ",
          { text: "Jay Tan", href: "https://microsoft.design/articles/outcomes-over-output-designing-shared-cognition/" },
          " at Microsoft Design writes about productive friction and about supporting thought instead of throughput. The terms differ, and the question under them is the same: where should the machine wait for the person?",
        ],
      },
      { h: "What I ask of a collaborator" },
      {
        p: [
          "I now look for four things when I design with AI, or for it. It shows how it got there. It offers more than one answer. It leaves the last decision to a person, at a point where that decision still matters. And it can be told that it is wrong.",
        ],
      },
      {
        p: [
          "One project invites AI into the conversation. The other asks people to pause before they accept it. AI should be collaborative, not replace humans, and a good collaborator can be questioned.",
        ],
      },
    ],
    references: [
      { text: "Buçinca, Z., Malaya, M. B. and Gajos, K. Z. (2021). To trust or to think: cognitive forcing functions can reduce overreliance on AI in AI-assisted decision-making. Proceedings of the ACM on Human-Computer Interaction, 5.", href: "https://doi.org/10.1145/3449287" },
      { text: "Chiang, T. (2024). Why A.I. isn't going to make art. The New Yorker, 31 August.", href: "https://www.newyorker.com/culture/the-weekend-essay/why-ai-isnt-going-to-make-art" },
      { text: "Doshi, A. R. and Hauser, O. P. (2024). Generative AI enhances individual creativity but reduces the collective diversity of novel content. Science Advances, 10(28).", href: "https://doi.org/10.1126/sciadv.adn5290" },
      { text: "Google PAIR. People + AI Guidebook: explainability and trust.", href: "https://pair.withgoogle.com/chapter/People%20+%20AI%20Guidebook%20-%20Explainability%20+%20Trust.pdf" },
      { text: "Kelly, K. (2017). Why we need to create AIs that think in ways that we can't even imagine. TED Ideas, from The Inevitable.", href: "https://www.ted.com/ideas/why-we-need-to-create-ais-that-think-in-ways-that-we-cant-even-imagine/" },
      { text: "Lee, H., Sarkar, A., Tankelevitch, L. and others (2025). The impact of generative AI on critical thinking. CHI 2025.", href: "https://doi.org/10.1145/3706598.3713778" },
      { text: "Sarkar, A. (2024). AI should challenge, not obey. Communications of the ACM, 67(10), 18 to 21.", href: "https://doi.org/10.1145/3649404" },
      { text: "Shen, J. H. and Tamkin, A. (2026). How AI assistance impacts the formation of coding skills. Anthropic.", href: "https://www.anthropic.com/research/AI-assistance-coding-skills" },
      { text: "Tan, J. (2025). Outcomes over output: designing shared cognition. Microsoft Design.", href: "https://microsoft.design/articles/outcomes-over-output-designing-shared-cognition/" },
      { text: "Wadinambiarachchi, S., Kelly, R. M., Pareek, S., Zhou, Q. and Velloso, E. (2024). The effects of generative AI on design fixation and divergent thinking. CHI 2024.", href: "https://doi.org/10.1145/3613904.3642919" },
      { text: "Zhao, I. (2025). Steam, Steel, and Infinite Minds. Notion.", href: "https://www.notion.com/blog/steam-steel-and-infinite-minds-ai" },
      { text: "Zhu, Y. and Feng, Z. (2026). Speculative design meets AI: exploring creative dynamics through co-speculative workshops. HCI International 2025, LNCS 16346, 91 to 102.", href: "https://doi.org/10.1007/978-3-032-13187-4_7" },
    ],
  },
  {
    slug: "memory-and-archives",
    date: "Dec 2026",
    title: "Memory and archives",
    summary: "A dead moon, a life, a painted wall, the first chatbots, and what it means to keep them.",
    cover: "/writing/covers/memory.webp",
    blocks: [
      { h: "A moon" },
      {
        p: [
          "The first archive I made was for something that had not died. In the spring of 2022 I imagined people in the year 3049 looking back at the moon. In ",
          { text: "LUNACY", href: "/work/lunacy" },
          ", they keep records of it, with numbers, tables and codes, because it was once alive. One line runs through the work: the moon, born from civilization, died in measurement.",
        ],
      },
      {
        image: {
          src: "/work/lunacy/results/eagle-l2vouo99b87gv.jpg",
          width: 1600,
          height: 1723,
          alt: "A black archive card titled Life Archive of Luna",
          caption: "LUNACY, archive card, 2022",
        },
      },
      {
        p: [
          { text: "Anthony Dunne and Fiona Raby", href: "https://muse.jhu.edu/book/28148" },
          " describe this kind of work as speculative design, objects made to open a debate about the future and not to predict it. An archive suits the method well, because it looks so factual. ",
          { text: "Carolyn Kirschner's Archive of Impossible Objects", href: "https://carolyn-kirschner.com/Archive-of-Impossible-Objects" },
          ", made with Dunne and Raby, uses the same trust: a set of globes, carefully built, for worlds that do not exist.",
        ],
      },
      {
        p: [
          "LUNACY taught me that an archive is never only storage. Every field on the card is a decision about what counts. The people of 3049 have the moon's numbers, and that is all they have. ",
          { text: "Marlene Manoff", href: "https://doi.org/10.1353/pla.2004.0015" },
          " surveys how far this idea has travelled, from Derrida and Foucault into history and library science. What they share is a concern with how the record is made, and with what becomes of it.",
        ],
      },
      { h: "A life" },
      {
        p: [
          "A year later the subject was a person. For Massbot, a student proposal about digital legacy, I wrote down one need: to share the life stories of ordinary people. I also wrote that I should choose carefully which technology is allowed to do that. It stayed on paper, six pages that were never built.",
        ],
      },
      {
        p: [
          "The second line matters more now than it did then. In 2009 ",
          { text: "Michael Massimi and Andrea Charise", href: "https://doi.org/10.1145/1520340.1520349" },
          " asked what happens to interaction when the user is no longer alive, and proposed that design should take mortality into account from the start. They called it thanatosensitivity. When ",
          { text: "William Odom and colleagues", href: "https://doi.org/10.1145/2207676.2207723" },
          " took three devices for digital inheritance into family homes, they found that families wanted to treat their archives in ways the technology did not support.",
        ],
      },
      {
        p: [
          "Now the question is no longer theoretical. ",
          { text: "Tomasz Hollanek and Katarzyna Nowaczyk-Basińska", href: "https://doi.org/10.1007/s13347-024-00744-w" },
          " study services that let you talk to a simulation of someone who has died. They separate three people whom a designer can easily treat as one: the person whose data it is, the person who holds the data, and the person who will talk to the result. Each can want something different. They ask for consent on both sides, and for a respectful way to retire the simulation. If I went back to my six pages, I would begin with that separation.",
        ],
      },
      { h: "A wall" },
      {
        p: [
          "At the same time I was looking at walls. People live inside their phones, I noted, and miss the city around them. ",
          { text: "SprayScape", href: "/work/sprayscape" },
          " began there, as a community for graffiti. Paint gets covered. So the project grew into an archive that keeps the artist, the place and the time with each piece, and shows the work on its wall again.",
        ],
      },
      {
        image: {
          src: "/artist/story/sprayscape.jpg",
          width: 800,
          height: 450,
          alt: "A painted brick wall seen through the SprayScape mixed reality view",
          caption: "SprayScape, 2024",
        },
      },
      {
        p: [
          "How quickly does paint disappear? ",
          { text: "Lachlan MacDowall", href: "https://doi.org/10.25765/sauc.v2i2.53" },
          " photographed one site almost every day for about 600 days. The record holds 186 pieces by 73 artists, and most of them lasted less than three weeks. Online, the photographs can last far longer than the paint. ",
          { text: "Ulrich Blanché", href: "https://nuartjournal.com/issues/space-is-the-place/street-art-and-photography-documentation-representation-interpretation" },
          " adds that a photograph of street art is never neutral. It is a record and an interpretation at once.",
        ],
      },
      {
        p: [
          "This shaped the main decision in SprayScape. A photo keeps the image, but it loses the wall, the size and the street. Mixed reality earned its place only because it could give some of that back. If scale and place were not part of the work, a good photograph would have been enough.",
        ],
      },
      {
        p: [
          "There is also the matter of who gets kept. ",
          { text: "Al Cunningham Rogers", href: "https://archivaria.ca/index.php/archivaria/article/view/13961" },
          " compares a city's official map of street art with a community archive, and shows that the official map leaves out political graffiti. An archive can forget on purpose.",
        ],
      },
      { h: "Whose pain" },
      {
        p: [
          "This is where the subject stops being gentle. The Haitian historian Michel-Rolph Trouillot argued that silence enters history at four points: when sources are made, when archives are assembled, when stories are told from them, and when someone decides what mattered. The archivist ",
          { text: "Jared Davidson", href: "https://overland.org.au/2020/05/silencing-the-past-reflections-on-remembering-and-forgetting" },
          " follows this through the records of German Samoa. Chinese labourers appear there mostly as a number, or as the word Kuli. The archive kept them, and it did not keep their names.",
        ],
      },
      {
        p: [
          { text: "Ariella Aïsha Azoulay", href: "https://hyperallergic.com/547296/connecting-museums-modern-art-colonialism-and-violence/" },
          " goes further. Many Western museums did not simply receive the objects they hold. Plunder on a huge scale is what brought those museums into being, and a class of experts grew up around the taken things to name them, sort them and explain them. The people who had made them became informants, if they were mentioned at all. The white room and the calm label are part of that history. They look neutral, and that is how they work.",
        ],
      },
      {
        p: [
          "It would be easy to stop there, with a finger pointed at someone else. But I was trained in art schools, one of them in London, and I know how the next step goes. A curator or a researcher finds a wound, gives it a title, a wall text and an opening night. The suffering goes in as someone's life and comes out as a theme. It has been narrated so well that nobody has to do anything about it.",
        ],
      },
      {
        p: [
          { text: "Eve Tuck and K. Wayne Yang", href: "https://doi.org/10.4135/9781544329611.n12" },
          " describe this appetite in the academy, which collects stories of pain from communities with less power and calls it knowledge. Their answer is refusal: some stories are not ours to take. ",
          { text: "Saidiya Hartman", href: "https://www.moma.org/momaorg/shared/pdfs/docs/learn/venus-in-two-acts-cassandra.pdf" },
          ", writing about enslaved women who survive only in the records of the people who harmed them, asks how to tell such a life without repeating the violence. Hartman imagines what might have been, says openly that it is imagined, and leaves the gaps as gaps.",
        ],
      },
      {
        p: [
          "I look at my own work again with this. LUNACY was safe, because a moon cannot be hurt by the way I tell it. Massbot and SprayScape were not. Before I archive anyone, I now want to answer three questions. Who gains from this record? Could the person in it have said no? And what should stay out, and be seen to stay out?",
        ],
      },
      { h: "A conversation" },
      {
        p: [
          "In December 2024, in London, I took a course called Archive as Methods. I made a small zine about chatbots, from ELIZA to Tay to GPT, printed and cut by hand. I set it in the colours of a command line, with poems that read like code. It asks whether a machine can feel.",
        ],
      },
      {
        p: [
          { text: "Joseph Weizenbaum", href: "https://doi.org/10.1145/365153.365168" },
          " published ELIZA in 1966. It looked for key words in a sentence and turned them into a reply. It understood nothing, and people confided in it anyway. ",
          { text: "As Oscar Schwartz tells it", href: "https://spectrum.ieee.org/why-people-demanded-privacy-to-confide-in-the-worlds-first-chatbot" },
          ", Weizenbaum's own secretary, who had watched him build it, asked him to leave the room so that she could talk to it alone. The whole question of the zine is in that moment. The feeling in the conversation was real. It was only ever on one side.",
        ],
      },
      {
        p: [
          "The machines live on screens. Their history is on paper, and the paper may last longer.",
        ],
      },
      { h: "What to let go" },
      {
        p: [
          "It is easy to think that the task of an archive is to lose nothing. These four works suggest otherwise. A moon can be measured to death. A person may not want to be kept talking. Some paint is meant to be covered. Keeping is a design decision, and so is letting go.",
        ],
      },
      {
        p: [
          "A moon, a life, a wall, a conversation. Looking back, each one asks the same two questions. What will remain, and who will keep it?",
        ],
      },
    ],
    references: [
      { text: "Azoulay, A. A. (2020). Connecting museums, modern art, colonialism, and violence. Interview by H. Vartanian. Hyperallergic.", href: "https://hyperallergic.com/547296/connecting-museums-modern-art-colonialism-and-violence/" },
      { text: "Blanché, U. (2018). Street art and photography: documentation, representation, interpretation. Nuart Journal, 1(1).", href: "https://nuartjournal.com/issues/space-is-the-place/street-art-and-photography-documentation-representation-interpretation" },
      { text: "Davidson, J. (2020). Silencing the past: reflections on remembering and forgetting. Overland. On Trouillot, M.-R. (1995), Silencing the Past.", href: "https://overland.org.au/2020/05/silencing-the-past-reflections-on-remembering-and-forgetting" },
      { text: "Dunne, A. and Raby, F. (2013). Speculative Everything: Design, Fiction, and Social Dreaming. MIT Press.", href: "https://muse.jhu.edu/book/28148" },
      { text: "Hartman, S. (2008). Venus in two acts. Small Axe, 26. Cassandra Press edition, 2021.", href: "https://www.moma.org/momaorg/shared/pdfs/docs/learn/venus-in-two-acts-cassandra.pdf" },
      { text: "Hollanek, T. and Nowaczyk-Basińska, K. (2024). Griefbots, deadbots, postmortem avatars: on responsible applications of generative AI in the digital afterlife industry. Philosophy and Technology, 37.", href: "https://doi.org/10.1007/s13347-024-00744-w" },
      { text: "Kirschner, C. with Dunne and Raby (2019). Archive of Impossible Objects: Globes.", href: "https://carolyn-kirschner.com/Archive-of-Impossible-Objects" },
      { text: "MacDowall, L. (2016). A boneyard of data: graffiti and street art's temporalities. Street Art and Urban Creativity, 2(2).", href: "https://doi.org/10.25765/sauc.v2i2.53" },
      { text: "Manoff, M. (2004). Theories of the archive from across the disciplines. portal: Libraries and the Academy, 4(1), 9 to 25.", href: "https://doi.org/10.1353/pla.2004.0015" },
      { text: "Massimi, M. and Charise, A. (2009). Dying, death, and mortality: towards thanatosensitivity in HCI. CHI 2009 Extended Abstracts, 2459 to 2468.", href: "https://doi.org/10.1145/1520340.1520349" },
      { text: "Odom, W., Banks, R., Kirk, D. and others (2012). Technology heirlooms? Considerations for passing down and inheriting digital materials. CHI 2012, 337 to 346.", href: "https://doi.org/10.1145/2207676.2207723" },
      { text: "Rogers, A. C. (2024). Theoretical approaches to the collection and appraisal of graffiti ephemera. Archivaria, 97.", href: "https://archivaria.ca/index.php/archivaria/article/view/13961" },
      { text: "Schwartz, O. (2019). Why people demanded privacy to confide in the world's first chatbot. IEEE Spectrum.", href: "https://spectrum.ieee.org/why-people-demanded-privacy-to-confide-in-the-worlds-first-chatbot" },
      { text: "Tuck, E. and Yang, K. W. (2014). R-words: refusing research. In Humanizing Research, 223 to 247. SAGE.", href: "https://doi.org/10.4135/9781544329611.n12" },
      { text: "Weizenbaum, J. (1966). ELIZA: a computer program for the study of natural language communication between man and machine. Communications of the ACM, 9(1), 36 to 45.", href: "https://doi.org/10.1145/365153.365168" },
    ],
  },
];

export function findPost(slug: string) {
  return BLOG.find((post) => post.slug === slug);
}
