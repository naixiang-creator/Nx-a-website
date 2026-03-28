/**
 * NXA - Nai Xiang & Associates
 * Website JavaScript - Includes Enneagram Personality Test
 */

// ===================================
// DOM Ready
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initEnneagramTest();
    initForms();
    initScrollEffects();
});

// ===================================
// Navigation
// ===================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect for navbar
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===================================
// Scroll Effects
// ===================================
function initScrollEffects() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // Account for fixed navbar
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// Enneagram Personality Test
// ===================================
function initEnneagramTest() {
    const startBtn = document.getElementById('startTestBtn');
    const retakeBtn = document.getElementById('retakeTestBtn');
    const enneagramIntro = document.querySelector('.enneagram-intro');
    const enneagramTest = document.getElementById('enneagramTest');
    const enneagramResult = document.getElementById('enneagramResult');
    
    if (startBtn) {
        startBtn.addEventListener('click', startTest);
    }
    
    if (retakeBtn) {
        retakeBtn.addEventListener('click', resetTest);
    }
}

// Enneagram Test Data
const enneagramQuestions = [
    {
        id: 1,
        question: "When facing a difficult task, I tend to...",
        options: [
            { text: "Focus on doing it perfectly and correctly", types: { 1: 2, 5: 1 } },
            { text: "Consider how it affects others and offer help", types: { 2: 2, 9: 1 } },
            { text: "Find the most efficient way to get it done", types: { 3: 2, 7: 1 } },
            { text: "Approach it with creativity and unique perspective", types: { 4: 2, 7: 1 } },
            { text: "Analyze and research before taking action", types: { 5: 2, 1: 1 } },
            { text: "Consider potential risks and plan for safety", types: { 6: 2, 1: 1 } },
            { text: "Seek new experiences and keep options open", types: { 7: 2, 3: 1 } },
            { text: "Take charge and get straight to the point", types: { 8: 2, 3: 1 } },
            { text: "Maintain harmony and avoid conflict", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 2,
        question: "In social situations, I am usually...",
        options: [
            { text: "Observant and proper, following social norms", types: { 1: 2, 6: 1 } },
            { text: "Warm and attentive to others' needs", types: { 2: 2, 9: 1 } },
            { text: "Charming and focused on making good impressions", types: { 3: 2, 7: 1 } },
            { text: "Authentic and emotionally expressive", types: { 4: 2, 2: 1 } },
            { text: "Reserved and preferring deep conversations", types: { 5: 2, 4: 1 } },
            { text: "Loyal and looking for trustworthy allies", types: { 6: 2, 2: 1 } },
            { text: "Enthusiastic and bringing energy to the group", types: { 7: 2, 3: 1 } },
            { text: "Direct and comfortable taking the lead", types: { 8: 2, 3: 1 } },
            { text: "Easy-going and accommodating to others", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 3,
        question: "My biggest motivation at work is...",
        options: [
            { text: "Doing things the right way and improving processes", types: { 1: 2, 5: 1 } },
            { text: "Being appreciated and helping colleagues succeed", types: { 2: 2, 9: 1 } },
            { text: "Achieving goals and being recognized for success", types: { 3: 2, 8: 1 } },
            { text: "Creating meaningful and unique contributions", types: { 4: 2, 1: 1 } },
            { text: "Gaining expertise and mastering my field", types: { 5: 2, 1: 1 } },
            { text: "Creating security and being a reliable team member", types: { 6: 2, 2: 1 } },
            { text: "Exploring possibilities and enjoying the work", types: { 7: 2, 3: 1 } },
            { text: "Taking charge and driving results", types: { 8: 2, 3: 1 } },
            { text: "Maintaining peace and supporting the team", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 4,
        question: "When under stress, I tend to...",
        options: [
            { text: "Become critical and focus on what's wrong", types: { 1: 2, 6: 1 } },
            { text: "Overextend myself trying to please everyone", types: { 2: 2, 9: 1 } },
            { text: "Become obsessed with work and image", types: { 3: 2, 1: 1 } },
            { text: "Withdraw and feel misunderstood", types: { 4: 2, 5: 1 } },
            { text: "Isolate and over-analyze the situation", types: { 5: 2, 4: 1 } },
            { text: "Seek reassurance and question decisions", types: { 6: 2, 2: 1 } },
            { text: "Seek distractions and new experiences", types: { 7: 2, 3: 1 } },
            { text: "Become confrontational and controlling", types: { 8: 2, 3: 1 } },
            { text: "Shut down and avoid dealing with issues", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 5,
        question: "I feel most fulfilled when...",
        options: [
            { text: "I've completed something to high standards", types: { 1: 2, 3: 1 } },
            { text: "I've made a positive difference in someone's life", types: { 2: 2, 9: 1 } },
            { text: "I've achieved a significant goal or milestone", types: { 3: 2, 8: 1 } },
            { text: "I've expressed my authentic self creatively", types: { 4: 2, 7: 1 } },
            { text: "I've gained deep understanding of a complex topic", types: { 5: 2, 1: 1 } },
            { text: "I've successfully prepared for potential challenges", types: { 6: 2, 1: 1 } },
            { text: "I've had exciting new experiences", types: { 7: 2, 3: 1 } },
            { text: "I've overcome obstacles and proven my strength", types: { 8: 2, 3: 1 } },
            { text: "I've maintained inner peace and harmony", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 6,
        question: "My core fear is...",
        options: [
            { text: "Being corrupt, defective, or wrong", types: { 1: 2, 6: 1 } },
            { text: "Being unwanted, unloved, or unappreciated", types: { 2: 2, 9: 1 } },
            { text: "Being worthless, a failure, or unsuccessful", types: { 3: 2, 1: 1 } },
            { text: "Being insignificant or having no identity", types: { 4: 2, 5: 1 } },
            { text: "Being incompetent, helpless, or overwhelmed", types: { 5: 2, 6: 1 } },
            { text: "Being without support, guidance, or security", types: { 6: 2, 2: 1 } },
            { text: "Being deprived, trapped, or in pain", types: { 7: 2, 3: 1 } },
            { text: "Being controlled, harmed, or vulnerable", types: { 8: 2, 3: 1 } },
            { text: "Being separated, in conflict, or disrupted", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 7,
        question: "In my relationships, I value...",
        options: [
            { text: "Integrity and mutual improvement", types: { 1: 2, 6: 1 } },
            { text: "Deep emotional connection and appreciation", types: { 2: 2, 9: 1 } },
            { text: "Success and mutual achievement", types: { 3: 2, 8: 1 } },
            { text: "Authenticity and emotional depth", types: { 4: 2, 2: 1 } },
            { text: "Intellectual connection and privacy", types: { 5: 2, 4: 1 } },
            { text: "Loyalty and reliability", types: { 6: 2, 2: 1 } },
            { text: "Fun, freedom, and shared adventures", types: { 7: 2, 3: 1 } },
            { text: "Honesty, respect, and loyalty", types: { 8: 2, 3: 1 } },
            { text: "Harmony, comfort, and acceptance", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 8,
        question: "My ideal weekend would involve...",
        options: [
            { text: "Organizing, planning, or improving something", types: { 1: 2, 6: 1 } },
            { text: "Helping friends or spending quality time with loved ones", types: { 2: 2, 9: 1 } },
            { text: "Working on goals, networking, or productive activities", types: { 3: 2, 8: 1 } },
            { text: "Creative pursuits or meaningful reflection", types: { 4: 2, 5: 1 } },
            { text: "Reading, learning, or enjoying solitude", types: { 5: 2, 4: 1 } },
            { text: "Preparing for the week ahead or spending time with trusted friends", types: { 6: 2, 2: 1 } },
            { text: "Trying new activities, socializing, or traveling", types: { 7: 2, 3: 1 } },
            { text: "Physical activities, challenges, or leading a group outing", types: { 8: 2, 3: 1 } },
            { text: "Relaxing at home, enjoying simple pleasures", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 9,
        question: "People often describe me as...",
        options: [
            { text: "Principled, organized, and detail-oriented", types: { 1: 2, 6: 1 } },
            { text: "Caring, generous, and people-focused", types: { 2: 2, 9: 1 } },
            { text: "Driven, adaptable, and successful", types: { 3: 2, 8: 1 } },
            { text: "Creative, sensitive, and unique", types: { 4: 2, 2: 1 } },
            { text: "Analytical, curious, and private", types: { 5: 2, 4: 1 } },
            { text: "Responsible, loyal, and prepared", types: { 6: 2, 1: 1 } },
            { text: "Enthusiastic, spontaneous, and optimistic", types: { 7: 2, 3: 1 } },
            { text: "Confident, decisive, and protective", types: { 8: 2, 3: 1 } },
            { text: "Easy-going, supportive, and accommodating", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 10,
        question: "I make decisions by...",
        options: [
            { text: "Considering what's right and proper", types: { 1: 2, 6: 1 } },
            { text: "Considering how it will affect others", types: { 2: 2, 9: 1 } },
            { text: "Evaluating what will lead to success", types: { 3: 2, 8: 1 } },
            { text: "Following my feelings and intuition", types: { 4: 2, 2: 1 } },
            { text: "Gathering information and analyzing options", types: { 5: 2, 1: 1 } },
            { text: "Seeking advice and considering risks", types: { 6: 2, 2: 1 } },
            { text: "Going with what feels exciting and positive", types: { 7: 2, 3: 1 } },
            { text: "Trusting my gut and taking decisive action", types: { 8: 2, 3: 1 } },
            { text: "Going with the flow and avoiding conflict", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 11,
        question: "At my best, I am...",
        options: [
            { text: "Wise, discerning, and ethical", types: { 1: 2, 5: 1 } },
            { text: "Altruistic, nurturing, and unconditionally loving", types: { 2: 2, 9: 1 } },
            { text: "Authentic, inspiring, and effective", types: { 3: 2, 7: 1 } },
            { text: "Creative, inspired, and emotionally honest", types: { 4: 2, 7: 1 } },
            { text: "Innovative, visionary, and focused", types: { 5: 2, 4: 1 } },
            { text: "Courageous, committed, and reliable", types: { 6: 2, 8: 1 } },
            { text: "Grateful, focused, and joyous", types: { 7: 2, 9: 1 } },
            { text: "Magnanimous, merciful, and protective", types: { 8: 2, 2: 1 } },
            { text: "Receptive, serene, and inclusive", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 12,
        question: "I struggle most with...",
        options: [
            { text: "Perfectionism and being overly critical", types: { 1: 2, 6: 1 } },
            { text: "Neglecting my own needs while helping others", types: { 2: 2, 9: 1 } },
            { text: "Being too focused on image and achievement", types: { 3: 2, 7: 1 } },
            { text: "Moodiness and feeling misunderstood", types: { 4: 2, 5: 1 } },
            { text: "Withdrawing and becoming isolated", types: { 5: 2, 4: 1 } },
            { text: "Anxiety and self-doubt", types: { 6: 2, 2: 1 } },
            { text: "Being scattered and avoiding difficult emotions", types: { 7: 2, 3: 1 } },
            { text: "Being controlling and intimidating", types: { 8: 2, 3: 1 } },
            { text: "Being passive and avoiding conflict", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 13,
        question: "In a team setting, I typically...",
        options: [
            { text: "Ensure quality standards and proper procedures", types: { 1: 2, 6: 1 } },
            { text: "Support team members and build relationships", types: { 2: 2, 9: 1 } },
            { text: "Drive results and motivate others to succeed", types: { 3: 2, 8: 1 } },
            { text: "Bring creative ideas and emotional awareness", types: { 4: 2, 7: 1 } },
            { text: "Provide analysis and strategic insights", types: { 5: 2, 1: 1 } },
            { text: "Anticipate problems and ensure we're prepared", types: { 6: 2, 1: 1 } },
            { text: "Generate enthusiasm and explore possibilities", types: { 7: 2, 3: 1 } },
            { text: "Take charge and make tough decisions", types: { 8: 2, 3: 1 } },
            { text: "Mediate conflicts and maintain team harmony", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 14,
        question: "My inner critic usually says...",
        options: [
            { text: ""You should have done that better"", types: { 1: 2, 3: 1 } },
            { text: ""You're not needed or appreciated"", types: { 2: 2, 4: 1 } },
            { text: ""You're not successful enough"", types: { 3: 2, 1: 1 } },
            { text: ""You're too ordinary"", types: { 4: 2, 3: 1 } },
            { text: ""You don't know enough"", types: { 5: 2, 6: 1 } },
            { text: ""You can't trust yourself"", types: { 6: 2, 1: 1 } },
            { text: ""You're missing out on better things"", types: { 7: 2, 3: 1 } },
            { text: ""You're weak if you show vulnerability"", types: { 8: 2, 3: 1 } },
            { text: ""Your presence doesn't matter"", types: { 9: 2, 4: 1 } }
        ]
    },
    {
        id: 15,
        question: "What drives me most is...",
        options: [
            { text: "The pursuit of goodness and integrity", types: { 1: 2, 6: 1 } },
            { text: "The need to be loved and needed", types: { 2: 2, 9: 1 } },
            { text: "The desire for success and validation", types: { 3: 2, 8: 1 } },
            { text: "The search for identity and meaning", types: { 4: 2, 5: 1 } },
            { text: "The need for competence and understanding", types: { 5: 2, 6: 1 } },
            { text: "The quest for security and support", types: { 6: 2, 2: 1 } },
            { text: "The pursuit of freedom and happiness", types: { 7: 2, 3: 1 } },
            { text: "The need to be in control and self-reliant", types: { 8: 2, 3: 1 } },
            { text: "The desire for peace and stability", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 16,
        question: "When I'm healthy and growing, I become more...",
        options: [
            { text: "Accepting, spontaneous, and joyful", types: { 1: 2, 7: 1 } },
            { text: "Self-caring, humble, and authentic", types: { 2: 2, 4: 1 } },
            { text: "Cooperative, genuine, and committed", types: { 3: 2, 6: 1 } },
            { text: "Disciplined, balanced, and inspired", types: { 4: 2, 1: 1 } },
            { text: "Engaged, confident, and decisive", types: { 5: 2, 8: 1 } },
            { text: "Relaxed, courageous, and trusting", types: { 6: 2, 9: 1 } },
            { text: "Focused, grateful, and content", types: { 7: 2, 5: 1 } },
            { text: "Caring, open, and vulnerable", types: { 8: 2, 2: 1 } },
            { text: "Engaged, dynamic, and purposeful", types: { 9: 2, 3: 1 } }
        ]
    },
    {
        id: 17,
        question: "In conflicts, I typically...",
        options: [
            { text: "Try to find the right solution and fix what's wrong", types: { 1: 2, 6: 1 } },
            { text: "Focus on healing the relationship and making amends", types: { 2: 2, 9: 1 } },
            { text: "Look for a quick resolution to move forward", types: { 3: 2, 7: 1 } },
            { text: "Need to express my feelings and be understood", types: { 4: 2, 2: 1 } },
            { text: "Step back to analyze before engaging", types: { 5: 2, 9: 1 } },
            { text: "Seek reassurance and support from allies", types: { 6: 2, 2: 1 } },
            { text: "Try to lighten the mood or avoid the issue", types: { 7: 2, 9: 1 } },
            { text: "Confront directly and stand my ground", types: { 8: 2, 1: 1 } },
            { text: "Seek compromise and avoid escalation", types: { 9: 2, 2: 1 } }
        ]
    },
    {
        id: 18,
        question: "My approach to rules and authority is...",
        options: [
            { text: "Rules are important - they maintain order and standards", types: { 1: 2, 6: 1 } },
            { text: "I'm flexible - what matters most is people's wellbeing", types: { 2: 2, 9: 1 } },
            { text: "Rules are useful if they help achieve goals", types: { 3: 2, 8: 1 } },
            { text: "I follow my own authentic path regardless of rules", types: { 4: 2, 5: 1 } },
            { text: "I evaluate rules based on logic and merit", types: { 5: 2, 1: 1 } },
            { text: "I follow trusted authorities but question others", types: { 6: 2, 1: 1 } },
            { text: "Rules can be limiting - I prefer freedom", types: { 7: 2, 8: 1 } },
            { text: "I make my own rules and protect my autonomy", types: { 8: 2, 1: 1 } },
            { text: "I prefer harmony over conflict with authority", types: { 9: 2, 2: 1 } }
        ]
    }
];

// Enneagram Type Descriptions
const enneagramTypes = {
    1: {
        name: "The Reformer",
        description: "Principled, purposeful, self-controlled, and perfectionistic. Ones are motivated by the need to live right and improve the world. They have a strong sense of right and wrong and strive for integrity.",
        careerFit: "Excellent for compliance, quality assurance, and client advocacy roles. Your attention to detail and commitment to doing things right builds trust with clients. You excel at ensuring proper coverage and explaining policies thoroughly.",
        strengths: ["Detail-oriented", "Ethical", "Reliable", "Quality-focused", "Organized", "Improvement-driven"]
    },
    2: {
        name: "The Helper",
        description: "Generous, demonstrative, people-pleasing, and possessive. Twos are motivated by the need to be loved and needed. They are caring, interpersonal, and find fulfillment in helping others.",
        careerFit: "Perfect for relationship-focused advisory roles. Your genuine care for clients' wellbeing makes you a trusted advisor. You naturally build lasting relationships and understand clients' emotional needs regarding financial security.",
        strengths: ["Empathetic", "Relationship-builder", "Supportive", "Intuitive", "Generous", "Client-focused"]
    },
    3: {
        name: "The Achiever",
        description: "Adaptable, excelling, driven, and image-conscious. Threes are motivated by the need to be successful and admired. They are pragmatic, efficient, and goal-oriented.",
        careerFit: "Ideal for high-performance sales and agency leadership. Your drive for success and ability to adapt helps you achieve targets. You're naturally competitive and motivated by recognition, making you a top performer.",
        strengths: ["Goal-oriented", "Adaptable", "Efficient", "Charismatic", "Results-driven", "Confident"]
    },
    4: {
        name: "The Individualist",
        description: "Expressive, dramatic, self-absorbed, and temperamental. Fours are motivated by the need to be unique and special. They are creative, sensitive, and seek authenticity.",
        careerFit: "Great for creating unique value propositions and personalized solutions. Your creativity helps you tailor insurance strategies to individual needs. You connect deeply with clients and can articulate complex emotional needs around protection.",
        strengths: ["Creative", "Authentic", "Deep thinker", "Unique perspective", "Emotionally aware", "Individualized approach"]
    },
    5: {
        name: "The Investigator",
        description: "Perceptive, innovative, secretive, and isolated. Fives are motivated by the need to be knowledgeable and competent. They are analytical, curious, and value privacy.",
        careerFit: "Excellent for complex product analysis and specialist advisory. Your deep knowledge and analytical skills help clients understand intricate insurance products. You excel at research-based recommendations and technical explanations.",
        strengths: ["Analytical", "Knowledgeable", "Objective", "Thorough", "Strategic", "Expert advisor"]
    },
    6: {
        name: "The Loyalist",
        description: "Engaging, responsible, anxious, and suspicious. Sixes are motivated by the need for security and support. They are reliable, hardworking, and value trust.",
        careerFit: "Perfect for long-term client relationships and risk management advisory. Your natural focus on security aligns perfectly with insurance. Clients trust your thoroughness and commitment to protecting their interests.",
        strengths: ["Loyal", "Prepared", "Responsible", "Trustworthy", "Security-focused", "Team player"]
    },
    7: {
        name: "The Enthusiast",
        description: "Spontaneous, versatile, acquisitive, and scattered. Sevens are motivated by the need to be happy and avoid pain. They are optimistic, energetic, and seek new experiences.",
        careerFit: "Great for networking and business development. Your enthusiasm and optimism are contagious, making sales conversations enjoyable. You excel at presenting multiple options and keeping clients engaged.",
        strengths: ["Enthusiastic", "Optimistic", "Versatile", "Networker", "Creative thinker", "Energetic"]
    },
    8: {
        name: "The Challenger",
        description: "Self-confident, decisive, willful, and confrontational. Eights are motivated by the need to be in control and protect themselves. They are powerful, assertive, and resourceful.",
        careerFit: "Ideal for leadership roles and handling complex negotiations. Your confidence and decisiveness inspire trust. You naturally take charge of client situations and advocate strongly for their best interests.",
        strengths: ["Decisive", "Confident", "Protective", "Resourceful", "Leader", "Results-oriented"]
    },
    9: {
        name: "The Peacemaker",
        description: "Receptive, reassuring, complacent, and resigned. Nines are motivated by the need for peace and harmony. They are easy-going, supportive, and accepting.",
        careerFit: "Excellent for building harmonious client relationships and team environments. Your calming presence helps clients feel comfortable discussing sensitive financial matters. You excel at finding solutions that satisfy all parties.",
        strengths: ["Harmonious", "Patient", "Supportive", "Diplomatic", "Accepting", "Stabilizing"]
    }
};

// Test State
let currentQuestion = 0;
let scores = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };

function startTest() {
    currentQuestion = 0;
    scores = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    
    document.querySelector('.enneagram-intro').style.display = 'none';
    document.getElementById('enneagramTest').style.display = 'block';
    document.getElementById('enneagramResult').style.display = 'none';
    
    renderQuestion();
}

function renderQuestion() {
    const question = enneagramQuestions[currentQuestion];
    const progressPercent = ((currentQuestion + 1) / enneagramQuestions.length) * 100;
    
    // Update progress bar
    document.getElementById('progressBar').style.setProperty('--progress', progressPercent + '%');
    document.getElementById('progressText').textContent = `Question ${currentQuestion + 1} of ${enneagramQuestions.length}`;
    
    // Render question
    document.getElementById('testQuestion').textContent = question.question;
    
    // Render options
    const optionsContainer = document.getElementById('testOptions');
    optionsContainer.innerHTML = '';
    
    // Shuffle options for variety
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    shuffledOptions.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'test-option';
        button.textContent = option.text;
        button.addEventListener('click', () => selectOption(option.types));
        optionsContainer.appendChild(button);
    });
}

function selectOption(types) {
    // Add scores for selected option
    Object.entries(types).forEach(([type, points]) => {
        scores[type] += points;
    });
    
    currentQuestion++;
    
    if (currentQuestion < enneagramQuestions.length) {
        renderQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('enneagramTest').style.display = 'none';
    document.getElementById('enneagramResult').style.display = 'block';
    
    // Calculate primary type (highest score)
    let primaryType = 1;
    let maxScore = 0;
    
    Object.entries(scores).forEach(([type, score]) => {
        if (score > maxScore) {
            maxScore = score;
            primaryType = parseInt(type);
        }
    });
    
    // Calculate wing (second highest adjacent type)
    let wing = null;
    let wingScore = 0;
    
    const adjacentTypes = [
        primaryType === 1 ? 9 : primaryType - 1,
        primaryType === 9 ? 1 : primaryType + 1
    ];
    
    adjacentTypes.forEach(adjType => {
        if (scores[adjType] > wingScore) {
            wingScore = scores[adjType];
            wing = adjType;
        }
    });
    
    // Display results
    const typeInfo = enneagramTypes[primaryType];
    const wingInfo = enneagramTypes[wing];
    
    document.getElementById('resultType').textContent = `Type ${primaryType}`;
    document.getElementById('resultTitle').textContent = typeInfo.name;
    document.getElementById('resultWing').textContent = wing ? `${primaryType}w${wing} (with ${wingInfo.name} wing)` : '';
    document.getElementById('resultDescription').textContent = typeInfo.description;
    document.getElementById('resultCareerFit').textContent = typeInfo.careerFit;
    
    const strengthsList = document.getElementById('resultStrengths');
    strengthsList.innerHTML = '';
    typeInfo.strengths.forEach(strength => {
        const li = document.createElement('li');
        li.textContent = strength;
        strengthsList.appendChild(li);
    });
    
    // Auto-fill the enneagram field in the application form
    const enneagramField = document.getElementById('appEnneagram');
    if (enneagramField) {
        enneagramField.value = wing ? `Type ${primaryType}, ${primaryType}w${wing}` : `Type ${primaryType}`;
    }
    
    // Store result in localStorage
    const result = {
        type: primaryType,
        wing: wing,
        name: typeInfo.name,
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('nxEnneagramResult', JSON.stringify(result));
}

function resetTest() {
    startTest();
}

// ===================================
// Form Handling
// ===================================
function initForms() {
    const contactForm = document.getElementById('contactForm');
    const applicationForm = document.getElementById('applicationForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    if (applicationForm) {
        applicationForm.addEventListener('submit', handleApplicationSubmit);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // Store submission (in a real app, this would send to a server)
    const submissions = JSON.parse(localStorage.getItem('nxContactSubmissions') || '[]');
    submissions.push({
        ...data,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('nxContactSubmissions', JSON.stringify(submissions));
    
    // Show success message
    showNotification('Thank you for your message! We will get back to you soon.', 'success');
    e.target.reset();
}

function handleApplicationSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // Get Enneagram result if available
    const enneagramResult = JSON.parse(localStorage.getItem('nxEnneagramResult') || '{}');
    
    // Store application (in a real app, this would send to a server)
    const applications = JSON.parse(localStorage.getItem('nxApplications') || '[]');
    applications.push({
        ...data,
        enneagramResult: enneagramResult,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('nxApplications', JSON.stringify(applications));
    
    // Show success message
    showNotification('Thank you for your application! We will review it and contact you soon.', 'success');
    e.target.reset();
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : '#3B82F6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===================================
// Check for saved Enneagram result on load
// ===================================
window.addEventListener('load', function() {
    const savedResult = localStorage.getItem('nxEnneagramResult');
    if (savedResult) {
        const result = JSON.parse(savedResult);
        const enneagramField = document.getElementById('appEnneagram');
        if (enneagramField && result.type) {
            enneagramField.value = result.wing ? 
                `Type ${result.type}, ${result.type}w${result.wing}` : 
                `Type ${result.type}`;
        }
    }
});
