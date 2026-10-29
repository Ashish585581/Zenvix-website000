/**
 * ZENVIX AUTOMATION - 1990s Retro AI Chat Simulator
 * Interactive WhatsApp Bot Experience (Aria AI for Star Gym & Fitness)
 * High-contrast, keyboard-interactive, voice-enabled with Web Speech synthesis.
 */

(function () {
  "use strict";

  // Pre-configured rich responses
  const RESPONSES = {
    greeting: {
      text: "Hello! Welcome to <strong>Star Gym &amp; Fitness</strong>! 💪 I am <strong>Aria</strong>, your 24/7 AI membership concierge across our 9 branches. How can I help you reach your fitness goals today?",
      spoken: "Hello! Welcome to Star Gym and Fitness. I'm Aria, your 24/7 AI membership concierge. How can I help you today?"
    },

    about_aria: {
      text: "I am <strong>Aria AI</strong>, the virtual membership concierge created by <strong>Zenvix Automation</strong> for Star Gym &amp; Fitness! 🤖<br><br>I handle member enquiries, explain membership plans, show branch schedules, and issue instant VIP trial passes 24/7. How can I help you right now?",
      spoken: "I am Aria, an AI concierge built by Zenvix Automation for Star Gym and Fitness. I am here 24/7 to answer pricing questions, branch timings, and book your workout sessions."
    },

    pricing: {
      html: `
        <p>Here are our verified membership plans across all 9 Star Gym branches:</p>
        <div class="chat-pricing-table">
          <div class="chat-plan-card">
            <div class="chat-plan-title">MONTHLY PASS</div>
            <div class="chat-plan-price">₹1,499</div>
            <div class="chat-plan-cycle">per month</div>
            <div class="chat-plan-desc">Full gym floor, cardio equipment &amp; locker access</div>
          </div>
          <div class="chat-plan-card is-featured">
            <span class="chat-plan-badge">★ POPULAR</span>
            <div class="chat-plan-title">QUARTERLY</div>
            <div class="chat-plan-price">₹3,999</div>
            <div class="chat-plan-cycle">for 3 months</div>
            <div class="chat-plan-desc">Save 15% + 1 Free certified trainer assessment</div>
          </div>
          <div class="chat-plan-card">
            <span class="chat-plan-badge" style="background:#1f2f55;">👑 VIP ANNUAL</span>
            <div class="chat-plan-title">ANNUAL VIP</div>
            <div class="chat-plan-price">₹11,999</div>
            <div class="chat-plan-cycle">for 12 months</div>
            <div class="chat-plan-desc">Unlimited steam, sauna + personalized diet chart</div>
          </div>
        </div>
        <p style="margin-top: 8px;">
          💡 <em>Tip: You can try out our equipment first with a <strong>Free 1-Day Trial Demo Session</strong> before joining!</em>
        </p>
      `,
      spoken: "Here are our current membership plans: Monthly pass at 1,499 rupees, Quarterly transformation at 3,999 with a free trainer assessment, and our Annual VIP plan at 11,999 rupees including custom diet charts and steam access."
    },

    demo: {
      text: "We would love to host you! 🏋️ You can experience our facility with a <strong>Free 1-Day VIP Workout Demo Session</strong>.<br><br>Which branch would you prefer? We have branches in <strong>Siliguri City Mall</strong>, <strong>Hill Cart Road</strong>, and <strong>Sevoke Road</strong>. Preferred time: Morning (6-10 AM) or Evening (5-9 PM)?",
      spoken: "We would love to host you! Would you like to book a free one-day trial workout demo session? Which branch and time works best for you?"
    },

    pass: {
      html: `
        <p>Your VIP Trial Session has been scheduled! Here is your digital entry pass:</p>
        <div class="chat-vip-ticket">
          <div class="ticket-header">
            <span class="ticket-title">★ STAR GYM &amp; FITNESS // VIP DEMO PASS ★</span>
            <span class="ticket-status-tag">CONFIRMED</span>
          </div>
          <div class="ticket-grid">
            <div class="ticket-cell">
              <strong>PASS NUMBER:</strong>
              <span>#SG-DEMO-8842</span>
            </div>
            <div class="ticket-cell">
              <strong>GUEST NAME:</strong>
              <span>Rohit S. (Prospect)</span>
            </div>
            <div class="ticket-cell">
              <strong>BRANCH LOCATION:</strong>
              <span>City Mall, Siliguri (#3)</span>
            </div>
            <div class="ticket-cell">
              <strong>RESERVED SLOT:</strong>
              <span>Tomorrow @ 6:00 PM IST</span>
            </div>
            <div class="ticket-cell" style="grid-column: span 2;">
              <strong>SESSION PERKS:</strong>
              <span>Full Floor Trial + Free Body-Fat Assessment + Locker</span>
            </div>
          </div>
          <div class="ticket-barcode" aria-hidden="true"></div>
        </div>
        <p style="margin-top: 8px; font-size: 0.88rem; color: #1b6e3f; font-weight: 600;">
          ✅ A confirmation SMS &amp; WhatsApp pass has been dispatched to your mobile. See you on the gym floor!
        </p>
      `,
      spoken: "Your free VIP trial demo session is officially confirmed! Pass number SG-DEMO-8842 has been generated and dispatched to your WhatsApp. See you on the gym floor!"
    },

    branches: {
      text: "📍 <strong>Star Gym &amp; Fitness Branch Network:</strong><br>• <strong>Siliguri Hub 1:</strong> City Mall, 3rd Floor (Opp. Cinepolis)<br>• <strong>Siliguri Hub 2:</strong> Hill Cart Road, Near Mahananda Bridge<br>• <strong>Siliguri Hub 3:</strong> Sevoke Road, 2nd Mile<br>• <em>+ 6 other regional partner clubs</em><br><br>⏰ <strong>Timings:</strong> Mon–Sat: 5:30 AM – 10:00 PM | Sun: 6:00 AM – 1:00 PM.",
      spoken: "Star Gym operates across 9 branches in India, open Monday to Saturday from 5:30 AM to 10:00 PM, and Sundays 6:00 AM to 1:00 PM."
    },

    trainers: {
      html: `
        <p>🏋️‍♂️ <strong>Certified Personal Trainers &amp; Coaching:</strong></p>
        <p>All 9 Star Gym branches have ACE and Gold's certified personal trainers available on the gym floor throughout the day.</p>
        <ul style="margin: 6px 0 8px 18px; padding: 0; font-size: 0.9rem; line-height: 1.5;">
          <li><strong>Free Assessment:</strong> 1-on-1 body composition &amp; posture analysis included with trial sessions.</li>
          <li><strong>1-on-1 Coaching:</strong> Personalized transformation, weight loss, and muscle hypertrophy guidance.</li>
          <li><strong>Female &amp; Male Trainers:</strong> Dedicated slots and certified coaches available all day.</li>
        </ul>
        <p>Would you like to book a <strong>Free 1-Day Trial Session</strong> with a certified trainer?</p>
      `,
      spoken: "All Star Gym branches feature certified fitness trainers, free initial body composition assessments, and personalized one-on-one coaching for fat loss and muscle gain."
    },

    facilities: {
      html: `
        <p>✨ <strong>Star Gym &amp; Fitness Amenities:</strong></p>
        <ul style="margin: 6px 0 8px 18px; padding: 0; font-size: 0.9rem; line-height: 1.5;">
          <li>🏃 <strong>Cardio Deck:</strong> High-end commercial treadmills, cross-trainers &amp; spin bikes.</li>
          <li>💪 <strong>Strength Floor:</strong> Olympic barbells, power racks, dumbells up to 50kg &amp; plate-loaded machines.</li>
          <li>🧖 <strong>Steam &amp; Sauna:</strong> Complimentary luxury steam baths for VIP &amp; annual members.</li>
          <li>🚿 <strong>Showers &amp; Lockers:</strong> Clean locker rooms, changing spaces &amp; secure keycards.</li>
          <li>❄️ <strong>Fully Air-Conditioned:</strong> 100% climate-controlled workout floors.</li>
        </ul>
      `,
      spoken: "Our facilities include fully air-conditioned workout floors, top-tier strength and cardio equipment, luxury steam and sauna rooms, and secure locker facilities."
    },

    timings: {
      html: `
        <p>⏰ <strong>Star Gym Operating Hours:</strong></p>
        <ul style="margin: 6px 0 8px 18px; padding: 0; font-size: 0.9rem; line-height: 1.5;">
          <li><strong>Monday – Saturday:</strong> 5:30 AM – 10:00 PM</li>
          <li><strong>Sunday:</strong> 6:00 AM – 1:00 PM (Recovery &amp; Open Floor)</li>
        </ul>
        <p><em>Peak hours are usually 6:30–8:30 AM and 6:00–8:30 PM. Morning 10 AM–4 PM is our quietest workout window!</em></p>
      `,
      spoken: "We are open Monday to Saturday from 5:30 AM to 10:00 PM, and Sundays from 6:00 AM to 1:00 PM."
    },

    diet: {
      html: `
        <p>🥗 <strong>Nutrition &amp; Diet Support:</strong></p>
        <p>Every member on our Quarterly and Annual VIP plans receives a customized nutrition &amp; macro breakdown prepared by certified sports nutritionists.</p>
        <p>We tailor vegetarian, non-vegetarian, vegan, and diabetic-friendly diet charts matching your calorie deficit or muscle surplus target.</p>
      `,
      spoken: "We provide tailored nutrition plans and macro guidance for fat loss or muscle gain, complimentary with our quarterly and annual memberships."
    },

    contact: {
      html: `
        <p>📞 <strong>Star Gym &amp; Fitness Contact Desk:</strong></p>
        <p>You can reach our branch coordination team directly:</p>
        <ul style="margin: 6px 0 8px 18px; padding: 0; font-size: 0.9rem; line-height: 1.5;">
          <li><strong>Helpline:</strong> <a href="tel:+918509352128" style="color:#1f2f55;font-weight:700;">+91 85093 52128</a></li>
          <li><strong>Alternate:</strong> <a href="tel:+918906367958" style="color:#1f2f55;font-weight:700;">+91 89063 67958</a></li>
          <li><strong>WhatsApp:</strong> <a href="https://wa.me/918509352128" target="_blank" rel="noopener noreferrer" style="color:#1b6e3f;font-weight:700;">Chat on WhatsApp</a></li>
        </ul>
        <p>Or ask me right here to generate your <strong>Free 1-Day Trial Pass</strong>!</p>
      `,
      spoken: "You can reach our branch helpline on +91 85093 52128 or chat with our desk on WhatsApp."
    },

    thanks: {
      text: "You are very welcome! 😊 Looking forward to seeing you at Star Gym. Let me know if you need anything else, or click <strong>🏋️ Book Free Demo</strong> to lock in your trial workout!",
      spoken: "You're very welcome! Looking forward to seeing you at the gym. Feel free to ask if you need anything else!"
    },

    default: {
      text: "I can help you with <strong>membership plans</strong>, <strong>booking a free trial session</strong>, <strong>trainer facilities</strong>, or <strong>branch timings</strong> across our 9 locations. You can also pick one of the quick buttons below or ask in plain words!",
      spoken: "I can help you with membership plans, booking a free trial workout, trainer facilities, or branch timings. How can I help you today?"
    }
  };

  // Full automated demo conversation sequence
  const AUTO_DEMO_STEPS = [
    {
      role: "user",
      text: "Hi! I want to check membership plans and pricing for Star Gym.",
      delay: 500
    },
    {
      role: "ai",
      type: "pricing",
      delay: 1400
    },
    {
      role: "user",
      text: "Can I book a demo session first before joining?",
      delay: 4200
    },
    {
      role: "ai",
      type: "demo",
      delay: 1500
    },
    {
      role: "user",
      text: "Yes please! Book a demo session for tomorrow at 6 PM at the Siliguri City Mall branch.",
      delay: 4000
    },
    {
      role: "ai",
      type: "pass",
      delay: 1800
    }
  ];

  // Prompt chips pre-defined messages
  const CHIP_PROMPTS = {
    pricing: "What are your gym membership plans and pricing?",
    demo: "I would like to book a free demo workout session!",
    pass: "Confirm my booking for Siliguri City Mall branch tomorrow at 6 PM.",
    branches: "Where are your branches located and what are your timings?",
    trainers: "Do you have certified personal trainers available?",
    facilities: "What amenities and equipment does Star Gym have?",
    timings: "What are your daily opening and closing hours?",
    contact: "How can I contact your branch desk directly?"
  };

  /**
   * Smart Intent Classifier based on natural conversation patterns
   */
  function matchIntent(rawText) {
    const text = (rawText || "").trim().toLowerCase();
    if (!text) return null;

    // 1. Greetings (starts with greeting or single word)
    if (/^(hi|hello|hey|hola|namaste|good\s*(morning|afternoon|evening)|yo\b|halo\b|hii+)/i.test(text) || text === "hi" || text === "hello") {
      return "greeting";
    }

    // 2. Who is Aria / Bot Identity
    if (/\b(who are you|what is aria|what are you|who is aria|about you|your name|are you (an? )?(ai|bot)|who made you)\b/i.test(text)) {
      return "about_aria";
    }

    // 3. Pricing / Plans / Fees (check before pass to catch 'monthly pass')
    if (/\b(price|pricing|plan|plans|cost|costs|fee|fees|rate|rates|charge|charges|membership|subscriptions?|how much|package|packages)\b/i.test(text)) {
      return "pricing";
    }

    // 4. Pass / Ticket Confirmation
    if (/\b(vip pass|entry pass|get pass|show pass|confirmed?|ticket|tickets?|6\s*pm|rohit|tomorrow.*(6|pm|slot)|reserved? slot|generate pass)\b/i.test(text)) {
      return "pass";
    }

    // 5. Demo / Free Trial / Booking
    if (/\b(demo|trial|free session|try|book|booking|join|enroll|register|visit|workout|free day|guest pass|appointment)\b/i.test(text)) {
      return "demo";
    }

    // 6. Trainers / Coaching / Assessment
    if (/\b(trainers?|coach|coaches|coaching|instructors?|pt\b|personal train\w*|body\s*fat|weight\s*loss|muscle)\b/i.test(text)) {
      return "trainers";
    }

    // 7. Facilities / Amenities / Equipment
    if (/\b(facilities|facility|equipments?|machines?|steam|sauna|showers?|lockers?|cardio|weights?|ac\b|air condition\w*|dumbbells?|treadmills?|amenit\w*)\b/i.test(text)) {
      return "facilities";
    }

    // 8. Timings / Hours / Opening Schedule
    if (/\b(times?|timings?|hours?|open|opens|opening|close|closes|closing|schedule|schedules|sunday|morning slot|evening slot)\b/i.test(text)) {
      return "timings";
    }

    // 9. Branches / Locations / Where
    if (/\b(branch|branches|locations?|address|where|siliguri|city mall|hill cart|sevoke|near me|directions?)\b/i.test(text)) {
      return "branches";
    }

    // 10. Diet / Nutrition / Supplements
    if (/\b(diet|diets|nutrition|nutritional|foods?|meals?|protein|calories?|supplements?|diet\s*charts?)\b/i.test(text)) {
      return "diet";
    }

    // 11. Contact / Helpline / WhatsApp / Human
    if (/\b(contact|phone|calls?|numbers?|whatsapp|helpline|human|managers?|owners?|desk|reception|talk to|agent)\b/i.test(text)) {
      return "contact";
    }

    // 12. Thanks / Politeness / Exit
    if (/^(thanks?|thank you|great|awesome|cool|perfect|bye|goodbye|see ya|ok|okay|got it)\b/i.test(text)) {
      return "thanks";
    }

    return "default";
  }

  function initChatSimulator(container) {
    if (!container) return;

    const chatViewport = container.querySelector(".retro-chat-viewport");
    const typingIndicator = container.querySelector(".chat-typing-box");
    const avatarBox = container.querySelector(".chat-avatar-box");
    const btnVoice = container.querySelector(".btn-voice");
    const btnAutoPlay = container.querySelector(".btn-autoplay");
    const btnReset = container.querySelector(".btn-reset");
    const chatForm = container.querySelector(".chat-form-row");
    const chatInput = container.querySelector(".chat-text-input");
    const btnSend = container.querySelector(".chat-send-btn");
    const promptChips = container.querySelectorAll(".chat-prompt-chip");

    let voiceEnabled = true;
    let isAutoPlaying = false;
    let autoPlayTimeout = null;
    let availableVoices = [];
    let userHasInteracted = false;

    // Pre-cache voices
    if ("speechSynthesis" in window) {
      const fetchVoices = () => {
        try {
          availableVoices = window.speechSynthesis.getVoices() || [];
        } catch (e) {
          availableVoices = [];
        }
      };
      fetchVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = fetchVoices;
      }
    }

    function getCurrentTimeStr() {
      const now = new Date();
      let hours = now.getHours();
      const mins = now.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12;
      const minsStr = mins < 10 ? "0" + mins : mins;
      return hours + ":" + minsStr + " " + ampm;
    }

    function stopSpeech() {
      if ("speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {}
      }
      if (avatarBox) avatarBox.classList.remove("is-talking");
    }

    function speakText(text) {
      if (!voiceEnabled || !text || !("speechSynthesis" in window)) {
        return;
      }

      stopSpeech();

      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.05;
        utterance.pitch = 1.05;

        if (availableVoices.length === 0) {
          availableVoices = window.speechSynthesis.getVoices() || [];
        }

        if (availableVoices.length > 0) {
          const naturalVoice = availableVoices.find(
            v =>
              (v.lang.startsWith("en-IN") || v.lang.startsWith("en-GB") || v.lang.startsWith("en-US")) &&
              (v.name.includes("Female") || v.name.includes("Zira") || v.name.includes("Google") || v.name.includes("Samantha") || v.name.includes("Natural"))
          ) || availableVoices.find(v => v.lang.startsWith("en"));

          if (naturalVoice) utterance.voice = naturalVoice;
        }

        utterance.onstart = () => {
          if (avatarBox) avatarBox.classList.add("is-talking");
        };
        utterance.onend = () => {
          if (avatarBox) avatarBox.classList.remove("is-talking");
        };
        utterance.onerror = () => {
          if (avatarBox) avatarBox.classList.remove("is-talking");
        };

        window.speechSynthesis.speak(utterance);
      } catch (err) {
        console.warn("Speech synthesis error:", err);
      }
    }

    function appendMessage(sender, htmlContent, textContent, timestamp) {
      const row = document.createElement("div");
      row.className = "chat-msg-row " + sender;

      const label = document.createElement("span");
      label.className = "chat-sender-label";
      label.textContent = sender === "user" ? "YOU (PROSPECT)" : "ARIA AI // STAR GYM CONCIERGE";
      row.appendChild(label);

      const card = document.createElement("div");
      card.className = "chat-bubble-card";
      if (htmlContent) {
        card.innerHTML = htmlContent;
      } else if (sender === "user") {
        card.textContent = textContent;
      } else {
        card.innerHTML = textContent;
      }
      row.appendChild(card);

      const timeEl = document.createElement("span");
      timeEl.className = "chat-timestamp";
      timeEl.textContent = timestamp || getCurrentTimeStr();
      row.appendChild(timeEl);

      chatViewport.appendChild(row);
      chatViewport.scrollTop = chatViewport.scrollHeight;
    }

    function showTyping(show) {
      if (!typingIndicator) return;
      typingIndicator.style.display = show ? "inline-flex" : "none";
      if (show) {
        chatViewport.scrollTop = chatViewport.scrollHeight;
      }
    }

    function respondWith(responseKey) {
      const res = RESPONSES[responseKey] || RESPONSES.default;
      showTyping(true);

      setTimeout(() => {
        showTyping(false);
        if (res.html) {
          appendMessage("ai", res.html, null);
        } else {
          appendMessage("ai", null, res.text);
        }
        if (userHasInteracted && res.spoken) {
          speakText(res.spoken);
        }
      }, 650);
    }

    function handleUserInput(rawText) {
      const text = rawText ? rawText.trim() : "";
      if (!text) return;

      userHasInteracted = true;

      // Stop autoplay if running
      if (isAutoPlaying) {
        if (autoPlayTimeout) clearTimeout(autoPlayTimeout);
        isAutoPlaying = false;
        if (btnAutoPlay) {
          btnAutoPlay.innerHTML = `<span>▶</span> <span>Auto-Play Demo</span>`;
        }
      }

      appendMessage("user", null, text);
      if (chatInput) chatInput.value = "";

      const intent = matchIntent(text);
      respondWith(intent);
    }

    function runAutoPlayDemo() {
      if (isAutoPlaying) return;
      userHasInteracted = true;
      isAutoPlaying = true;
      resetChat(false);

      if (btnAutoPlay) {
        btnAutoPlay.innerHTML = `<span>❚❚</span> <span>Stop Demo</span>`;
      }

      let stepIndex = 0;

      function nextStep() {
        if (!isAutoPlaying || stepIndex >= AUTO_DEMO_STEPS.length) {
          isAutoPlaying = false;
          if (btnAutoPlay) {
            btnAutoPlay.innerHTML = `<span>▶</span> <span>Auto-Play Demo</span>`;
          }
          return;
        }

        const step = AUTO_DEMO_STEPS[stepIndex++];
        autoPlayTimeout = setTimeout(() => {
          if (!isAutoPlaying) return;
          if (step.role === "user") {
            appendMessage("user", null, step.text);
            nextStep();
          } else {
            showTyping(true);
            autoPlayTimeout = setTimeout(() => {
              if (!isAutoPlaying) return;
              showTyping(false);
              const res = RESPONSES[step.type];
              if (res.html) {
                appendMessage("ai", res.html, null);
              } else {
                appendMessage("ai", null, res.text);
              }
              if (res.spoken) speakText(res.spoken);
              nextStep();
            }, 800);
          }
        }, step.delay);
      }

      nextStep();
    }

    function resetChat(addGreeting = true) {
      if (autoPlayTimeout) clearTimeout(autoPlayTimeout);
      isAutoPlaying = false;
      stopSpeech();
      chatViewport.innerHTML = "";
      if (btnAutoPlay) {
        btnAutoPlay.innerHTML = `<span>▶</span> <span>Auto-Play Demo</span>`;
      }

      if (addGreeting) {
        appendMessage("ai", null, RESPONSES.greeting.text, "10:14 AM");
        // Only trigger audio if explicitly caused by user action (e.g. clicking reset)
        if (userHasInteracted && voiceEnabled) {
          speakText(RESPONSES.greeting.spoken);
        }
      }
    }

    // Attach Event Listeners
    if (btnVoice) {
      btnVoice.addEventListener("click", () => {
        userHasInteracted = true;
        voiceEnabled = !voiceEnabled;
        if (voiceEnabled) {
          btnVoice.innerHTML = `<span>🔊</span> <span>Voice: ON</span>`;
          btnVoice.classList.add("is-active");
          btnVoice.setAttribute("aria-pressed", "true");
          speakText("Voice enabled. I am listening.");
        } else {
          stopSpeech();
          btnVoice.innerHTML = `<span>🔇</span> <span>Voice: MUTED</span>`;
          btnVoice.classList.remove("is-active");
          btnVoice.setAttribute("aria-pressed", "false");
        }
      });
    }

    if (btnAutoPlay) {
      btnAutoPlay.addEventListener("click", () => {
        userHasInteracted = true;
        if (isAutoPlaying) {
          if (autoPlayTimeout) clearTimeout(autoPlayTimeout);
          isAutoPlaying = false;
          btnAutoPlay.innerHTML = `<span>▶</span> <span>Auto-Play Demo</span>`;
          stopSpeech();
        } else {
          runAutoPlayDemo();
        }
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", () => {
        userHasInteracted = true;
        resetChat(true);
      });
    }

    if (chatForm && chatInput) {
      chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        handleUserInput(chatInput.value);
      });
    }

    if (btnSend && chatInput) {
      btnSend.addEventListener("click", (e) => {
        e.preventDefault();
        handleUserInput(chatInput.value);
      });
    }

    if (chatInput) {
      chatInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleUserInput(chatInput.value);
        }
      });
    }

    if (promptChips) {
      promptChips.forEach(chip => {
        chip.addEventListener("click", () => {
          userHasInteracted = true;
          if (isAutoPlaying) {
            if (autoPlayTimeout) clearTimeout(autoPlayTimeout);
            isAutoPlaying = false;
            if (btnAutoPlay) {
              btnAutoPlay.innerHTML = `<span>▶</span> <span>Auto-Play Demo</span>`;
            }
          }
          const action = chip.getAttribute("data-action");
          const userText = CHIP_PROMPTS[action] || chip.textContent.trim();
          appendMessage("user", null, userText);
          respondWith(action);
        });
      });
    }

    // Initialize with greeting (silent on initial page load to respect browser autoplay policy)
    resetChat(true);
  }

  // Auto-init on page load
  document.addEventListener("DOMContentLoaded", () => {
    const chatWindows = document.querySelectorAll(".retro-chat-window");
    chatWindows.forEach(win => {
      initChatSimulator(win);
    });
  });
})();
