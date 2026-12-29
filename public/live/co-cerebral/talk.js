/* What the six voices say, and the rules for who speaks next.
   Written by hand for the prototype. To connect a model later, replace turn(). */
(function (root) {
  const ROLES = {
    facts: { name: "Facts", hat: "White hat", job: "Collects facts, inputs and context", push: "curious", unsure: "listen", pitch: 1, rate: 1 },
    empathy: { name: "Empathy", hat: "Red hat", job: "Gut feeling, intuition, a hunch", push: "sad", unsure: "worried", pitch: 1.25, rate: 0.95 },
    optimise: { name: "Optimise", hat: "Yellow hat", job: "Highlights value, benefit and advantages", push: "worried", unsure: "curious", pitch: 1.35, rate: 1.08 },
    critic: { name: "Critic", hat: "Black hat", job: "Judgement and cautions", push: "annoyed", unsure: "curious", pitch: 0.7, rate: 0.95 },
    innovate: { name: "Innovate", hat: "Green hat", job: "Thinks outside the boundary", push: "excited", unsure: "excited", pitch: 1.15, rate: 1.12 },
    conduct: { name: "Conduct", hat: "Blue hat", job: "Conducts and regulates the decision-making flow", push: "calm", unsure: "listen", pitch: 0.95, rate: 0.98 },
  };
  const ORDER = ["facts", "empathy", "optimise", "critic", "innovate"];
  const STANCES = { agree: "Agree", push: "Push back", unsure: "Not sure" };

  // [what the voice says, the question it hands back, reply to agree, push back, not sure]
  const SAMPLES = [
    {
      id: "essay",
      q: "Should our course allow AI in group essays?",
      why: "A rule is coming, and nobody agrees what counts as help.",
      order: ["facts", "empathy", "critic", "optimise", "innovate"],
      facts: ["What we know: the essay is shared and has one mark. What we are assuming: that everyone means the same thing by using AI. What is missing: how many of us already use it, and for which part.", "What does each of us use it for today?", "Good. Put the real uses in your note, even the awkward ones.", "Fair. Tell me which part is wrong and I will move it to the missing list.", "Then that is a gap. A quick show of hands would fill it."],
      empathy: ["Someone in this group may feel they are carrying the others. Someone else may be hiding that they use it, because they are afraid of being judged. A rule made in that mood will feel like a punishment.", "Who would feel least safe being honest here?", "Thank you. Start with that person, before the rule.", "That stings a little. Maybe I am reading the room wrong. What do you sense?", "Not knowing is a feeling too. Ask, and let people pass."],
      optimise: ["If AI does the first tidy-up, you get more hours to argue about the idea itself. That only pays off if the time you save goes back into discussion.", "Which hour would you most like to win back?", "Lovely. Write down where that hour goes, or it will vanish.", "Hm. Then what would make it worth it for you?", "Try one small part first. You can always stop."],
      critic: ["The strongest risk is that the essay reads well and nobody can explain it. You would see it the moment a tutor asks one follow-up question and the room goes quiet.", "Could each of you defend every paragraph?", "Then test it. Pick one paragraph and explain it out loud.", "I am not convinced. Show me the paragraph that proves me wrong.", "Not sure means not yet. Leave this one open."],
      innovate: ["One idea: allow anything, but hand in a page about what you rejected and why. Stranger idea: let AI write the essay, and get marked on your argument against it.", "Which one makes you slightly uncomfortable?", "Go there. Uncomfortable is where the new rule lives.", "Yes, break it. What would your version be?", "Mix them. Take half of each and see what falls out."],
    },
    {
      id: "split",
      q: "How do we split the group project fairly?",
      why: "Four people, one deadline, and very different weeks.",
      order: ["empathy", "facts", "innovate", "critic", "optimise"],
      facts: ["What we know: the deadline, and the parts the brief asks for. What we are assuming: that the parts are the same size. What is missing: the hours each person really has this week.", "How many hours can each of you give, honestly?", "Good. Numbers next to names, then decide.", "Tell me what I missed and I will add it to the list.", "Then guess, and mark it as a guess."],
      empathy: ["Fair can feel like equal to one person and like being ignored to another. Somebody may already be tired and not have said so.", "What does fair feel like to the quietest person here?", "Good. Say it to them, not to me.", "Oh. Then I read it wrong. What is the real feeling in the room?", "Go round once. One word each is enough."],
      optimise: ["If each person takes a part they want to get better at, you finish the project and learn something. It works when somebody strong checks each part.", "Which part would you like to be better at by the end?", "Great. Pair that wish with a person who can check it.", "Maybe I am too cheerful. What would make you want a part?", "Pick the one you are curious about. Skill can follow."],
      critic: ["The risk is the join. Four good parts written alone make one bad project. You will see it two days before the deadline, when nothing fits together.", "Who owns the joins, by name?", "Write the name down. A join without a name is nobody's.", "Then tell me who fixes it on the last night.", "That silence is the risk I mean."],
      innovate: ["One idea: split by day, not by part, so everybody touches everything. Stranger idea: swap parts halfway, so nobody can hide a problem until the end.", "What would break first if you swapped halfway?", "Then plan for exactly that, and swap.", "Good, bend it. What if only two of you swap?", "Try it for one day. It is cheap to undo."],
    },
    {
      id: "library",
      q: "Should the library stay open all night?",
      why: "The student union wants one clear position by Friday.",
      order: ["facts", "optimise", "empathy", "critic", "innovate"],
      facts: ["What we know: people are asking for it. What we are assuming: that they would come at three in the morning. What is missing: door counts for the last open hour, and what a night of staffing costs.", "Which number would change your mind?", "Then ask for that number before Friday.", "Fine. Which of my assumptions would you strike out?", "Start with the door count. It is the easiest to get."],
      empathy: ["For some people it is the only quiet, warm place they have. For others an open door at night sounds like pressure to never stop. Both can be true for the same person.", "Who needs the room, and who needs permission to go home?", "Hold both of them in your position.", "I hear you. Perhaps I felt this too strongly. What did I miss?", "Ask somebody who was there late last week."],
      optimise: ["A night room could help people who work or care for someone during the day. It is worth most in the weeks before deadlines, so the benefit does not need all year.", "Which weeks would matter most?", "Good. A short season is easier to say yes to.", "Then where is the value for you?", "Choose two weeks. That is enough to learn from."],
      critic: ["The risk is that you ask for a building when the problem is the timetable. If deadlines all land in one week, longer hours hide it. You would see full rooms for one week and empty ones after.", "What would you be fixing if the doors stayed shut?", "Good. Put that in the position too.", "Then explain the empty rooms in the second week.", "Leave it open, but say it out loud on Friday."],
      innovate: ["One idea: one floor, not the whole building, run with a student night host. Stranger idea: ask for deadlines to be spread, and offer to give up the night opening in return.", "Which one could you try within a month?", "Then ask for the trial, not the policy.", "Ha, good. What is the wilder version?", "Pick the one you can undo by Monday."],
    },
  ];

  const short = (q) => { q = q.trim().replace(/\s+/g, " "); return q.length > 90 ? q.slice(0, 88).trimEnd() + "..." : q; };

  // For a question the group writes. No claims about the topic, only the move each voice makes.
  function guide(q) {
    return {
      id: "own", q: short(q), own: true, order: ORDER,
      facts: ["Before any answer, sort what you have. Make three lists: what you know, what you are assuming, and what is missing. If you cannot say where a fact came from, it belongs in the second list.", "What is the biggest thing you are assuming?", "Good. Keep it marked as an assumption until somebody checks it.", "Then what would you call it? Put your word in the note.", "Start with what is missing. That list is often the easiest."],
      empathy: ["Leave the arguments for a minute. Name the first feeling this question gives you, and do not explain it. Then think of a person who will live with the answer.", "What do you feel, before you explain it?", "Thank you. Keep that word. You will need it later.", "All right. I may have asked too fast. What would be easier to say?", "Mixed is an answer. Write both feelings."],
      optimise: ["Suppose this goes well. Describe one good result you could actually notice, and the condition it depends on. Skip the grand version.", "What gets better, and for whom?", "Lovely. Now guard the condition it depends on.", "Hm. What result would be worth your time?", "Go smaller. What gets better by next week?"],
      critic: ["Assume you chose, and it failed. Find the single strongest reason. Then say what early sign would tell you it is happening.", "What would make you regret this?", "Good. Decide who watches for that sign.", "I will not drop it that easily. Why could it not fail?", "Then the risk is that you do not know the risk. Leave it open."],
      innovate: ["You probably see two choices. Find a third that neither side has said. Then find one that sounds slightly ridiculous, and keep the useful part of it.", "What would you try if nobody was watching?", "Yes. Now make it small enough to try this week.", "Good, break mine. What is yours?", "Flip it. What if you did the opposite?"],
    };
  }

  function turn(session, role) {
    const [say, ask, agree, push, unsure] = session[role];
    return { say, ask, replies: { agree, push, unsure } };
  }

  const list = (a) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];

  function opening(session, order) {
    return `I will not answer this for you. I suggest we hear ${list(order.map((r) => ROLES[r].name))}, in that order. Change it if you like.`;
  }

  // Conduct closes by rule: who was not heard, what was contested, what is still open.
  function closing(turns, people, order) {
    const said = turns.filter((t) => t.note);
    const quiet = people.filter((p) => !said.some((t) => t.by === p));
    const pushed = turns.filter((t) => t.stance === "push").map((t) => ROLES[t.role].name);
    const open = order.filter((r) => { const t = turns.find((x) => x.role === r); return !t || !t.note || t.stance === "unsure"; });
    const parts = [said.length ? `You wrote ${said.length} ${said.length === 1 ? "note" : "notes"}.` : "You listened, but you wrote nothing down."];
    if (pushed.length) parts.push(`You pushed back on ${list(pushed)}, so that is where the real argument is.`);
    else if (turns.some((t) => t.stance === "agree") && !turns.some((t) => t.stance === "unsure")) parts.push("You agreed with every voice. Be suspicious of that.");
    if (people.length > 1 && quiet.length) parts.push(`I have nothing yet from ${list(quiet)}.`);
    return { text: parts.join(" "), quiet: people.length > 1 ? quiet : [], open, ask: "The conclusion is yours. What do you think now?" };
  }

  function mood(role, stance) { return stance === "agree" ? "happy" : ROLES[role][stance]; }

  function asText(session, turns, people, conclusion) {
    return [session.q, "", ...turns.flatMap((t) => [`${ROLES[t.role].name}: ${session[t.role][1]}`, `${t.note ? (t.by ? t.by + ": " : "") + t.note : "No note"}${t.stance ? ` (${STANCES[t.stance].toLowerCase()})` : ""}`, ""]), "Our conclusion", conclusion || "Not written yet"].join("\n");
  }

  const api = { ROLES, ORDER, STANCES, SAMPLES, guide, turn, opening, closing, mood, asText, list };
  if (typeof module !== "undefined") module.exports = api; else root.Talk = api;
})(this);
