/**
 * MAPELEAD Cybersecurity Awareness Training Platform
 * Interactive training modules and quiz system
 */

// Training modules data
const modules = [
    {
        id: 'phishing',
        title: 'Phishing Awareness',
        icon: '🎣',
        description: 'Learn to identify phishing emails, malicious links, and social engineering tactics used to steal credentials.',
        duration: '15 min',
        status: 'pending',
        content: `
            <h2>🎣 Phishing Awareness</h2>
            <div class="lesson-content">
                <h3>What is Phishing?</h3>
                <p>Phishing is a cyber attack where attackers impersonate legitimate organizations to steal sensitive information like passwords, credit cards, or personal data.</p>
                
                <h3>Common Types of Phishing</h3>
                <ul>
                    <li><strong>Email Phishing:</strong> Mass emails pretending to be from trusted companies</li>
                    <li><strong>Spear Phishing:</strong> Targeted attacks on specific individuals</li>
                    <li><strong>Whaling:</strong> Attacks targeting executives or high-profile individuals</li>
                    <li><strong>Smishing:</strong> Phishing via SMS/text messages</li>
                    <li><strong>Vishing:</strong> Phishing via voice calls</li>
                </ul>

                <h3>Red Flags to Watch For</h3>
                <div class="warning-box">
                    <ul>
                        <li>Urgent or threatening language</li>
                        <li>Suspicious sender email addresses</li>
                        <li>Generic greetings ("Dear Customer")</li>
                        <li>Requests for passwords or sensitive data</li>
                        <li>Unexpected attachments</li>
                        <li>Links that don't match the text</li>
                    </ul>
                </div>

                <h3>The "Hover Test"</h3>
                <p>Before clicking any link, hover over it to see the actual URL. If it doesn't match the claimed destination, don't click!</p>

                <h3>What To Do If You Suspect Phishing</h3>
                <ol>
                    <li>Don't click links or download attachments</li>
                    <li>Don't reply to the email</li>
                    <li>Report it to your IT/security team</li>
                    <li>Delete the email</li>
                    <li>If you clicked, change your password immediately</li>
                </ol>
            </div>
        `,
        questions: [
            {
                question: "You receive an email from 'amaz0n-security.com' asking you to verify your password. What should you do?",
                options: [
                    "Click the link and enter your password",
                    "Reply to the email asking if it's legitimate",
                    "Delete the email and report it",
                    "Forward it to your friends to warn them"
                ],
                correct: 2,
                explanation: "The domain 'amaz0n-security.com' is a fake. Amazon would never ask for your password via email. Always report phishing attempts."
            },
            {
                question: "Which of the following is NOT a common sign of phishing?",
                options: [
                    "Urgent or threatening language",
                    "Personalized greeting with your name",
                    "Requests for sensitive information",
                    "Suspicious sender email address"
                ],
                correct: 1,
                explanation: "Phishing emails typically use generic greetings like 'Dear Customer' rather than personalized greetings."
            },
            {
                question: "What is 'Smishing'?",
                options: [
                    "Phishing via email",
                    "Phishing via SMS/text message",
                    "Phishing via voice call",
                    "Phishing via social media"
                ],
                correct: 1,
                explanation: "Smishing is phishing conducted via SMS (text messages). Vishing is via voice calls."
            }
        ]
    },
    {
        id: 'passwords',
        title: 'Password Security',
        icon: '🔑',
        description: 'Master the art of creating strong passwords, using password managers, and implementing multi-factor authentication.',
        duration: '10 min',
        status: 'pending',
        content: `
            <h2>🔑 Password Security</h2>
            <div class="lesson-content">
                <h3>Why Passwords Matter</h3>
                <p>Passwords are often the only barrier between attackers and your sensitive data. A weak password can be cracked in seconds.</p>

                <h3>Password Cracking Speeds (2024)</h3>
                <table class="data-table">
                    <tr><th>Password Type</th><th>Example</th><th>Time to Crack</th></tr>
                    <tr><td>Common word</td><td>password</td><td>Instantly</td></tr>
                    <tr><td>Dictionary word + number</td><td>dragon123</td><td>Seconds</td></tr>
                    <tr><td>Random 8 characters</td><td>k9#mP2$q</td><td>Hours</td></tr>
                    <tr><td>Passphrase (4+ words)</td><td>Correct-Horse-Staple!</td><td>Centuries</td></tr>
                </table>

                <h3>Password Best Practices</h3>
                <ul>
                    <li>Minimum 16 characters (longer is better!)</li>
                    <li>Use a mix of uppercase, lowercase, numbers, and symbols</li>
                    <li>Use unique passwords for every account</li>
                    <li>Use a password manager (Bitwarden, 1Password, KeePass)</li>
                    <li>Enable Multi-Factor Authentication (MFA) everywhere</li>
                </ul>

                <h3>Multi-Factor Authentication (MFA)</h3>
                <p>MFA adds an extra layer of security beyond just passwords. Even if your password is stolen, attackers can't access your account without the second factor.</p>
                
                <div class="info-box">
                    <strong>MFA Methods (most to least secure):</strong>
                    <ol>
                        <li>Hardware security keys (YubiKey)</li>
                        <li>Authenticator apps (Google Authenticator, Authy)</li>
                        <li>SMS/Text codes (least secure but better than nothing)</li>
                    </ol>
                </div>

                <h3>Password Manager Benefits</h3>
                <ul>
                    <li>Generate strong, unique passwords for every site</li>
                    <li>Store passwords securely (encrypted)</li>
                    <li>Auto-fill login forms</li>
                    <li>Alert you to data breaches</li>
                    <li>Only need to remember ONE master password</li>
                </ul>
            </div>
        `,
        questions: [
            {
                question: "Which of the following is the strongest password?",
                options: [
                    "Password123!",
                    "Tr0ub4dor&3",
                    "Correct-Horse-Battery-Staple!47",
                    "qwerty"
                ],
                correct: 2,
                explanation: "The passphrase 'Correct-Horse-Battery-Staple!47' is longest and most memorable. Length beats complexity."
            },
            {
                question: "What is the most secure form of Multi-Factor Authentication?",
                options: [
                    "SMS text message",
                    "Email verification",
                    "Hardware security key (YubiKey)",
                    "Security questions"
                ],
                correct: 2,
                explanation: "Hardware security keys are the most secure MFA method as they can't be intercepted like SMS or email."
            },
            {
                question: "How many unique passwords should you ideally have?",
                options: [
                    "One strong password for all accounts",
                    "A few strong passwords you rotate",
                    "One unique password for every account",
                    "It doesn't matter"
                ],
                correct: 2,
                explanation: "Every account should have a unique password. If one site is breached, your other accounts remain safe."
            }
        ]
    },
    {
        id: 'social-engineering',
        title: 'Social Engineering',
        icon: '🎭',
        description: 'Understand psychological manipulation tactics used by attackers to trick people into revealing confidential information.',
        duration: '15 min',
        status: 'pending',
        content: `
            <h2>🎭 Social Engineering</h2>
            <div class="lesson-content">
                <h3>What is Social Engineering?</h3>
                <p>Social engineering is the psychological manipulation of people into performing actions or divulging confidential information. It exploits human psychology rather than technical vulnerabilities.</p>

                <h3>Common Social Engineering Tactics</h3>
                <div class="tactics-grid">
                    <div class="tactic">
                        <h4>🎣 Pretexting</h4>
                        <p>Creating a fabricated scenario to obtain information. Example: Someone calling IT support claiming to be a new employee who forgot their password.</p>
                    </div>
                    <div class="tactic">
                        <h4>😰 Urgency & Fear</h4>
                        <p>Creating pressure to act quickly without thinking. "Your account will be deleted in 1 hour!" or "The CEO needs this wire transfer NOW!"</p>
                    </div>
                    <div class="tactic">
                        <h4>🎁 Baiting</h4>
                        <p>Offering something enticing to get victims to act. "You've won a prize!" or leaving infected USB drives in parking lots.</p>
                    </div>
                    <div class="tactic">
                        <h4>👥 Tailgating</h4>
                        <p>Following an authorized person into a restricted area. "Can you hold the door? I forgot my badge."</p>
                    </div>
                </div>

                <h3>Psychological Principles Exploited</h3>
                <ul>
                    <li><strong>Authority:</strong> People obey authority figures ("This is the CEO's request")</li>
                    <li><strong>Reciprocity:</strong> People feel obligated to return favors</li>
                    <li><strong>Social Proof:</strong> People follow what others do</li>
                    <li><strong>Urgency:</strong> People make poor decisions under time pressure</li>
                    <li><strong>Fear:</strong> Fear of consequences causes hasty actions</li>
                </ul>

                <h3>How to Protect Yourself</h3>
                <div class="protection-tips">
                    <ul>
                        <li>Verify identity before sharing information</li>
                        <li>Be skeptical of unexpected requests, even from "colleagues"</li>
                        <li>Don't let urgency override security procedures</li>
                        <li>Verify requests through a separate communication channel</li>
                        <li>Report suspicious interactions to security</li>
                        <li>Never hold doors for unknown people (tailgating)</li>
                    </ul>
                </div>
            </div>
        `,
        questions: [
            {
                question: "Someone calls claiming to be from IT and asks for your password to 'fix an issue.' What should you do?",
                options: [
                    "Give them your password - they're from IT",
                    "Hang up and call IT back using a known number",
                    "Ask them to send you an email first",
                    "Give them a fake password"
                ],
                correct: 1,
                explanation: "Always verify by calling back using an official number. Legitimate IT will never ask for your password."
            },
            {
                question: "Which psychological principle is being exploited: 'The CEO needs this wire transfer sent immediately!'",
                options: [
                    "Reciprocity",
                    "Social Proof",
                    "Authority + Urgency",
                    "Baiting"
                ],
                correct: 2,
                explanation: "This combines Authority (CEO's name) with Urgency (immediately) - classic BEC (Business Email Compromise) tactics."
            }
        ]
    },
    {
        id: 'safe-browsing',
        title: 'Safe Browsing',
        icon: '🌐',
        description: 'Learn secure browsing habits, HTTPS verification, and how to avoid malicious websites and downloads.',
        duration: '10 min',
        status: 'pending',
        content: `
            <h2>🌐 Safe Browsing Habits</h2>
            <div class="lesson-content">
                <h3>HTTPS - The Lock Icon Matters</h3>
                <p>Always check for HTTPS (the padlock icon) before entering any sensitive information. HTTPS encrypts data between you and the website.</p>
                <div class="warning-box">
                    <strong>Warning:</strong> HTTPS doesn't mean a site is legitimate! Attackers can use HTTPS too. It only means the connection is encrypted.
                </div>

                <h3>Safe Browsing Practices</h3>
                <ul>
                    <li>Keep your browser and operating system updated</li>
                    <li>Use an ad-blocker (many malware attacks come through ads)</li>
                    <li>Don't download software from unofficial sources</li>
                    <li>Be cautious of pop-ups claiming your computer is infected</li>
                    <li>Use private/incognito mode on shared computers</li>
                    <li>Clear cookies and cache regularly</li>
                </ul>

                <h3>Download Safety</h3>
                <div class="danger-signs">
                    <h4>🚩 Red Flags for Downloads:</h4>
                    <ul>
                        <li>Files with double extensions (document.pdf.exe)</li>
                        <li>Software from unofficial websites</li>
                        <li>"Cracked" or pirated software</li>
                        <li>Unexpected email attachments</li>
                        <li>Files with unusual icons</li>
                    </ul>
                </div>

                <h3>Public WiFi Safety</h3>
                <div class="info-box">
                    <p>Public WiFi networks are often unsecured. Attackers can:</p>
                    <ul>
                        <li>Intercept your data (Man-in-the-Middle attacks)</li>
                        <li>Create fake WiFi hotspots to steal credentials</li>
                        <li>Monitor your browsing activity</li>
                    </ul>
                    <p><strong>Protection:</strong> Use a VPN on public WiFi, avoid sensitive transactions, use your mobile hotspot when possible.</p>
                </div>
            </div>
        `,
        questions: [
            {
                question: "You need to check your bank account at a coffee shop. What's the safest approach?",
                options: [
                    "Use the coffee shop's free WiFi - it's convenient",
                    "Use your phone's mobile data or a VPN",
                    "Ask the barista for the WiFi password first",
                    "Use incognito mode on the browser"
                ],
                correct: 1,
                explanation: "Mobile data or a VPN encrypts your connection. Public WiFi is easily intercepted by attackers."
            },
            {
                question: "A website has HTTPS and a padlock icon. This means:",
                options: [
                    "The website is 100% safe and legitimate",
                    "Your connection is encrypted, but verify the domain carefully",
                    "The website is government-approved",
                    "You can't get malware from this site"
                ],
                correct: 1,
                explanation: "HTTPS only encrypts the connection. Attackers can create HTTPS sites with similar-looking domains (paypa1.com vs paypal.com)."
            }
        ]
    },
    {
        id: 'data-protection',
        title: 'Data Protection',
        icon: '🛡️',
        description: 'Understand how to handle sensitive data, comply with data privacy regulations, and prevent data breaches.',
        duration: '10 min',
        status: 'pending',
        content: `
            <h2>🛡️ Data Protection</h2>
            <div class="lesson-content">
                <h3>Classifying Data</h3>
                <table class="data-table">
                    <tr><th>Classification</th><th>Description</th><th>Examples</th></tr>
                    <tr><td>🔴 Public</td><td>Can be shared freely</td><td>Marketing materials, website content</td></tr>
                    <tr><td>🟡 Internal</td><td>Company use only</td><td>Org charts, policies, procedures</td></tr>
                    <tr><td>🟠 Confidential</td><td>Sensitive business data</td><td>Financial records, contracts</td></tr>
                    <tr><td>🔴 Restricted</td><td>Highly sensitive</td><td>Customer PII, passwords, SSNs</td></tr>
                </table>

                <h3>Data Handling Rules</h3>
                <div class="rules">
                    <h4>DO:</h4>
                    <ul>
                        <li>Encrypt sensitive files before sharing</li>
                        <li>Use company-approved cloud storage</li>
                        <li>Lock your computer when away</li>
                        <li>Report lost/stolen devices immediately</li>
                        <li>Follow data retention policies</li>
                    </ul>

                    <h4>DON'T:</h4>
                    <ul class="dont-list">
                        <li>Send sensitive data via unencrypted email</li>
                        <li>Store company data on personal devices</li>
                        <li>Share passwords or accounts</li>
                        <li>Leave documents unattended at printers</li>
                        <li>Discuss sensitive info in public places</li>
                    </ul>
                </div>

                <h3>Privacy Regulations</h3>
                <ul>
                    <li><strong>GDPR:</strong> EU data protection regulation</li>
                    <li><strong>CCPA:</strong> California Consumer Privacy Act</li>
                    <li><strong>HIPAA:</strong> US healthcare data protection</li>
                    <li><strong>PCI-DSS:</strong> Payment card industry standards</li>
                </ul>
            </div>
        `,
        questions: [
            {
                question: "You need to send a spreadsheet containing customer credit card numbers to your manager. What should you do?",
                options: [
                    "Email it quickly using your regular email",
                    "Use the company's approved secure file transfer system",
                    "Upload it to your personal Google Drive and share the link",
                    "Print it and leave it on their desk"
                ],
                correct: 1,
                explanation: "Credit card numbers are PCI-DSS regulated and must be transferred using approved secure methods."
            },
            {
                question: "You find a USB drive in the parking lot. What should you do?",
                options: [
                    "Plug it in to see who it belongs to",
                    "Hand it to IT/Security without plugging it in",
                    "Keep it for personal use",
                    "Throw it in the trash"
                ],
                correct: 1,
                explanation: "Malicious USB drives are a common attack vector (USB dropping). Never plug in unknown USB devices."
            }
        ]
    },
    {
        id: 'incident-reporting',
        title: 'Incident Reporting',
        icon: '🚨',
        description: 'Learn when and how to report security incidents to minimize damage and protect the organization.',
        duration: '5 min',
        status: 'pending',
        content: `
            <h2>🚨 Incident Reporting</h2>
            <div class="lesson-content">
                <h3>What is a Security Incident?</h3>
                <p>A security incident is any event that threatens the confidentiality, integrity, or availability of information or systems.</p>

                <h3>When to Report</h3>
                <div class="report-cases">
                    <h4>Report Immediately If:</h4>
                    <ul>
                        <li>You clicked a suspicious link or attachment</li>
                        <li>You suspect your account is compromised</li>
                        <li>You lost a company device (laptop, phone)</li>
                        <li>You see unusual pop-ups or system behavior</li>
                        <li>You accidentally sent data to the wrong person</li>
                        <li>You found a security vulnerability</li>
                        <li>You witness someone accessing unauthorized areas</li>
                    </ul>
                </div>

                <h3>Why Reporting Matters</h3>
                <div class="stats">
                    <p>The faster incidents are reported, the less damage they cause:</p>
                    <ul>
                        <li>Early detection can prevent data breaches</li>
                        <li>Quick response limits attacker access</li>
                        <li>Forensic evidence is preserved</li>
                        <li>Other employees can be warned</li>
                    </ul>
                </div>

                <h3>How to Report</h3>
                <ol>
                    <li><strong>Don't panic</strong> - Most incidents are manageable</li>
                    <li><strong>Note what happened</strong> - Time, what you clicked, what you saw</li>
                    <li><strong>Contact IT/Security immediately</strong></li>
                    <li><strong>Don't delete anything</strong> - Evidence may be needed</li>
                    <li><strong>Document everything</strong></li>
                </ol>

                <div class="important">
                    <h4>⚠️ Important</h4>
                    <p><strong>You will NOT get in trouble</strong> for reporting an incident, even if you made a mistake. 
                    Early reporting is always better than hiding it. The security team is here to help, not blame.</p>
                </div>
            </div>
        `,
        questions: [
            {
                question: "You accidentally clicked a phishing link. What should you do FIRST?",
                options: [
                    "Try to fix it yourself",
                    "Ignore it and hope nothing happens",
                    "Report it to IT/Security immediately",
                    "Delete your browsing history"
                ],
                correct: 2,
                explanation: "Immediate reporting allows IT to contain potential damage quickly. Don't try to handle it alone."
            },
            {
                question: "Will you get in trouble for reporting a security incident you caused?",
                options: [
                    "Yes, you'll be punished",
                    "No, reporting is always encouraged",
                    "Only if it's a serious incident",
                    "It depends on your manager"
                ],
                correct: 1,
                explanation: "Organizations encourage reporting to minimize damage. Early reporting is always better than hiding incidents."
            }
        ]
    }
];

// Application state
let currentModule = null;
let completedModules = [];
let currentQuestion = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadModules();
    updateProgress();
});

// Load modules into the grid
function loadModules() {
    const grid = document.getElementById('modulesGrid');
    grid.innerHTML = '';

    modules.forEach((module, index) => {
        const card = document.createElement('div');
        card.className = 'module-card';
        card.onclick = () => openModule(index);

        const isCompleted = completedModules.includes(module.id);

        card.innerHTML = `
            <div class="module-icon">${module.icon}</div>
            <h3>${module.title}</h3>
            <p>${module.description}</p>
            <div class="module-meta">
                <span class="duration">⏱️ ${module.duration}</span>
                <span class="status ${isCompleted ? 'status-completed' : 'status-pending'}">
                    ${isCompleted ? '✓ Completed' : 'Start'}
                </span>
            </div>
        `;

        grid.appendChild(card);
    });
}

// Update progress bar
function updateProgress() {
    const progress = (completedModules.length / modules.length) * 100;
    const bar = document.getElementById('progressBar');
    bar.style.width = progress + '%';
    bar.textContent = Math.round(progress) + '%';
}

// Open a module for learning
function openModule(index) {
    currentModule = modules[index];
    currentQuestion = 0;

    const content = `
        <div class="module-viewer">
            <div class="module-header">
                <button onclick="closeModule()" class="btn">← Back</button>
                <h2>${currentModule.icon} ${currentModule.title}</h2>
            </div>
            <div class="module-body">
                ${currentModule.content}
            </div>
            <div class="module-actions">
                <button onclick="startQuiz()" class="btn">Take Quiz</button>
            </div>
        </div>
    `;

    document.querySelector('.hero').style.display = 'none';
    document.getElementById('modulesGrid').innerHTML = content;
}

// Start quiz for current module
function startQuiz() {
    if (!currentModule || currentModule.questions.length === 0) return;

    currentQuestion = 0;
    showQuestion();
}

// Show a quiz question
function showQuestion() {
    const q = currentModule.questions[currentQuestion];

    let optionsHtml = '';
    q.options.forEach((opt, i) => {
        optionsHtml += `<button class="quiz-option" onclick="selectAnswer(${i})">${opt}</button>`;
    });

    const content = `
        <div class="quiz-container">
            <div class="quiz-header">
                <button onclick="openModule(${modules.indexOf(currentModule)})" class="btn">← Back</button>
                <span>Question ${currentQuestion + 1} of ${currentModule.questions.length}</span>
            </div>
            <div class="quiz-question">
                <h3>${q.question}</h3>
            </div>
            <div class="quiz-options">
                ${optionsHtml}
            </div>
            <div id="quizFeedback"></div>
        </div>
    `;

    document.getElementById('modulesGrid').innerHTML = content;
}

// Handle answer selection
function selectAnswer(index) {
    const q = currentModule.questions[currentQuestion];
    const feedback = document.getElementById('quizFeedback');

    if (index === q.correct) {
        feedback.innerHTML = `
            <div class="feedback correct">
                <h4>✅ Correct!</h4>
                <p>${q.explanation}</p>
                <button onclick="nextQuestion()" class="btn">Next →</button>
            </div>
        `;
    } else {
        feedback.innerHTML = `
            <div class="feedback incorrect">
                <h4>❌ Incorrect</h4>
                <p>${q.explanation}</p>
                <button onclick="nextQuestion()" class="btn">Next →</button>
            </div>
        `;
    }

    // Disable all options
    document.querySelectorAll('.quiz-option').forEach(btn => {
        btn.disabled = true;
    });
}

// Go to next question or complete module
function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < currentModule.questions.length) {
        showQuestion();
    } else {
        completeModule();
    }
}

// Mark module as complete
function completeModule() {
    if (!completedModules.includes(currentModule.id)) {
        completedModules.push(currentModule.id);
        updateProgress();
    }

    const content = `
        <div class="completion">
            <h2>🎉 Module Complete!</h2>
            <p>You've completed the ${currentModule.title} module.</p>
            <div class="completion-actions">
                <button onclick="closeModule()" class="btn">Back to Modules</button>
            </div>
        </div>
    `;

    document.getElementById('modulesGrid').innerHTML = content;
}

// Close module and return to main view
function closeModule() {
    document.querySelector('.hero').style.display = 'block';
    loadModules();
}

// Start training button
function startTraining() {
    closeModule();
    document.getElementById('modulesGrid').scrollIntoView({ behavior: 'smooth' });
}

// Show overall assessment
function showQuiz() {
    let allQuestions = [];
    modules.forEach(m => {
        m.questions.forEach((q, i) => {
            allQuestions.push({...q, module: m.title});
        });
    });

    const content = `
        <div class="assessment">
            <div class="assessment-header">
                <button onclick="closeModule()" class="btn">← Back</button>
                <h2>📝 Full Assessment</h2>
                <p>Complete all modules first for best results!</p>
            </div>
            <div class="assessment-body">
                <p>Progress: ${completedModules.length}/${modules.length} modules completed</p>
                <p>Total questions available: ${allQuestions.length}</p>
            </div>
            <div class="assessment-actions">
                <button onclick="closeModule()" class="btn">Go to Modules</button>
            </div>
        </div>
    `;

    document.querySelector('.hero').style.display = 'none';
    document.getElementById('modulesGrid').innerHTML = content;
}
