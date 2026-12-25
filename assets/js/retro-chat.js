/**
 * ZENVIX SOLUTIONS - 1990s Retro AI Chat Simulator
 * Interactive WhatsApp Bot Experience (Aria AI for Star Gym & Fitness)
 * High-contrast, keyboard-interactive, voice-enabled with Web Speech synthesis,
 * full conversation context memory, follow-up intent resolution, and modal lifecycle.
 */

(function () {
  "use strict";

  // Pre-configured rich response database
  const RESPONSES = {
    greeting: {
      text: "Hello! Welcome to <strong>Star Gym &amp; Fitness</strong>! 💪 I am <strong>Aria</strong>, your 24/7 AI membership concierge across our 9 branches. How can I help you reach your fitness goals today?",
      spoken: "Hello! Welcome to Star Gym and Fitness. I'm Aria, your 24/7 AI membership concierge. How can I help you today?"
    },

    about_aria: {
      text: "I am <strong>Aria AI</strong>, the virtual membership concierge created by <strong>Zenvix Solutions</strong> for Star Gym &amp; Fitness! 🤖<br><br>I handle member enquiries, explain membership plans, show branch schedules, and issue instant VIP trial passes 24/7 on WhatsApp and the web. How can I help you right now?",
      spoken: "I am Aria, an AI concierge built by Zenvix Solutions for Star Gym and Fitness. I am here 24/7 to answer pricing questions, branch timings, and book your workout sessions."
    },

    about_zenvix: {
      text: "<strong>Zenvix Solutions</strong> is a modern automation agency based in Siliguri, West Bengal. They build custom WhatsApp AI chatbots, multi-level AI agent workflows, CRMs, and high-performance websites for businesses across India! 🚀",
      spoken: "Zenvix Solutions builds WhatsApp chatbots, automated workflows, custom CRMs, and websites for growing businesses across India."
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
          💡 <em>Tip: You can test all equipment first with a <strong>Free 1-Day VIP Trial Demo</strong> before deciding!</em>
        </p>
      `,
      spoken: "Here are our current membership plans: Monthly pass at 1,499 rupees, Quarterly transformation at 3,999 with a free trainer assessment, and our Annual VIP plan at 11,999 rupees including custom diet charts and steam access."
    },

    pricing_steam: {
      text: "🧖 <strong>Steam &amp; Sauna Access:</strong><br>Unlimited steam and sauna access is <strong>100% complimentary</strong> with our <strong>Annual VIP Plan</strong> (₹11,999/yr).<br><br>For members on Monthly or Quarterly plans, single steam sessions can be availed as an add-on at <strong>₹300 per session</strong>. Would you like to try out our facilities with a free 1-day pass first?",
      spoken: "Steam and sauna access is completely free with our Annual VIP plan. On monthly or quarterly plans, single steam sessions can be added for 300 rupees."
    },

    pricing_trainers: {
      text: "🏋️‍♂️ <strong>Trainer Inclusions:</strong><br>With our <strong>Quarterly Plan</strong>, you receive <strong>1 Free Certified Personal Trainer Assessment</strong> including 1-on-1 body composition, posture check, and routine planning.<br><br>For dedicated personal coaching, 1-on-1 packages start at <strong>₹3,500/month</strong> for 12 personalized sessions with an ACE-certified coach. Shall I book a free trainer assessment for your trial session?",
      spoken: "Our Quarterly plan includes one free certified personal trainer assessment. Dedicated one-on-one personal training packages start at 3,500 rupees per month."
    },

    pricing_discounts: {
      text: "🎉 <strong>Discounts &amp; Offers at Star Gym:</strong><br>• <strong>Student Discount:</strong> 10% OFF quarterly and annual passes (with valid student ID card).<br>• <strong>Couple / Buddy Offer:</strong> 15% OFF when two people sign up together.<br>• <strong>Corporate Discount:</strong> Special group rates for teams of 5 or more.<br><br>Would you like to book your free trial first?",
      spoken: "We offer a 10% student discount, a 15% couple or buddy discount, and corporate group rates. You can test the gym first with a free one-day trial."
    },

    pricing_payment: {
      text: "💳 <strong>Payment Options:</strong><br>We accept all major payment modes across our branches: <strong>UPI (GPay, PhonePe, Paytm)</strong>, Credit/Debit cards, Net Banking, and Cash. No-cost EMI is also available on 6-month and 12-month passes!",
      spoken: "We accept UPI, cards, net banking, cash, and no-cost EMI on 6 and 12-month memberships."
    },

    demo: {
      text: "We would love to host you! 🏋️ You can experience our facility with a <strong>Free 1-Day VIP Workout Demo Session</strong>.<br><br>Which branch would you like to visit?<br>1️⃣ <strong>City Mall (Siliguri)</strong><br>2️⃣ <strong>Hill Cart Road</strong><br>3️⃣ <strong>Sevoke Road</strong><br><br>And which time suits you? (e.g. <em>'City Mall tomorrow at 6 PM'</em>)",
      spoken: "We would love to host you for a free one-day VIP trial workout! Which branch and time works best for you? City Mall, Hill Cart Road, or Sevoke Road?"
    },

    branches: {
      text: "📍 <strong>Star Gym &amp; Fitness Branch Network:</strong><br>• <strong>Siliguri Hub 1:</strong> City Mall, 3rd Floor (Opp. Cinepolis)<br>• <strong>Siliguri Hub 2:</strong> Hill Cart Road, Near Mahananda Bridge<br>• <strong>Siliguri Hub 3:</strong> Sevoke Road, 2nd Mile<br>• <em>+ 6 other regional partner clubs</em><br><br>⏰ <strong>Timings:</strong> Mon–Sat: 5:30 AM – 10:00 PM | Sun: 6:00 AM – 1:00 PM.<br><em>All memberships grant multi-branch cross access!</em>",
      spoken: "Star Gym operates across 9 branches in India, open Monday to Saturday from 5:30 AM to 10:00 PM, and Sundays 6:00 AM to 1:00 PM."
    },

    trainers: {
      html: `
        <p>🏋️‍♂️ <strong>Certified Personal Trainers &amp; Coaching:</strong></p>
        <p>All 9 Star Gym branches have ACE and Gold's certified personal trainers on the gym floor throughout the day.</p>
        <ul style="margin: 6px 0 8px 18px; padding: 0; font-size: 0.9rem; line-height: 1.5;">
          <li><strong>Free Assessment:</strong> 1-on-1 body composition &amp; posture analysis included with trial sessions.</li>
          <li><strong>1-on-1 Coaching:</strong> Personalized transformation, fat loss, and muscle hypertrophy guidance.</li>
          <li><strong>Female &amp; Male Coaches:</strong> Dedicated slots and certified coaches available all day.</li>
        </ul>
        <p>Would you like to book a <strong>Free 1-Day Trial Session</strong> with a certified trainer?</p>
      `,
      spoken: "All Star Gym branches feature certified fitness trainers, free initial body composition assessments, and personalized one-on-one coaching for fat loss and muscle gain."
    },

    trainers_female: {
      text: "👩‍🏫 <strong>Certified Female Trainers:</strong><br>Yes! We have certified female trainers available at all 3 Siliguri hubs during both morning (6:00 AM – 10:00 AM) and evening (4:00 PM – 8:00 PM) shifts for 1-on-1 coaching, strength training, and women's fitness guidance.",
      spoken: "Yes, certified female trainers are available at all Siliguri branches during both morning and evening hours."
    },

    facilities: {
      html: `
        <p>✨ <strong>Star Gym &amp; Fitness Amenities:</strong></p>
        <ul style="margin: 6px 0 8px 18px; padding: 0; font-size: 0.9rem; line-height: 1.5;">
          <li>🏃 <strong>Cardio Deck:</strong> High-end commercial treadmills, cross-trainers &amp; spin bikes.</li>
          <li>💪 <strong>Strength Floor:</strong> Olympic barbells, power racks, dumbbells up to 50kg &amp; plate-loaded machines.</li>
          <li>🧖 <strong>Steam &amp; Sauna:</strong> Complimentary luxury steam baths for VIP &amp; annual members.</li>
          <li>🚿 <strong>Showers &amp; Lockers:</strong> Clean shower stalls, dressing spaces &amp; RFID keycard lockers.</li>
          <li>❄️ <strong>Fully Air-Conditioned:</strong> 100% climate-controlled workout floors.</li>
        </ul>
      `,
      spoken: "Our facilities include fully air-conditioned workout floors, top-tier strength and cardio equipment, luxury steam and sauna rooms, and secure locker facilities."
    },

    facilities_lockers: {
      text: "🚿 <strong>Lockers &amp; Showers:</strong><br>Yes! All 9 Star Gym branches feature private clean shower stalls with continuous hot water, well-lit changing rooms, hair dryers, and RFID keycard lockers. Standard daily locker use is 100% complimentary for all active members.",
      spoken: "Yes, clean shower stalls with hot water, private changing areas, and RFID keycard lockers are free for all active members."
    },

    facilities_ac: {
      text: "❄️ <strong>Air Conditioning &amp; Air Quality:</strong><br>Yes! All workout zones, free weight areas, and cardio floors are 100% climate-controlled with commercial air conditioning and fresh-air air filtration systems.",
      spoken: "Yes, all workout areas and cardio floors are 100 percent climate controlled."
    },

    facilities_parking: {
      text: "🚗 <strong>Parking Facility:</strong><br>Yes, free dedicated parking for both two-wheelers and four-wheelers is available at our Siliguri City Mall, Hill Cart Road, and Sevoke Road hubs for all members and trial guests.",
      spoken: "Yes, dedicated parking for cars and two-wheelers is provided free at all our Siliguri branches."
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

    timings_sunday: {
      text: "⏰ <strong>Sunday Hours:</strong><br>All 9 Star Gym branches are open on <strong>Sundays from 6:00 AM to 1:00 PM</strong> for recovery workouts, mobility drills, and open floor sessions. We close at 1:00 PM on Sunday for full facility deep-cleaning.",
      spoken: "On Sundays we are open from 6:00 AM to 1:00 PM for open floor workout and recovery sessions."
    },

    timings_quiet: {
      text: "🧘 <strong>Quietest Workout Hours:</strong><br>If you like a relaxed gym floor without waiting for equipment, the best time to visit is between <strong>10:00 AM and 4:00 PM</strong> on weekdays. Peak workout rush is usually 6:30–8:30 AM and 6:30–8:30 PM.",
      spoken: "Our quietest workout window is between 10:00 AM and 4:00 PM on weekdays."
    },

    diet: {
      html: `
        <p>🥗 <strong>Nutrition &amp; Diet Support:</strong></p>
        <p>Every member on our Quarterly and Annual VIP plans receives a customized nutrition &amp; macro breakdown prepared by certified sports nutritionists.</p>
        <p>We tailor vegetarian, non-vegetarian, vegan, and diabetic-friendly diet charts matching your calorie deficit or muscle surplus target.</p>
      `,
      spoken: "We provide tailored nutrition plans and macro guidance for fat loss or muscle gain, complimentary with our quarterly and annual memberships."
    },

    booking_checklist: {
      text: "👟 <strong>What to bring for your VIP Trial:</strong><br>• Comfortable athletic workout wear<br>• Clean indoor sport shoes (mandatory on gym floor)<br>• Water bottle &amp; sweat towel<br><br>Lockers, showers, and water refills are free. Just present your VIP Pass at the reception desk when you arrive!",
      spoken: "Please bring workout wear, clean indoor sport shoes, and a water bottle. Lockers and showers are provided free of charge."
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

    fallback_help: {
      html: `
        <p>I want to make sure you get the exact information you need! 🤖 As Star Gym's AI concierge, I can help you with:</p>
        <ul style="margin: 6px 0 8px 18px; padding: 0; font-size: 0.9rem; line-height: 1.5;">
          <li>💰 <strong>Membership Plans &amp; Pricing</strong> (Monthly, Quarterly, Annual VIP)</li>
          <li>⏰ <strong>Opening Hours &amp; Sunday Timings</strong></li>
          <li>🧖 <strong>Amenities</strong> (Cardio deck, steam/sauna, lockers, AC)</li>
          <li>💪 <strong>Personal Trainers &amp; Free Assessments</strong></li>
          <li>🏋️ <strong>Booking your Free 1-Day VIP Trial Pass</strong></li>
        </ul>
        <p>Feel free to ask any question or tap one of the quick buttons below!</p>
      `,
      spoken: "I can help you with membership pricing, opening hours, facilities like steam and lockers, personal trainers, or booking your free trial pass. What would you like to know?"
    }
  };

  // Helper to generate dynamic VIP ticket HTML
  function renderVipTicketHTML(guestName, branch, slotTime, passNumber) {
    const finalName = guestName || "Guest Prospect";
    const finalBranch = branch || "City Mall, Siliguri (#3)";
    const finalSlot = slotTime || "Tomorrow @ 6:00 PM IST";
    const finalPass = passNumber || ("#SG-DEMO-" + Math.floor(1000 + Math.random() * 9000));

    return `
      <p>Your VIP Trial Session has been scheduled! Here is your digital entry pass:</p>
      <div class="chat-vip-ticket">
        <div class="ticket-header">
          <span class="ticket-title">★ STAR GYM &amp; FITNESS // VIP DEMO PASS ★</span>
          <span class="ticket-status-tag">CONFIRMED</span>
        </div>
        <div class="ticket-grid">
          <div class="ticket-cell">
            <strong>PASS NUMBER:</strong>
            <span>${finalPass}</span>
          </div>
          <div class="ticket-cell">
            <strong>GUEST NAME:</strong>
            <span>${escapeHTML(finalName)}</span>
          </div>
          <div class="ticket-cell">
            <strong>BRANCH LOCATION:</strong>
            <span>${escapeHTML(finalBranch)}</span>
          </div>
          <div class="ticket-cell">
            <strong>RESERVED SLOT:</strong>
            <span>${escapeHTML(finalSlot)}</span>
          </div>
          <div class="ticket-cell" style="grid-column: span 2;">
            <strong>SESSION PERKS:</strong>
            <span>Full Floor Trial + Free Body-Fat Assessment + Locker Access</span>
          </div>
        </div>
        <div class="ticket-barcode" aria-hidden="true"></div>
      </div>
      <p style="margin-top: 8px; font-size: 0.88rem; color: #1b6e3f; font-weight: 600;">
        ✅ Confirmed! Present this digital pass at the reception desk. See you on the gym floor!
      </p>
    `;
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Pre-configured prompt chips
  const CHIP_PROMPTS = {
    pricing: "What are your gym membership plans and pricing?",
    demo: "I would like to book a free demo workout session!",
    pass: "Confirm my booking for Siliguri City Mall branch tomorrow at 6 PM.",
    branches: "Where are your branches located and what are your timings?",
    trainers: "Do you have certified personal trainers available?",
    facilities: "What amenities, steam, and equipment does Star Gym have?",
    timings: "What are your daily opening and closing hours?",
    contact: "How can I contact your branch desk directly?"
  };

  /**
   * AI Response Dispatcher:
   * Structured for future live LLM/API integration (e.g. n8n webhook, OpenAI, Anthropic, or custom endpoint).
   * Falls back gracefully to intelligent local context-aware simulation engine.
   */
  async function generateBotResponse(userText, contextState) {
    // 1. Check if an external AI endpoint is configured (ready for future backend hook)
    if (window.ZENVIX_AI_CONFIG && window.ZENVIX_AI_CONFIG.apiEndpoint) {
      try {
        const response = await fetch(window.ZENVIX_AI_CONFIG.apiEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: userText,
            context: contextState,
            timestamp: new Date().toISOString()
          })
        });
        if (response.ok) {
          const data = await response.json();
          if (data && (data.reply || data.text || data.html)) {
            return {
              text: data.reply || data.text,
              html: data.html || null,
              spoken: data.spoken || (data.reply || data.text || "").replace(/<[^>]*>?/gm, "")
            };
          }
        }
      } catch (err) {
        console.warn("[Zenvix AI Simulator] Live endpoint unavailable, falling back to local simulation:", err);
      }
    }

    // 2. Local Context-Aware Simulation Engine
    return processSimulatedGymAI(userText, contextState);
  }

  /**
   * Intelligent Context-Aware Simulation Engine for Star Gym & Fitness
   */
  function processSimulatedGymAI(rawText, state) {
    const text = (rawText || "").trim().toLowerCase();
    if (!text) {
      return RESPONSES.fallback_help;
    }

    // -------------------------------------------------------------
    // CONTEXT FLOW 1: Active Multi-Step Booking Conversation
    // -------------------------------------------------------------
    if (state.bookingStep === "awaiting_branch_time") {
      // User is specifying branch and/or time slot
      let chosenBranch = "City Mall, Siliguri (#3)";
      if (text.includes("hill cart") || text.includes("mahananda")) {
        chosenBranch = "Hill Cart Road, Siliguri (#2)";
      } else if (text.includes("sevoke") || text.includes("2nd mile")) {
        chosenBranch = "Sevoke Road, Siliguri (#1)";
      } else if (text.includes("city mall") || text.includes("cinepolis")) {
        chosenBranch = "City Mall, Siliguri (#3)";
      }

      let chosenSlot = "Tomorrow @ 6:00 PM IST";
      if (text.includes("morning") || text.includes("am")) {
        const matchHour = text.match(/(\d{1,2})\s*(:\s*\d{2})?\s*(am)?/i);
        chosenSlot = matchHour ? `Tomorrow @ ${matchHour[1]}:00 AM IST` : "Tomorrow Morning @ 8:00 AM IST";
      } else if (text.includes("evening") || text.includes("pm")) {
        const matchHour = text.match(/(\d{1,2})\s*(:\s*\d{2})?\s*(pm)?/i);
        chosenSlot = matchHour ? `Tomorrow @ ${matchHour[1]}:00 PM IST` : "Tomorrow Evening @ 6:00 PM IST";
      } else if (text.includes("today")) {
        chosenSlot = "Today @ 6:30 PM IST";
      }

      state.bookingData.branch = chosenBranch;
      state.bookingData.time = chosenSlot;
      state.bookingStep = "awaiting_name";
      state.lastTopic = "booking";

      return {
        text: `Got it! Slot noted for <strong>${chosenBranch}</strong> (${chosenSlot}). 🎯<br><br>May I know your <strong>Full Name</strong> so I can generate your personalized digital VIP Trial Pass?`,
        spoken: `Got it! Selected ${chosenBranch}. May I have your name to issue your VIP trial pass?`
      };
    }

    if (state.bookingStep === "awaiting_name") {
      // Extract guest name cleanly
      let guestName = rawText.trim();
      guestName = guestName.replace(/^(my name is|i am|this is|name:?|it'?s)\s+/i, "").trim();
      if (!guestName || guestName.length < 2) {
        guestName = "Guest Prospect";
      }

      const passId = "#SG-DEMO-" + Math.floor(2000 + Math.random() * 7000);
      state.bookingData.name = guestName;
      state.bookingData.passId = passId;
      state.bookingStep = "confirmed";
      state.lastTopic = "booking";

      return {
        html: renderVipTicketHTML(guestName, state.bookingData.branch, state.bookingData.time, passId),
        spoken: `Your free VIP trial session is officially confirmed, ${guestName}! Pass number ${passId.replace('#', '')} has been generated. See you on the gym floor!`
      };
    }

    // Follow-ups if booking was already confirmed
    if (state.bookingStep === "confirmed" && /\b(bring|wear|clothes|shoes|towel|water|cancel|reschedule|what to do)\b/i.test(text)) {
      return RESPONSES.booking_checklist;
    }

    // -------------------------------------------------------------
    // CONTEXT FLOW 2: Contextual Follow-up Matching based on Last Topic
    // -------------------------------------------------------------
    if (state.lastTopic === "pricing") {
      // Follow-up about steam/sauna in relation to pricing
      if (/\b(steam|sauna|bath|jacuzzi)\b/i.test(text)) {
        return RESPONSES.pricing_steam;
      }
      // Follow-up about personal trainers in pricing
      if (/\b(trainers?|coach|pt|personal train\w*)\b/i.test(text)) {
        return RESPONSES.pricing_trainers;
      }
      // Follow-up about discounts/offers/students
      if (/\b(discount|discounts|offer|offers|student|college|couple|deal|deals)\b/i.test(text)) {
        return RESPONSES.pricing_discounts;
      }
      // Follow-up about payment modes
      if (/\b(pay|payment|upi|gpay|card|cash|emi|installments?)\b/i.test(text)) {
        return RESPONSES.pricing_payment;
      }
      // Follow-up about trying before paying
      if (/\b(try|test|trial|before (joining|paying|buying)|first)\b/i.test(text)) {
        state.bookingStep = "awaiting_branch_time";
        state.lastTopic = "booking";
        return RESPONSES.demo;
      }
    }

    if (state.lastTopic === "timings") {
      // Follow-up about Sunday
      if (/\b(sunday|weekend|sundays)\b/i.test(text)) {
        return RESPONSES.timings_sunday;
      }
      // Follow-up about crowded / quiet time
      if (/\b(crowd|crowded|rush|quiet|peaceful|empty|best time|least busy)\b/i.test(text)) {
        return RESPONSES.timings_quiet;
      }
      // Follow-up about branches
      if (/\b(all branches|different|same time)\b/i.test(text)) {
        return {
          text: "Yes, all 9 Star Gym branches follow the exact same schedule: <strong>Monday to Saturday 5:30 AM – 10:00 PM</strong>, and <strong>Sundays 6:00 AM – 1:00 PM</strong>.",
          spoken: "Yes, all our branches follow the exact same operating hours."
        };
      }
    }

    if (state.lastTopic === "facilities") {
      if (/\b(locker|lockers|shower|showers|bath|changing)\b/i.test(text)) {
        return RESPONSES.facilities_lockers;
      }
      if (/\b(ac\b|air condition\w*|cooling|heat)\b/i.test(text)) {
        return RESPONSES.facilities_ac;
      }
      if (/\b(park|parking|car|bike|scooter|vehicle)\b/i.test(text)) {
        return RESPONSES.facilities_parking;
      }
      if (/\b(steam|sauna)\b/i.test(text)) {
        return RESPONSES.pricing_steam;
      }
    }

    if (state.lastTopic === "trainers") {
      if (/\b(female|lady|women|girl)\b/i.test(text)) {
        return RESPONSES.trainers_female;
      }
      if (/\b(cost|fee|charge|price|how much|package)\b/i.test(text)) {
        return RESPONSES.pricing_trainers;
      }
      if (/\b(diet|nutrition|food|meal)\b/i.test(text)) {
        return RESPONSES.diet;
      }
    }

    // -------------------------------------------------------------
    // CONTEXT FLOW 3: Direct Natural Language Intent Classifier
    // -------------------------------------------------------------

    // Greetings
    if (/^(hi|hello|hey|hola|namaste|good\s*(morning|afternoon|evening)|yo\b|halo\b|hii+)/i.test(text) || text === "hi" || text === "hello") {
      return RESPONSES.greeting;
    }

    // Identity: Aria AI
    if (/\b(who are you|what is aria|who is aria|about you|your name|are you (an? )?(ai|bot)|who made you)\b/i.test(text)) {
      return RESPONSES.about_aria;
    }

    // Identity: Zenvix Solutions
    if (/\b(zenvix|zenvix solutions|zenvix automation|company|agency|who built you)\b/i.test(text)) {
      return RESPONSES.about_zenvix;
    }

    // Pricing / Plans / Fees / Cost
    if (/\b(price|pricing|plan|plans|cost|costs|fee|fees|rate|rates|charge|charges|membership|subscriptions?|how much|package|packages)\b/i.test(text)) {
      state.lastTopic = "pricing";
      return RESPONSES.pricing;
    }

    // Booking / Demo / Free Trial / Visit
    if (/\b(demo|trial|free session|try|book|booking|join|enroll|register|visit|free day|guest pass|appointment)\b/i.test(text)) {
      state.lastTopic = "booking";
      state.bookingStep = "awaiting_branch_time";
      return RESPONSES.demo;
    }

    // Pass / Ticket Confirmation Shortcut
    if (/\b(vip pass|entry pass|get pass|show pass|confirmed?|ticket|tickets?|generate pass)\b/i.test(text)) {
      const passId = "#SG-DEMO-" + Math.floor(2000 + Math.random() * 7000);
      state.lastTopic = "booking";
      state.bookingStep = "confirmed";
      return {
        html: renderVipTicketHTML("Rohit S. (Prospect)", "City Mall, Siliguri (#3)", "Tomorrow @ 6:00 PM IST", passId),
        spoken: `Your free VIP trial demo session is officially confirmed! Pass number ${passId.replace('#', '')} has been generated.`
      };
    }

    // Operating Hours / Timings / Sunday
    if (/\b(times?|timings?|hours?|open|opens|opening|close|closes|closing|schedule|schedules|sunday|morning slot|evening slot)\b/i.test(text)) {
      state.lastTopic = "timings";
      if (text.includes("sunday")) {
        return RESPONSES.timings_sunday;
      }
      return RESPONSES.timings;
    }

    // Facilities / Amenities / Equipment / Steam / Locker
    if (/\b(facilities|facility|equipments?|machines?|steam|sauna|showers?|lockers?|cardio|weights?|ac\b|air condition\w*|dumbbells?|treadmills?|amenit\w*)\b/i.test(text)) {
      state.lastTopic = "facilities";
      if (text.includes("locker") || text.includes("shower")) {
        return RESPONSES.facilities_lockers;
      }
      if (text.includes("steam") || text.includes("sauna")) {
        return RESPONSES.pricing_steam;
      }
      return RESPONSES.facilities;
    }

    // Trainers / Coaching / Assessment
    if (/\b(trainers?|coach|coaches|coaching|instructors?|pt\b|personal train\w*|body\s*fat|weight\s*loss|muscle)\b/i.test(text)) {
      state.lastTopic = "trainers";
      if (text.includes("female") || text.includes("lady") || text.includes("women")) {
        return RESPONSES.trainers_female;
      }
      return RESPONSES.trainers;
    }

    // Branches / Locations / Siliguri
    if (/\b(branch|branches|locations?|address|where|siliguri|city mall|hill cart|sevoke|near me|directions?)\b/i.test(text)) {
      state.lastTopic = "branches";
      return RESPONSES.branches;
    }

    // Diet / Nutrition
    if (/\b(diet|diets|nutrition|nutritional|foods?|meals?|protein|calories?|supplements?|diet\s*charts?)\b/i.test(text)) {
      state.lastTopic = "diet";
      return RESPONSES.diet;
    }

    // Contact / Human Desk
    if (/\b(contact|phone|calls?|numbers?|whatsapp|helpline|human|managers?|owners?|desk|reception|talk to|agent)\b/i.test(text)) {
      state.lastTopic = "contact";
      return RESPONSES.contact;
    }

    // Politeness / Thanks / Exit
    if (/^(thanks?|thank you|great|awesome|cool|perfect|bye|goodbye|see ya|ok|okay|got it)\b/i.test(text)) {
      return RESPONSES.thanks;
    }

    // Default Fallback with guided actions
    return RESPONSES.fallback_help;
  }

  /**
   * Initializes a chat simulator controller on a container (.retro-chat-window)
   */
  function initChatSimulator(container) {
    if (!container || container.dataset.chatInitialized === "true") return;
    container.dataset.chatInitialized = "true";

    const chatViewport = container.querySelector(".retro-chat-viewport");
    const typingIndicator = container.querySelector(".chat-typing-box");
    const avatarBox = container.querySelector(".chat-avatar-box");
    const btnVoice = container.querySelector(".btn-voice");
    const btnAutoPlay = container.querySelector(".btn-autoplay");
    const btnReset = container.querySelector(".btn-reset");
    const btnClose = container.querySelector(".btn-modal-close, .btn-modal-exit, .btn-page-close, .btn-simulator-exit, .media-win-btn[aria-label*='Close']");
    const btnMax = container.querySelector(".btn-modal-max, .btn-page-max, .media-win-btn[aria-label*='Maximize']");
    const chatForm = container.querySelector(".chat-form-row");
    const chatInput = container.querySelector(".chat-text-input");
    const btnSend = container.querySelector(".chat-send-btn");
    const promptChips = container.querySelectorAll(".chat-prompt-chip");
    const errorBanner = container.querySelector(".chat-error-banner");
    const errorDismiss = container.querySelector(".chat-error-dismiss");

    // Conversation State Tracker
    const state = {
      lastTopic: null,
      bookingStep: "idle", // 'idle' | 'awaiting_branch_time' | 'awaiting_name' | 'confirmed'
      bookingData: {
        branch: null,
        time: null,
        name: null,
        passId: null
      },
      history: []
    };

    let voiceEnabled = true;
    let isAutoPlaying = false;
    let autoPlayTimeout = null;
    let availableVoices = [];
    let userHasInteracted = false;
    let isProcessing = false;

    // Speech synthesis caching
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
      if (!voiceEnabled || !text || !("speechSynthesis" in window)) return;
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
      if (!chatViewport) return;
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

      // Track in history
      state.history.push({
        sender,
        text: textContent || card.innerText,
        time: timeEl.textContent
      });
    }

    function showTyping(show) {
      if (!typingIndicator) return;
      typingIndicator.style.display = show ? "inline-flex" : "none";
      if (show && chatViewport) {
        chatViewport.scrollTop = chatViewport.scrollHeight;
      }
    }

    function showError(message) {
      if (!errorBanner) return;
      const span = errorBanner.querySelector("span");
      if (span && message) span.textContent = message;
      errorBanner.style.display = "flex";
    }

    function hideError() {
      if (errorBanner) errorBanner.style.display = "none";
    }

    async function handleUserInput(rawText) {
      const text = rawText ? rawText.trim() : "";
      if (!text) {
        // Validation error: empty message
        if (chatInput) {
          chatInput.classList.remove("input-shake");
          void chatInput.offsetWidth; // trigger reflow
          chatInput.classList.add("input-shake");
          chatInput.focus();
        }
        return;
      }

      if (isProcessing) return;
      isProcessing = true;
      userHasInteracted = true;
      hideError();

      if (isAutoPlaying) {
        if (autoPlayTimeout) clearTimeout(autoPlayTimeout);
        isAutoPlaying = false;
        if (btnAutoPlay) btnAutoPlay.innerHTML = `<span>▶</span> <span>Auto-Play Demo</span>`;
      }

      appendMessage("user", null, text);
      if (chatInput) chatInput.value = "";

      showTyping(true);

      // Realistic thinking delay
      const thinkDelay = Math.min(850, Math.max(450, text.length * 15));

      setTimeout(async () => {
        try {
          const reply = await generateBotResponse(text, state);
          showTyping(false);
          isProcessing = false;

          if (reply.html) {
            appendMessage("ai", reply.html, null);
          } else {
            appendMessage("ai", null, reply.text);
          }

          if (userHasInteracted && reply.spoken) {
            speakText(reply.spoken);
          }
        } catch (err) {
          showTyping(false);
          isProcessing = false;
          console.error("Chat simulator error:", err);
          showError("Unable to process message. Please check input and try again.");
          appendMessage("ai", null, RESPONSES.fallback_help.html || RESPONSES.fallback_help.text);
        }
      }, thinkDelay);
    }

    const AUTO_DEMO_STEPS = [
      { role: "user", text: "Hi! I want to check membership plans and pricing for Star Gym.", delay: 500 },
      { role: "ai", key: "pricing", delay: 1400 },
      { role: "user", text: "Can I book a demo session first before joining?", delay: 3800 },
      { role: "ai", key: "demo", delay: 1400 },
      { role: "user", text: "City Mall branch tomorrow at 6 PM please!", delay: 3500 },
      { role: "ai", text: "Got it! Slot noted for <strong>City Mall, Siliguri (#3)</strong> (Tomorrow @ 6:00 PM IST). 🎯<br><br>May I know your <strong>Full Name</strong> so I can generate your personalized digital VIP Trial Pass?", spoken: "Got it! Selected City Mall at 6 PM. May I have your name to issue your VIP trial pass?", delay: 1500 },
      { role: "user", text: "Rohit Sharma", delay: 3200 },
      { role: "ai", html: renderVipTicketHTML("Rohit Sharma", "City Mall, Siliguri (#3)", "Tomorrow @ 6:00 PM IST", "#SG-DEMO-8842"), spoken: "Your free VIP trial session is officially confirmed, Rohit Sharma! Pass number SG-DEMO-8842 has been generated. See you on the gym floor!", delay: 1600 }
    ];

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
              if (step.html) {
                appendMessage("ai", step.html, null);
              } else if (step.key && RESPONSES[step.key]) {
                const res = RESPONSES[step.key];
                if (res.html) appendMessage("ai", res.html, null);
                else appendMessage("ai", null, res.text);
                if (res.spoken) speakText(res.spoken);
              } else {
                appendMessage("ai", null, step.text);
                if (step.spoken) speakText(step.spoken);
              }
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
      if (btnAutoPlay) {
        btnAutoPlay.innerHTML = `<span>▶</span> <span>Auto-Play Demo</span>`;
      }
      stopSpeech();
      hideError();
      isProcessing = false;
      state.lastTopic = null;
      state.bookingStep = "idle";
      state.bookingData = { branch: null, time: null, name: null, passId: null };
      state.history = [];

      if (chatViewport) {
        chatViewport.innerHTML = "";
      }

      if (addGreeting) {
        appendMessage("ai", null, RESPONSES.greeting.text, "10:14 AM");
        if (userHasInteracted && voiceEnabled) {
          speakText(RESPONSES.greeting.spoken);
        }
      }
    }

    // Attach Event Listeners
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
    if (btnVoice) {
      btnVoice.addEventListener("click", () => {
        userHasInteracted = true;
        voiceEnabled = !voiceEnabled;
        if (voiceEnabled) {
          btnVoice.innerHTML = `<span>🔊</span> <span>Voice: ON</span>`;
          btnVoice.classList.add("is-active");
          btnVoice.setAttribute("aria-pressed", "true");
          speakText("Voice enabled. I am ready to assist you.");
        } else {
          stopSpeech();
          btnVoice.innerHTML = `<span>🔇</span> <span>Voice: MUTED</span>`;
          btnVoice.classList.remove("is-active");
          btnVoice.setAttribute("aria-pressed", "false");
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
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          handleUserInput(chatInput.value);
        }
      });
    }

    if (promptChips) {
      promptChips.forEach(chip => {
        chip.addEventListener("click", () => {
          userHasInteracted = true;
          const action = chip.getAttribute("data-action");
          const userText = CHIP_PROMPTS[action] || chip.textContent.trim();
          handleUserInput(userText);
        });
      });
    }

    if (errorDismiss) {
      errorDismiss.addEventListener("click", () => hideError());
    }

    if (btnMax) {
      btnMax.addEventListener("click", () => {
        container.classList.toggle("is-maximized");
        const isMax = container.classList.contains("is-maximized");
        btnMax.setAttribute("aria-label", isMax ? "Restore window size" : "Maximize window");
        btnMax.textContent = isMax ? "❐" : "□";
      });
    }

    // Initialize initial greeting
    resetChat(true);
  }

  /**
   * Modal Lifecycle Manager:
   * Handles opening, closing, focus-trapping, and keyboard accessibility for the Live AI Chat Simulator modal.
   */
  function initModalManager() {
    let lastActiveElement = null;

    // Helper to find or lazily create modal markup if not already present
    function getModalElement() {
      let modal = document.getElementById("ai-chat-simulator-modal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "ai-chat-simulator-modal";
        modal.className = "chat-simulator-modal-backdrop";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.setAttribute("aria-labelledby", "modal-simulator-title");
        modal.setAttribute("hidden", "");

        modal.innerHTML = `
          <div class="retro-chat-window modal-window" id="gym-ai-chat-simulator-modal">
            <!-- Retro Title Strip -->
            <div class="retro-title-strip">
              <div class="title-left">
                <span class="retro-box-dots"><span></span><span></span></span>
                <span id="modal-simulator-title">ZENVIX_AI_SIMULATOR.EXE // ARIA_AI_STAR_GYM_CONCIERGE</span>
              </div>
              <div class="media-window-controls">
                <button type="button" class="media-win-btn btn-modal-max" aria-label="Maximize window" title="Expand / Standard">□</button>
                <button type="button" class="media-win-btn btn-modal-close" aria-label="Close chat simulator" title="Close (Esc)">✕</button>
              </div>
            </div>

            <!-- Retro Window Menu Bar -->
            <div class="retro-window-menu" aria-hidden="true">
              <span><u>F</u>ile</span>
              <span><u>E</u>dit</span>
              <span><u>V</u>iew</span>
              <span><u>M</u>essenger</span>
              <span><u>A</u>udio</span>
              <span class="menu-close-action" style="margin-left: auto; cursor: pointer;" title="Close dialog">Close [Esc]</span>
            </div>

            <!-- Chat App Header -->
            <div class="chat-app-header">
              <div class="chat-ai-profile">
                <div class="chat-avatar-box" aria-hidden="true">
                  <div class="avatar-pixel-face">
                    <span class="avatar-eye left"></span>
                    <span class="avatar-eye right"></span>
                    <span class="avatar-mouth"></span>
                  </div>
                </div>
                <div class="chat-profile-meta">
                  <h4>Aria AI — Star Gym Concierge</h4>
                  <p><span class="online-indicator">● Online</span> • WhatsApp Cloud API • 9 Branches • <em>Live Simulator</em></p>
                </div>
              </div>

              <!-- Simulator Controls -->
              <div class="chat-header-actions">
                <div class="chat-audio-wave" aria-hidden="true" title="Audio voice frequency">
                  <span class="wave-bar"></span>
                  <span class="wave-bar"></span>
                  <span class="wave-bar"></span>
                  <span class="wave-bar"></span>
                </div>
                <button type="button" class="chat-tool-btn btn-voice is-active" aria-pressed="true" aria-label="Toggle voice speech synthesis">
                  <span>🔊</span> <span>Voice: ON</span>
                </button>
                <button type="button" class="chat-tool-btn btn-reset" aria-label="Reset conversation">
                  <span>↺</span> <span>Reset</span>
                </button>
                <button type="button" class="chat-tool-btn btn-modal-exit" aria-label="Close simulator">
                  <span>✕</span> <span>Close</span>
                </button>
              </div>
            </div>

            <!-- Main Scrollable Chat Log -->
            <div class="retro-chat-viewport" role="log" aria-live="polite" aria-label="Live conversation with Aria AI"></div>

            <!-- Typing Indicator -->
            <div class="chat-typing-box" aria-hidden="true" style="display: none;">
              <span>Aria AI is typing</span>
              <div class="typing-dot-anim">
                <span></span><span></span><span></span>
              </div>
            </div>

            <!-- Error Banner -->
            <div class="chat-error-banner" style="display: none;" role="alert">
              <span>⚠️ Unable to process message. Please check input and try again.</span>
              <button type="button" class="chat-error-dismiss" aria-label="Dismiss error">✕</button>
            </div>

            <!-- Chat Input & Quick Action Chips -->
            <div class="chat-input-deck">
              <div class="chat-chips-bar" aria-label="Quick questions">
                <span class="chips-label">QUICK PROMPT:</span>
                <button type="button" class="chat-prompt-chip" data-action="pricing">💰 Pricing Plans</button>
                <button type="button" class="chat-prompt-chip" data-action="demo">🏋️ Book Free Demo</button>
                <button type="button" class="chat-prompt-chip" data-action="branches">📍 Gym Branches</button>
                <button type="button" class="chat-prompt-chip" data-action="trainers">💪 Trainers</button>
                <button type="button" class="chat-prompt-chip" data-action="facilities">🧖 Facilities &amp; Steam</button>
                <button type="button" class="chat-prompt-chip" data-action="timings">⏰ Operating Hours</button>
              </div>

              <form class="chat-form-row" onsubmit="return false;">
                <input type="text" 
                       class="chat-text-input" 
                       placeholder="Ask about plans, timings, facilities, or book a free trial..." 
                       aria-label="Message to Aria AI">
                <button type="submit" class="chat-send-btn" aria-label="Send message">
                  <span>↵</span> <span>SEND</span>
                </button>
              </form>
            </div>

            <!-- Bottom WhatsApp Call-To-Action Dock -->
            <div class="chat-bottom-cta">
              <div class="chat-bottom-cta-text">
                <strong>Want this exact WhatsApp bot for your business?</strong> Custom branded &amp; deployed in 48 hours.
              </div>
              <a href="https://wa.me/918509352128?text=Hi%20Zenvix%2C%20I%20tested%20the%20AI%20Chat%20Simulator%20on%20your%20website%20and%20want%20to%20discuss%20a%20similar%20system%20for%20my%20business." 
                 class="btn btn-whatsapp btn-small" 
                 target="_blank" 
                 rel="noopener noreferrer">
                <img src="/assets/icons/whatsapp.svg" alt="" aria-hidden="true" width="16" height="16">
                <span>Deploy This for Your Business</span>
              </a>
            </div>
          </div>
        `;

        document.body.appendChild(modal);
      }

      // Initialize simulator logic on the window inside modal
      const modalWindow = modal.querySelector(".retro-chat-window");
      if (modalWindow && modalWindow.dataset.chatInitialized !== "true") {
        initChatSimulator(modalWindow);
      }

      return modal;
    }

    function openModal(triggerEl) {
      lastActiveElement = triggerEl || document.activeElement;
      const modal = getModalElement();

      modal.removeAttribute("hidden");
      document.body.classList.add("chat-modal-open");

      // Trigger animation frame for transition
      requestAnimationFrame(() => {
        modal.classList.add("is-active");
        const input = modal.querySelector(".chat-text-input");
        if (input) {
          setTimeout(() => input.focus(), 150);
        }
      });
    }

    function closeModal() {
      const modal = document.getElementById("ai-chat-simulator-modal");
      if (!modal || !modal.classList.contains("is-active")) return;

      modal.classList.remove("is-active");
      document.body.classList.remove("chat-modal-open");

      // Stop any speech synthesis from the modal
      if ("speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }

      setTimeout(() => {
        modal.setAttribute("hidden", "");
        if (lastActiveElement && typeof lastActiveElement.focus === "function") {
          lastActiveElement.focus();
        }
      }, 240);
    }

    // Attach click listeners to all simulator openers
    document.addEventListener("click", (e) => {
      // Open button
      const openTrigger = e.target.closest("[data-open-chat-simulator]");
      if (openTrigger) {
        e.preventDefault();
        openModal(openTrigger);
        return;
      }

      // Close button inside modal
      const closeTrigger = e.target.closest(".btn-modal-close, .btn-modal-exit, .menu-close-action, [data-close-chat-simulator]");
      if (closeTrigger && closeTrigger.closest("#ai-chat-simulator-modal")) {
        e.preventDefault();
        closeModal();
        return;
      }

      // Backdrop click (outside .modal-window)
      const modal = document.getElementById("ai-chat-simulator-modal");
      if (modal && modal.classList.contains("is-active") && e.target === modal) {
        closeModal();
      }
    });

    // Escape key listener
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const modal = document.getElementById("ai-chat-simulator-modal");
        if (modal && modal.classList.contains("is-active")) {
          e.preventDefault();
          closeModal();
        }
      }
    });

    // Expose global methods for programmatic access if needed
    window.ZenvixChatSimulator = {
      open: () => openModal(),
      close: () => closeModal()
    };
  }

  /**
   * Dedicated Simulator Page Navigation (Close button, Esc key, Back to Home)
   */
  function initSimulatorPageNavigation() {
    function goBack() {
      if (window.history.length > 1 && document.referrer && document.referrer.includes(window.location.host)) {
        window.history.back();
      } else {
        window.location.href = "/";
      }
    }

    const closeBtns = document.querySelectorAll(".btn-page-close, .btn-simulator-exit, .menu-back-link");
    closeBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        goBack();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const modal = document.getElementById("ai-chat-simulator-modal");
        if (!modal || modal.hasAttribute("hidden") || !modal.classList.contains("is-active")) {
          if (document.querySelector(".page-standalone-window")) {
            e.preventDefault();
            goBack();
          }
        }
      }
    });
  }

  // Auto-initialize when DOM is ready
  document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize any static inline / standalone simulators on the page
    const staticWindows = document.querySelectorAll(".retro-chat-window:not(.modal-window)");
    staticWindows.forEach(win => {
      initChatSimulator(win);
    });

    // 2. Initialize dedicated simulator page navigation
    initSimulatorPageNavigation();

    // 3. Initialize modal system
    initModalManager();
  });
})();
