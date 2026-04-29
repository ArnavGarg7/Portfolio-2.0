// ==========================================
// "Ask Arnav" — AI Chatbot Trained on Arnav's Data
// Works fully offline with comprehensive knowledge base
// Optional: Add Gemini API key for conversational AI
// ==========================================

(function () {
    const fab = document.getElementById('chatbotFab');
    const panel = document.getElementById('chatbotPanel');
    const closeBtn = document.getElementById('chatbotClose');
    const messagesContainer = document.getElementById('chatbotMessages');
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSend');
    const chipsContainer = document.getElementById('chatbotChips');
    if (!fab || !panel) return;

    // ---- GEMINI CONFIG (Optional — works without it) ----
    const GEMINI_API_KEY = 'AIzaSyBgf967g3VuQqWbgNSH1lAs7blceHmA3j0';
    const GEMINI_MODEL = 'gemini-1.5-flash';
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

    // =====================================================
    // ARNAV'S COMPLETE KNOWLEDGE BASE
    // =====================================================
    const KB = {
        identity: {
            name: 'Arnav Garg',
            location: 'Lucknow, Uttar Pradesh, India',
            email: 'arnavgargdps@gmail.com',
            phone: '+91 9453833395',
            college: 'University of Petroleum and Energy Studies (UPES), Dehradun',
            degree: 'B.Tech Computer Science',
            graduation: 'Expected 2028',
            linkedin: 'https://www.linkedin.com/in/arnavgarg7115/',
            github: 'https://github.com/ArnavGarg7',
            hackerrank: 'https://www.hackerrank.com/profile/arnavgargdps',
            status: 'Actively looking for tech internships'
        },

        experience: [
            {
                role: 'AIML Intern (TasteAI Division)',
                company: 'TagTaste Foods Private Limited',
                duration: 'June 2026 – July 2026',
                type: 'Internship',
                highlights: [
                    'Worked closely with the team on real-world applications of Artificial Intelligence within the TasteAI ecosystem',
                    'Developed practical skills and gained industry exposure'
                ],
                tech: ['Artificial Intelligence', 'Machine Learning', 'TasteAI']
            },
            {
                role: 'AI Intern',
                company: 'Mirai School of Technology',
                duration: 'June 2025 – August 2025',
                type: 'Remote',
                highlights: [
                    'Designed AI-driven models for detecting mental health deterioration using behavioral patterns',
                    'Conducted NLP-based sentiment analysis using spaCy and Scikit-learn',
                    'Explored ethical AI approaches for bias mitigation and interpretability'
                ],
                tech: ['Python', 'spaCy', 'Scikit-learn', 'NLP']
            },
            {
                role: 'Social Intern',
                company: 'RightWalk Foundation',
                duration: 'May 2025 – July 2025',
                type: 'Lucknow',
                highlights: [
                    'Contributed to data-driven initiatives promoting educational equality',
                    'Conducted policy research and data analysis for social impact projects'
                ],
                tech: ['Data Analysis', 'Research', 'Policy']
            },
            {
                role: 'Full Stack Developer',
                company: 'Unified Mentor Pvt. Ltd.',
                duration: '2024 – 2025',
                type: 'Remote',
                highlights: [
                    'Developed and maintained scalable full-stack web applications',
                    'Built responsive, high-performance user interfaces',
                    'Collaborated with cross-functional teams on feature implementation'
                ],
                tech: ['React', 'Node.js', 'JavaScript', 'Full Stack']
            }
        ],

        por: [
            'Core Member, CSI UPES – Events and Management & Records Subcommittee',
            'Events Lead, Sphurit – Official Sports Committee UPES',
            'Core Member, Jigyasa – UPES Quizzing Club',
            'Contributor, GDGoC – Google Developer Group UPES'
        ],

        projects: [
            {
                name: 'FactForge',
                description: 'AI-powered fact-checking & OSINT tool to verify claims and track misinformation. Built for the Google Gen AI Hackathon.',
                tech: ['React', 'FastAPI', 'Google Gemini'],
                github: 'https://github.com/ArnavGarg7/FactForge_Solution',
                highlight: 'Comprehensive misinformation tracking platform'
            },
            {
                name: 'AI Resume Analyzer',
                description: 'Full-stack AI-powered resume analysis and review tool with server-side rendering.',
                tech: ['React Router', 'TypeScript', 'TailwindCSS'],
                github: 'https://github.com/ArnavGarg7/ai-resume-analyzer',
                highlight: 'Modern full-stack app with SSR and TypeScript'
            },
            {
                name: 'Nexus',
                description: 'Android app for comic book fans to navigate universes and discover reading paths. Built with modern Android architecture.',
                tech: ['Kotlin', 'Jetpack Compose', 'MVVM'],
                github: 'https://github.com/ArnavGarg7/Nexus',
                highlight: 'Native Android app showcasing Kotlin and Jetpack Compose'
            },
            {
                name: 'MediMeet',
                description: 'Full-stack telemedicine platform with video consultations, appointment scheduling, and user authentication.',
                tech: ['Next.js', 'Prisma', 'Clerk', 'Vonage'],
                github: 'https://github.com/ArnavGarg7/medimeet',
                highlight: 'Complete healthcare platform with video calling integration'
            },
            {
                name: 'Scholify',
                description: 'Full-stack application for tracking SGPA/CGPA, attendance, and placements.',
                tech: ['React', 'Node.js', 'Database'],
                github: 'https://github.com/ArnavGarg7/Scholify',
                highlight: 'Comprehensive student tracking and management platform'
            },
            {
                name: 'Apex',
                description: 'Premium Formula 1 data analytics and strategy platform with interactive telemetry and 3D car visualizations.',
                tech: ['React', 'FastAPI', 'Three.js', 'XGBoost'],
                github: 'https://github.com/ArnavGarg7/Apex',
                highlight: 'Complex data visualization and predictive strategy modeling'
            },
            {
                name: 'Rent-a-Car',
                description: 'Java-based Car Rental Simulation leveraging robust Object Oriented Programming principles and design patterns.',
                tech: ['Java', 'JavaFX', 'OOP'],
                github: 'https://github.com/ArnavGarg7/Car-Rental-Simulation-',
                highlight: 'Strong demonstration of core software engineering and design patterns'
            },
            {
                name: 'PM-DDKY Build4Bharat',
                description: 'Smart governance platform for PM DDKY initiative with data visualization and analytics.',
                tech: ['JavaScript', 'Python', 'Data Analytics'],
                github: 'https://github.com/ArnavGarg7/B4B',
                highlight: 'Social impact project with data-driven governance'
            },
            {
                name: 'Applied Machine Learning',
                description: 'ML implementations for academic coursework using real-world datasets and various algorithms.',
                tech: ['Python', 'Jupyter', 'Scikit-learn'],
                github: 'https://github.com/ArnavGarg7/applied-machine-learning',
                highlight: 'Demonstrates strong ML fundamentals and data science skills'
            }
        ],

        skills: {
            languages: ['Python', 'C++', 'Java', 'JavaScript', 'TypeScript', 'Kotlin'],
            frontend: ['React', 'Next.js', 'HTML5 & CSS3', 'Tailwind CSS', 'React Native'],
            backend: ['Node.js', 'Prisma', 'Git', 'spaCy', 'Scikit-learn', 'REST APIs'],
            soft: ['Leadership', 'Event Management', 'Problem Solving', 'Team Collaboration']
        },

        achievements: [
            'Deloitte Australia — Technology Job Simulation (Jul 2025)',
            'Project Management — London School of Business and Finance (Jun 2025)',
            'Data Analysis and Visualization with Python — Microsoft (Jun 2025)',
            'Web Development with Python — Microsoft (Jun 2025)',
            'National-level lawn tennis player'
        ],

        hobbies: [
            'National-level lawn tennis — competitive player with discipline and consistency',
            'Painting — creative outlet and artistic expression',
            'Reading novels — avid reader across genres',
            'Organizing events — led large-scale events through CSI and Sphurit',
            'Networking — loves meeting new people and building connections'
        ],

        personality: [
            'Disciplined and competitive — national-level tennis player mindset',
            'Strong leader — events lead and core member across multiple clubs',
            'Community-driven — active in CSI, GDG, Sports Committee',
            'Curious about AI and data-driven systems',
            'Great communicator and team player',
            'Balances tech, sports, and community equally'
        ]
    };

    // =====================================================
    // INTENT MATCHING ENGINE
    // =====================================================
    const intents = [
        {
            patterns: ['who is', 'who are you', 'about arnav', 'tell me about', 'introduce', 'who\'s arnav', 'about him', 'about you', 'what do you know'],
            handler: () => {
                const k = KB.identity;
                return `**Arnav Garg** is a ${k.degree} student at **${k.college}** (graduating ${k.graduation}). He's from ${k.location.split(',')[0]}, India.\n\nHe's a passionate software developer with strong interests in AI, data-driven systems, and web development. He works with Python, C++, and web technologies to build practical, scalable solutions. He's currently ${k.status}! 🚀\n\nFun fact: He's a **national-level tennis player** and an active community leader! 🎾`;
            }
        },
        {
            patterns: ['skill', 'tech stack', 'technologies', 'what can he do', 'what does he know', 'programming', 'languages', 'frameworks'],
            handler: () => {
                const s = KB.skills;
                return `Here's Arnav's tech arsenal:\n\n**Languages:** ${s.languages.join(', ')}\n**Frontend:** ${s.frontend.join(', ')}\n**Backend & Tools:** ${s.backend.join(', ')}\n**Soft Skills:** ${s.soft.join(', ')}\n\nHe's strongest in **Python**, **C++**, and **React** — core focus areas! 💻`;
            }
        },
        {
            patterns: ['project', 'built', 'portfolio work', 'what has he built', 'show me projects', 'github project'],
            handler: () => {
                let response = 'Arnav has built **8 notable projects**:\n\n';
                KB.projects.forEach((p, i) => {
                    response += `${i + 1}. **${p.name}** — ${p.description.split('.')[0]}. _(${p.tech.join(', ')})_\n`;
                });
                response += '\nScroll down to the Projects section to see them all! Each card links to its GitHub repo. 🚀';
                return response;
            }
        },
        {
            patterns: ['factforge', 'fact forge', 'fact-checking', 'fact check'],
            handler: () => {
                const p = KB.projects[0];
                return `**${p.name}** — ${p.description}\n\n🔧 Tech: ${p.tech.join(', ')}\n🔗 [GitHub](${p.github})\n\n${p.highlight}! 🧠`;
            }
        },
        {
            patterns: ['resume analyzer', 'ai resume', 'resume review'],
            handler: () => {
                const p = KB.projects[1];
                return `**${p.name}** — ${p.description}\n\n🔧 Tech: ${p.tech.join(', ')}\n🔗 [GitHub](${p.github})\n\n${p.highlight}! 📄`;
            }
        },
        {
            patterns: ['nexus', 'comic', 'android app'],
            handler: () => {
                const p = KB.projects[2];
                return `**${p.name}** — ${p.description}\n\n🔧 Tech: ${p.tech.join(', ')}\n🔗 [GitHub](${p.github})\n\n${p.highlight}! 🦸`;
            }
        },
        {
            patterns: ['medimeet', 'telemedicine', 'video consult', 'healthcare'],
            handler: () => {
                const p = KB.projects[3];
                return `**${p.name}** — ${p.description}\n\n🔧 Tech: ${p.tech.join(', ')}\n🔗 [GitHub](${p.github})\n\n${p.highlight}! 💬`;
            }
        },
        {
            patterns: ['scholify', 'sgpa', 'cgpa', 'attendance tracker'],
            handler: () => {
                const p = KB.projects[4];
                return `**${p.name}** — ${p.description}\n\n🔧 Tech: ${p.tech.join(', ')}\n🔗 [GitHub](${p.github})\n\n${p.highlight}! 🎓`;
            }
        },
        {
            patterns: ['spotify', 'music', 'clone', 'jamendo'],
            handler: () => {
                const p = KB.projects[5];
                return `**${p.name}** — ${p.description}\n\n🔧 Tech: ${p.tech.join(', ')}\n🔗 [GitHub](${p.github})\n\n${p.highlight}! 🎵`;
            }
        },
        {
            patterns: ['b4b', 'build4bharat', 'build 4 bharat', 'pm-ddky', 'governance'],
            handler: () => {
                const p = KB.projects[6];
                return `**${p.name}** — ${p.description}\n\n🔧 Tech: ${p.tech.join(', ')}\n🔗 [GitHub](${p.github})\n\n${p.highlight}! 🏛️`;
            }
        },
        {
            patterns: ['machine learning', 'ml', 'applied ml'],
            handler: () => {
                const p = KB.projects[7];
                return `**${p.name}** — ${p.description}\n\n🔧 Tech: ${p.tech.join(', ')}\n🔗 [GitHub](${p.github})\n\n${p.highlight}! 📊`;
            }
        },
        {
            patterns: ['experience', 'intern', 'work', 'job', 'company', 'career', 'where did he work', 'professional'],
            handler: () => {
                let response = 'Arnav has **3 internship experiences**:\n\n';
                KB.experience.forEach(exp => {
                    response += `**${exp.role}** at _${exp.company}_ (${exp.duration}, ${exp.type})\n`;
                    response += exp.highlights.slice(0, 3).map(h => `  • ${h}`).join('\n') + '\n\n';
                });
                response += 'He also holds key **Positions of Responsibility** in CSI UPES, Sphurit, Jigyasa, and GDGoC! 💼';
                return response;
            }
        },
        {
            patterns: ['mirai', 'ai intern', 'mental health', 'nlp'],
            handler: () => {
                const exp = KB.experience[0];
                return `**${exp.role}** at _${exp.company}_ (${exp.duration})\nType: ${exp.type}\n\nKey contributions:\n${exp.highlights.map(h => `• ${h}`).join('\n')}\n\nTech used: ${exp.tech.join(', ')} 🧠`;
            }
        },
        {
            patterns: ['rightwalk', 'social intern', 'foundation', 'educational equality'],
            handler: () => {
                const exp = KB.experience[1];
                return `**${exp.role}** at _${exp.company}_ (${exp.duration})\n\nKey contributions:\n${exp.highlights.map(h => `• ${h}`).join('\n')}\n\nFocused on social impact through data! 🌍`;
            }
        },
        {
            patterns: ['unified mentor', 'full stack developer'],
            handler: () => {
                const exp = KB.experience[2];
                return `**${exp.role}** at _${exp.company}_ (${exp.duration})\n\nKey contributions:\n${exp.highlights.map(h => `• ${h}`).join('\n')}\n\nTech used: ${exp.tech.join(', ')} 🔧`;
            }
        },
        {
            patterns: ['por', 'position of responsibility', 'clubs', 'csi', 'sphurit', 'jigyasa', 'gdg', 'committee'],
            handler: () => {
                let response = 'Arnav\'s Positions of Responsibility:\n\n';
                KB.por.forEach(p => { response += `🏅 ${p}\n`; });
                response += '\nHe\'s a true community leader who organizes and leads large-scale events! 🎯';
                return response;
            }
        },
        {
            patterns: ['contact', 'email', 'reach', 'hire', 'connect'],
            handler: () => {
                const k = KB.identity;
                return `Here's how to reach Arnav:\n\n📧 **Email:** ${k.email}\n📞 **Phone:** ${k.phone}\n💼 **LinkedIn:** [Profile](${k.linkedin})\n🐙 **GitHub:** [ArnavGarg7](${k.github})\n💻 **HackerRank:** [Profile](${k.hackerrank})\n\nOr just use the contact form below! He's ${k.status} 🚀`;
            }
        },
        {
            patterns: ['education', 'college', 'university', 'upes', 'degree', 'study', 'school', 'academic'],
            handler: () => {
                const k = KB.identity;
                return `🎓 **${k.degree}** at **${k.college}**\n📅 Expected graduation: ${k.graduation}\n📍 Campus: Dehradun, Uttarakhand\n\nHe's maintaining strong academics while juggling internships, hackathons, and community leadership! 📚`;
            }
        },
        {
            patterns: ['achievement', 'award', 'hackathon', 'competition', 'won'],
            handler: () => {
                let response = 'Arnav\'s key achievements:\n\n';
                KB.achievements.forEach(a => { response += `🏆 ${a}\n`; });
                response += '\nHe thrives in competitive environments — both tech and sports! 🔥';
                return response;
            }
        },
        {
            patterns: ['hobby', 'hobbies', 'fun', 'free time', 'interest', 'sports', 'tennis', 'painting', 'reading'],
            handler: () => {
                let response = 'When Arnav isn\'t coding, he\'s:\n\n';
                KB.hobbies.forEach(h => { response += `• ${h}\n`; });
                response += '\nA true all-rounder who balances tech, sports, and creativity! 🎾🎨📚';
                return response;
            }
        },
        {
            patterns: ['tennis', 'national level', 'sport'],
            handler: () => `🎾 Arnav is a **national-level lawn tennis player**! He brings discipline, consistency, and a competitive mindset from the court into everything he does.\n\nThis athletic background gives him a unique edge in tech — persistence, focus, and grace under pressure! 💪`
        },
        {
            patterns: ['resume', 'cv', 'download'],
            handler: () => {
                setTimeout(() => {
                    const link = document.querySelector('a[download]');
                    if (link) link.click();
                }, 500);
                return '📄 Downloading Arnav\'s resume for you right now! If the download doesn\'t start, scroll to the hero section and click "Download Resume".';
            }
        },
        {
            patterns: ['github', 'repos', 'open source', 'code'],
            handler: () => `🐙 Check out Arnav's GitHub: [github.com/ArnavGarg7](${KB.identity.github})\n\nHe has multiple repositories including FactForge, AI Resume Analyzer, Nexus, MediMeet, and more. The GitHub Activity section on this page shows his contribution heatmap! 📊`
        },
        {
            patterns: ['hackerrank', 'dsa', 'coding challenge', 'competitive', 'problem solving'],
            handler: () => `💻 Arnav's HackerRank profile: [hackerrank.com/arnavgargdps](${KB.identity.hackerrank})\n\nHe continuously sharpens his problem-solving skills through DSA practice and competitive programming! 💡`
        },
        {
            patterns: ['react', 'frontend'],
            handler: () => `⚛️ React is one of Arnav's **core frameworks**!\n\n• Built MediMeet with Next.js and modern React patterns\n• Created AI Resume Analyzer with React Router and TypeScript\n• Developed Scholify with React Native for mobile\n• Knows component architecture, hooks, state management, and routing\n\nHe pairs React with Tailwind CSS for rapid UI development! 🚀`
        },
        {
            patterns: ['python', 'ai', 'backend'],
            handler: () => `🐍 Python is Arnav's primary language for AI/ML!\n\n• **NLP & ML** — spaCy, Scikit-learn for sentiment analysis at Mirai\n• **Data Science** — Applied Machine Learning coursework\n• **AI Models** — Mental health detection using behavioral patterns\n• **Full Stack** — Also works with JavaScript, TypeScript, and Kotlin\n\nHe's a versatile developer bridging AI and full-stack! 🔧`
        },
        {
            patterns: ['location', 'where', 'city', 'lucknow', 'dehradun', 'india'],
            handler: () => `📍 Arnav is from **Lucknow, Uttar Pradesh, India**.\n\nHe's currently studying at **UPES, Dehradun**. He's open to remote internships and on-site opportunities across India! 🇮🇳`
        },
        {
            patterns: ['personality', 'what is he like', 'describe him', 'type of person'],
            handler: () => {
                let response = 'People describe Arnav as:\n\n';
                KB.personality.forEach(p => { response += `✨ ${p}\n`; });
                return response;
            }
        },
        {
            patterns: ['hello', 'hi ', 'hey', 'hola', 'sup', 'yo', 'hii', 'namaste'],
            handler: () => {
                const greetings = [
                    "Hey there! 👋 I'm Arnav's AI assistant. I know everything about him — ask me about his skills, projects, experience, or just chat!",
                    "Hello! 🚀 Welcome to Arnav's portfolio! Try asking me about his projects, tech stack, or achievements!",
                    "Hi! 😊 Great to see you here! Ask me anything about Arnav — his work, his hobbies, even his tennis career!"
                ];
                return greetings[Math.floor(Math.random() * greetings.length)];
            }
        },
        {
            patterns: ['thank', 'thanks', 'thx', 'appreciate'],
            handler: () => {
                const replies = [
                    "You're welcome! 😊 Feel free to ask anything else about Arnav!",
                    "Happy to help! 🙏 If you want to connect with Arnav, check out the contact section below!",
                    "Anytime! 🚀 Don't forget to check out his projects and drop a ⭐ on GitHub!"
                ];
                return replies[Math.floor(Math.random() * replies.length)];
            }
        },
        {
            patterns: ['bye', 'goodbye', 'see you', 'later', 'cya'],
            handler: () => "Bye! 👋 Great chatting with you! If you liked what you saw, consider connecting with Arnav on [LinkedIn](https://www.linkedin.com/in/arnavgarg7115/)! 💼"
        },
        {
            patterns: ['why should i hire', 'why hire', 'why arnav', 'what makes him special', 'strengths'],
            handler: () => `Great question! Here's why Arnav stands out:\n\n🔥 **3 real internship experiences** — AI, social impact, and full-stack\n🏆 **Hackathon veteran** — Google Gen AI, Build4Bharat, CSI\n💻 **8 deployed projects** — from AI tools to mobile apps\n🎾 **National-level tennis player** — discipline and competitive mindset\n🧠 **AI & ML skills** — NLP, sentiment analysis, data-driven systems\n🏅 **Community leader** — CSI, GDG, Sports Committee\n🎯 **Driven** — balances tech, sports, and community\n\nHe's not just a developer — he's a **builder** who ships! 🚀`
        }
    ];

    // Navigation shortcuts
    const navIntents = [
        { patterns: ['show project', 'go to project', 'navigate project', 'scroll project'], target: '#projects' },
        { patterns: ['show skill', 'go to skill', 'navigate skill', 'scroll skill'], target: '#skills' },
        { patterns: ['show experience', 'go to experience', 'scroll experience'], target: '#experience' },
        { patterns: ['show contact', 'go to contact', 'scroll contact'], target: '#contact' },
        { patterns: ['show about', 'go to about', 'scroll about'], target: '#about' },
        { patterns: ['show achievement', 'go to achievement', 'scroll achievement'], target: '#achievements' },
        { patterns: ['show testimonial', 'go to testimonial'], target: '#testimonials' },
        { patterns: ['show github', 'go to github', 'scroll github', 'show heatmap'], target: '#github' },
        { patterns: ['show playground', 'go to playground', 'code editor'], target: '#playground' },
        { patterns: ['show globe', 'go to globe', 'visitor'], target: '#globe-section' },
        { patterns: ['go to top', 'go home', 'scroll top'], target: '#hero' }
    ];

    // System prompt for Gemini (used only when API key is set)
    const SYSTEM_PROMPT = `You are the AI assistant on Arnav Garg's portfolio. You are friendly, witty, use emojis, and ONLY answer about Arnav.

COMPLETE DATA:
${JSON.stringify(KB, null, 2)}

RULES:
- ONLY answer about Arnav, his skills, projects, experience, and personality
- If asked something unrelated, politely redirect: "I'm trained specifically on Arnav's data! Ask me about his projects, skills, or experience 😊"
- Keep responses concise (3-5 sentences max)
- Use markdown formatting (bold, bullet points) for readability
- Add relevant emojis
- If someone asks to see a section, suggest they scroll to it
- Never make up information not in the data above`;

    let chatHistory = [];
    const stored = sessionStorage.getItem('arnav_chat');
    if (stored) {
        try {
            const msgs = JSON.parse(stored);
            msgs.forEach(m => addMessage(m.text, m.role, false));
            chatHistory = msgs;
        } catch (_) { }
    }

    // Toggle panel
    fab.addEventListener('click', () => {
        panel.classList.toggle('hidden');
        if (!panel.classList.contains('hidden')) input.focus();
    });
    closeBtn.addEventListener('click', () => panel.classList.add('hidden'));

    // Send
    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

    // Chips
    chipsContainer.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            input.value = chip.dataset.msg;
            sendMessage();
        });
    });

    async function sendMessage() {
        const text = input.value.trim();
        if (!text) return;
        input.value = '';
        addMessage(text, 'user');
        const lower = text.toLowerCase();

        // Check navigation intents first
        for (const nav of navIntents) {
            if (nav.patterns.some(p => lower.includes(p))) {
                const section = document.querySelector(nav.target);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                    const name = nav.target.replace('#', '').replace('-', ' ');
                    addMessage(`Scrolling to the ${name} section! 🚀`, 'bot');
                    return;
                }
            }
        }

        // Check knowledge base intents
        for (const intent of intents) {
            if (intent.patterns.some(p => lower.includes(p))) {
                // Small delay to feel natural
                setTimeout(() => addMessage(intent.handler(), 'bot'), 300 + Math.random() * 400);
                return;
            }
        }

        // If no local match and Gemini is configured, use API
        if (GEMINI_API_KEY !== 'YOUR_GEMINI_API_KEY_HERE') {
            const typingEl = addMessage('Thinking...', 'bot', false);
            typingEl.classList.add('typing');

            try {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
                        contents: [{ parts: [{ text }] }]
                    })
                });
                const data = await response.json();
                const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || getFallback();
                typingEl.querySelector('p').textContent = reply;
                typingEl.classList.remove('typing');
                saveChat(reply, 'bot');
            } catch {
                typingEl.querySelector('p').textContent = getFallback();
                typingEl.classList.remove('typing');
                saveChat(getFallback(), 'bot');
            }
            return;
        }

        // Fallback for unmatched queries
        setTimeout(() => addMessage(getFallback(), 'bot'), 400);
    }

    function getFallback() {
        const fallbacks = [
            "I'm specifically trained on Arnav's data! Try asking about his **projects**, **skills**, **experience**, or **achievements** 😊",
            "Hmm, I'm not sure about that — but I know everything about Arnav! Ask me about his tech stack, internships, or hackathon wins! 🚀",
            "That's outside my area! I'm built to talk about Arnav. Try: *'What are his skills?'* or *'Tell me about his projects'* 💡",
            "I'm an expert on all things Arnav! Try asking: *'Why should I hire him?'* or *'What has he built?'* 🔥"
        ];
        return fallbacks[Math.floor(Math.random() * fallbacks.length)];
    }

    function addMessage(text, role, save = true) {
        const div = document.createElement('div');
        div.className = `chat-message ${role}`;
        // Simple markdown-ish rendering for bold and links
        let html = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/_(.*?)_/g, '<em>$1</em>')
            .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" style="color:#06b6d4;text-decoration:underline">$1</a>')
            .replace(/\n/g, '<br>');
        div.innerHTML = `<p>${html}</p>`;
        messagesContainer.appendChild(div);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        if (save) saveChat(text, role);
        return div;
    }

    function saveChat(text, role) {
        chatHistory.push({ text, role });
        sessionStorage.setItem('arnav_chat', JSON.stringify(chatHistory));
    }
})();
