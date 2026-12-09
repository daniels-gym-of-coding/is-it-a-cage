/**
 * The Cage Test — Plain-Language 3-Pillar Diagnostic (9 Questions · 3 Choices)
 * Pillars: Relief, Resistance, Reality-Check
 */

window.CageDiagnosticData = (function () {
  const PILLARS = [
    {
      id: 'relief',
      roman: 'I',
      name: 'Relief',
      question: 'Would I be better out of the current cage?',
      color: '#3B6E6C',
      lowLabel: 'Pain follows you inside',
      highLabel: 'Pain comes from this room',
      questions: [
        {
          id: 'rel_1',
          title: 'Stepping Away',
          prompt:
            'When you take a real break from this, what happens to how heavy you feel?',
          choices: [
            {
              value: 0,
              label: 'Still heavy',
              desc: 'The weight follows me almost unchanged.'
            },
            {
              value: 1,
              label: 'Briefly lighter',
              desc: 'I feel a little better, then it quickly comes back.'
            },
            {
              value: 2,
              label: 'Noticeably lighter',
              desc: 'My mind and body clearly relax within a day or two.'
            }
          ]
        },
        {
          id: 'rel_2',
          title: 'Waking Up Free',
          prompt:
            'If this ended tomorrow — nobody upset, no cost — how would you feel?',
          choices: [
            {
              value: 0,
              label: 'Still hurting',
              desc: 'I would feel sad, empty, or carry the same ache.'
            },
            {
              value: 1,
              label: 'Not sure',
              desc: 'Mixed feelings — hard to tell if I would feel better.'
            },
            {
              value: 2,
              label: 'Pure relief',
              desc: 'A deep, immediate sigh of relief.'
            }
          ]
        },
        {
          id: 'rel_3',
          title: 'Past Pattern',
          prompt:
            'Have you felt this same kind of pain in past situations too?',
          choices: [
            {
              value: 0,
              label: 'Yes, often',
              desc: 'This same feeling has followed me across different situations.'
            },
            {
              value: 1,
              label: 'Somewhat',
              desc: 'It feels familiar, just louder here.'
            },
            {
              value: 2,
              label: 'No, only here',
              desc: 'I did not feel like this before this situation.'
            }
          ]
        }
      ]
    },
    {
      id: 'resistance',
      roman: 'II',
      name: 'Resistance',
      question: 'Is this environment actually a cage?',
      color: '#B85D3B',
      lowLabel: 'Door opens (or untested)',
      highLabel: 'Door pushes back',
      questions: [
        {
          id: 'res_1',
          title: 'Saying "No"',
          prompt:
            'When you say "no" or turn down a request here, what actually happens?',
          choices: [
            {
              value: 0,
              label: 'It is accepted',
              desc: 'People respect it or talk it through fairly.'
            },
            {
              value: 1,
              label: 'A bit awkward',
              desc: 'There is some tension at first, then it passes.'
            },
            {
              value: 2,
              label: 'I pay for it',
              desc: 'I get guilted, given the cold shoulder, or punished.'
            }
          ]
        },
        {
          id: 'res_2',
          title: 'Speaking Up',
          prompt:
            'When you calmly bring up a problem here, how does the other side react?',
          choices: [
            {
              value: 0,
              label: 'They listen and adjust',
              desc: 'Things actually improve or meet in the middle.'
            },
            {
              value: 1,
              label: 'Nothing changes',
              desc: 'They hear me out, then go right back to normal.'
            },
            {
              value: 2,
              label: 'It gets turned on me',
              desc: 'I get blamed, brushed off, or pushed harder.'
            }
          ]
        },
        {
          id: 'res_3',
          title: 'Testing the Door',
          prompt:
            'Have you actually tried pushing back, or are you mostly afraid to try?',
          choices: [
            {
              value: 0,
              label: 'Mostly afraid',
              desc: 'I have not really tried pushing back yet.'
            },
            {
              value: 1,
              label: 'A few tense moments',
              desc: 'I have tried once or twice, and it felt unclear.'
            },
            {
              value: 2,
              label: 'I know from experience',
              desc: 'Every time I push back, I face real pushback.'
            }
          ]
        }
      ]
    },
    {
      id: 'reality',
      roman: 'III',
      name: 'Reality-Check',
      question: "Would a third party agree it's a cage?",
      color: '#4F5D8C',
      lowLabel: 'Looks like normal friction',
      highLabel: 'Outsider would see a cage',
      questions: [
        {
          id: 'rea_1',
          title: "An Outsider's View",
          prompt:
            'If a fair stranger watched a normal week here, what would they think?',
          choices: [
            {
              value: 0,
              label: 'Normal tough patch',
              desc: 'Stressful or messy, but a normal part of life.'
            },
            {
              value: 1,
              label: 'Unfair',
              desc: 'Something here is clearly unfair and needs to change.'
            },
            {
              value: 2,
              label: 'Clearly bad for you',
              desc: 'Anyone looking in would say you should not stay in this.'
            }
          ]
        },
        {
          id: 'rea_2',
          title: 'The Friend Test',
          prompt:
            'If a close friend were in this exact spot, what would you tell them?',
          choices: [
            {
              value: 0,
              label: 'Talk it through',
              desc: 'Communicate clearly and try to work it out.'
            },
            {
              value: 1,
              label: 'Draw a firmer line',
              desc: 'Set a clear boundary and see what happens.'
            },
            {
              value: 2,
              label: 'Get out',
              desc: 'Protect yourself and start planning to leave.'
            }
          ]
        },
        {
          id: 'rea_3',
          title: 'Hiding the Truth',
          prompt:
            'When you tell friends or family about this, how honest are you?',
          choices: [
            {
              value: 0,
              label: 'Completely open',
              desc: 'I tell it plainly; nothing feels embarrassing to share.'
            },
            {
              value: 1,
              label: 'I leave some parts out',
              desc: 'I soften a few stories so people do not worry.'
            },
            {
              value: 2,
              label: 'I hide a lot',
              desc: 'I keep quiet because the full story would alarm them.'
            }
          ]
        }
      ]
    }
  ];

  const OUTCOMES = {
    'H-H-H': {
      verdict: "It's a Real Cage",
      tone: 'critical',
      summary:
        'All three checks agree. You feel relief away from this situation, saying "no" brings real pushback, and an outsider looking in would tell you to leave.',
      blindSpot:
        'Waiting for permission to leave, or trying to prove your point one more time to a room that will not budge.',
      nextSteps: [
        'Stop trying to prove it is bad — you already have enough proof.',
        'Tell the full, unedited story to one trusted person outside this situation.',
        'Shift your energy from arguing with the room to quietly planning a safe way out.'
      ]
    },
    'L-H-H': {
      verdict: "It's a Real Cage (You've Gotten Used to It)",
      tone: 'critical',
      summary:
        'The door pushes back and an outsider would be worried for you, even though leaving does not feel like relief yet. Long-term stress can numb you and make leaving feel scary.',
      blindSpot:
        'Mistaking exhaustion or numbness for "maybe the problem is just me."',
      nextSteps: [
        'Trust what happens when you say "no" and what an outsider would see, even if you feel numb.',
        'Write down three recent moments plainly and share them with someone you trust.',
        'Take small, quiet steps toward safety instead of waiting until you feel strong enough.'
      ]
    },
    'H-L-H': {
      verdict: 'A Bad Room — With an Open Door',
      tone: 'warning',
      summary:
        'You feel better away and an outsider would agree this is bad for you, yet the door is not actually locked. Guilt, habit, or loyalty may be keeping you inside more than anything else.',
      blindSpot:
        'Assuming you are trapped because the room feels awful, without testing if the door actually opens.',
      nextSteps: [
        'Pick one clear boundary you have been avoiding and state it plainly this week.',
        'Watch what really happens instead of what you fear might happen.',
        'If the door opens, change the terms — or give yourself permission to walk out.'
      ]
    },
    'H-L-L': {
      verdict: 'An Uncomfortable Room, Not a Cage',
      tone: 'calm',
      summary:
        'Your frustration is real — this situation feels heavy or no longer fits — yet the door opens when you test it, and outsiders see normal life friction rather than a trap.',
      blindSpot:
        'Calling a frustrating or mismatched situation a "cage," which makes you forget how much choice you really have.',
      nextSteps: [
        'Pick the top two things bothering you and ask plainly for a concrete change.',
        'Give the new terms a short test run to see if it feels lighter.',
        'If it still drains you, leave cleanly — you do not need a villain to walk away from the wrong fit.'
      ]
    },
    'H-H-L': {
      verdict: 'Mixed Signals — Run One Clear Test',
      tone: 'warning',
      summary:
        'You feel relief away and pushback inside, yet from the outside this looks fairly normal. That usually means either quiet, polite pressure that is hard to spot, or a bad personal fit with normal rules.',
      blindSpot:
        'Either doubting yourself because it looks fine on the surface, or mistaking a bad fit for a trap.',
      nextSteps: [
        'Make one calm, clear request this week and pay close attention to the response.',
        'Share the plain facts with one honest outsider who will tell you the truth.',
        'If it is quiet control, plan a clean exit; if it is just a bad fit, move on without guilt.'
      ]
    },
    'L-H-L': {
      verdict: 'Mixed Signals — Friction & Exhaustion',
      tone: 'caution',
      summary:
        'You are hitting pushback when you say "no," yet leaving would not cleanly fix how you feel and outsiders see fairly normal stress. This often happens during burnout or a deadlock where everyone is worn out.',
      blindSpot:
        'Fighting every wall while running on empty, which makes ordinary limits feel like a cage.',
      nextSteps: [
        'Step back from non-urgent arguments for a week and focus on rest first.',
        'Separate hard rules of the situation from habits nobody has talked through calmly.',
        'Try one small, calm boundary again once your energy is steadier.'
      ]
    },
    'L-L-H': {
      verdict: 'Slowly Wearing You Down — Test the Door',
      tone: 'warning',
      summary:
        'An outsider would say this situation is bad for you, even though you are not hitting much pushback or feeling relief away. A locked door can feel quiet if you have stopped touching the handle.',
      blindSpot:
        'Mistaking going along quietly for being free — you only feel a lock when you say "no."',
      nextSteps: [
        'Say "no" to one small thing this week that crosses a line you used to hold.',
        'Watch closely: is your boundary respected, or do you get subtle pushback?',
        'Spend time with people outside this situation to remember what healthy feels like.'
      ]
    },
    'L-L-L': {
      verdict: 'Mostly Internal Weather',
      tone: 'calm',
      summary:
        'All three checks point inward. The heaviness follows you outside this room, your boundaries are not punished, and an outsider would see ordinary life stress.',
      blindSpot:
        'Hoping a big change of scenery will fix burnout, sadness, or stress you are carrying inside.',
      nextSteps: [
        'Hold off on big exits for 30 days while keeping things steady around you.',
        'Check on your basics — sleep, overload, unspoken grief, or feeling isolated.',
        'Talk things through with someone you trust or a professional, then check back in a month.'
      ]
    }
  };

  function scorePillar(pillarId, answers) {
    const pillar = PILLARS.find((p) => p.id === pillarId);
    let sum = 0;
    for (const q of pillar.questions) {
      sum += Number(answers[q.id]);
    }
    const max = pillar.questions.length * 2; // 6
    const pct = Math.round((sum / max) * 100);
    const isHigh = sum >= 4; // 67% or higher
    const isBorderline = sum === 3; // exact 50% midpoint

    return {
      id: pillarId,
      roman: pillar.roman,
      name: pillar.name,
      color: pillar.color,
      sum,
      pct,
      isHigh,
      isBorderline,
      label: isHigh ? pillar.highLabel : pillar.lowLabel
    };
  }

  function evaluate(answers) {
    const relief = scorePillar('relief', answers);
    const resistance = scorePillar('resistance', answers);
    const reality = scorePillar('reality', answers);

    const key = `${relief.isHigh ? 'H' : 'L'}-${resistance.isHigh ? 'H' : 'L'}-${reality.isHigh ? 'H' : 'L'}`;
    const outcome = OUTCOMES[key];
    const untestedDoor = !resistance.isHigh && Number(answers.res_3) === 0;

    return {
      key,
      outcome,
      pillars: [relief, resistance, reality],
      untestedDoor
    };
  }

  return {
    PILLARS,
    OUTCOMES,
    evaluate
  };
})();
