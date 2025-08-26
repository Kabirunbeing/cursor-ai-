const terminalBody = document.getElementById('terminal-body');
const terminalInput = document.getElementById('terminal-input');

// Pakistani data for realistic simulation
const pakistaniData = {
    phoneNumbers: [
        '+92-300-1234567', '+92-321-9876543', '+92-333-5555555', '+92-301-7777777',
        '+92-345-2468101', '+92-315-9999999', '+92-332-1111111', '+92-346-8888888',
        '+92-303-4567890', '+92-334-1357924', '+92-302-2468135', '+92-311-9753186'
    ],
    emails: [
        'ahmed.hassan@gmail.com', 'fatima.khan@yahoo.com', 'muhammad.ali@hotmail.com',
        'ayesha.malik@gmail.com', 'hassan.sheikh@outlook.com', 'zara.ahmed@gmail.com',
        'omar.farooq@yahoo.com', 'sara.butt@gmail.com', 'bilal.rajput@hotmail.com',
        'mariam.siddique@gmail.com', 'tariq.mehmood@outlook.com', 'nadia.chaudhry@yahoo.com'
    ],
    socialMediaHistory: [
        'Searched: "best biryani recipe Karachi"',
        'Watched: PSL 2024 highlights - 47 mins',
        'Liked: 15 posts about Eid celebrations',
        'Shared: Cricket match Pakistan vs India',
        'Commented on: Lahore street food video',
        'Followed: @pakistanicricket official',
        'Posted story: Sunset at Clifton Beach',
        'Viewed: 23 TikTok dance videos',
        'Saved: Traditional Pakistani dress designs',
        'Tagged in: Family wedding photos Islamabad',
        'Reacted to: Imran Khan political speech',
        'Browsed: 2 hours fashion content',
        'Messaged: 12 friends about Eid plans',
        'Searched: "Pakistani drama OST download"',
        'Watched: Coke Studio live stream - 1.5 hrs',
        'Liked: Food blogger reviewing Lahore cafes',
        'Shared: Funny Pakistani memes compilation',
        'Viewed profile: Ex-classmate from university',
        'Searched: "Pakistan cricket team schedule"',
        'Watched: Pakistani morning show clips',
        'Liked: Traditional mehndi designs',
        'Commented: "MashAllah beautiful" on 8 posts',
        'Shared: Islamic motivational quotes',
        'Viewed: Real estate prices in DHA Lahore',
        'Searched: "Best Pakistani restaurants Dubai"',
        'Watched: Pakistani travel vlogs - 2.3 hrs',
        'Liked: University admission result posts',
        'Shared: Job vacancy at multinational company',
        'Viewed: 45 wedding dress designs',
        'Searched: "How to apply for visa to Canada"'
    ],
    youtubeHistory: [
        'Pakistani street food tour Lahore - 2.1M views',
        'Fawad Khan best drama scenes compilation',
        'How to make perfect karahi at home',
        'Pakistan vs Australia cricket highlights',
        'Nusrat Fateh Ali Khan qawwali collection',
        'Pakistani wedding dance performances',
        'Lahore to Karachi road trip vlog',
        'Best Pakistani dramas of 2024',
        'Traditional Pakistani clothing haul',
        'Pakistani startup success stories',
        'Islamabad food challenge 24 hours',
        'Pakistani mother cooking tips',
        'PSL opening ceremony full show',
        'Pakistani students studying abroad',
        'Karachi rain funny compilation'
    ],
    tiktokHistory: [
        'Watched 127 Pakistani comedy skits',
        'Liked 89 traditional dance videos',
        'Shared 23 cooking recipe clips',
        'Followed 45 Pakistani content creators',
        'Saved 67 makeup tutorial videos',
        'Commented on 34 funny Pakistani memes',
        'Duetted 12 trending Pakistani songs',
        'Viewed 234 Pakistani wedding clips',
        'Liked 156 Pakistani fashion videos',
        'Shared 78 motivational Islamic content'
    ],
    instagramActivity: [
        'Viewed 89 stories from Pakistani friends',
        'Liked 234 posts from Pakistani food accounts',
        'Followed 45 Pakistani fashion influencers',
        'Saved 67 Pakistani travel destinations',
        'Tagged 23 friends in Pakistani memes',
        'Shared 12 posts to Pakistani group chats',
        'Viewed 156 Pakistani wedding hashtags',
        'Liked 78 posts about Pakistani culture',
        'Followed 34 Pakistani business accounts',
        'Saved 91 Pakistani home decor ideas'
    ],
    browsingHistory: [
        'daraz.pk - Searched "iPhone 15 price Pakistan"',
        'geo.tv - Read "Pakistan economy latest news"',
        'dawn.com - "Election results 2024 Pakistan"',
        'pakwheels.com - Viewed Honda Civic 2024',
        'zameen.com - Houses for sale DHA Karachi',
        'rozee.pk - Applied for marketing manager job',
        'olx.com.pk - Sold Samsung Galaxy S23',
        'foodpanda.pk - Ordered biryani from Al-Nakhal',
        'jazz.com.pk - Recharged mobile balance Rs.500',
        'hbl.com - Checked bank account statement'
    ],
    deviceActivity: [
        'Screen time: 8.5 hours today',
        'Most used app: WhatsApp (3.2 hours)',
        'Camera roll: 2,847 photos, 156 videos',
        'Downloaded: Pakistani drama episode',
        'Deleted: 23 old selfies',
        'Battery: 47% remaining',
        'Storage: 89% full (Pakistani content)',
        'WiFi networks: Connected to 12 today',
        'Bluetooth: Paired with car audio',
        'Location services: Visited 8 places'
    ]
};

let autoHackingActive = false;
let autoHackingInterval;

function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function generateRandomHackingCommand() {
    const commands = [
        () => `[SOCIAL] ${getRandomElement(pakistaniData.socialMediaHistory)}`,
        () => `[YOUTUBE] ${getRandomElement(pakistaniData.youtubeHistory)}`,
        () => `[TIKTOK] ${getRandomElement(pakistaniData.tiktokHistory)}`,
        () => `[INSTAGRAM] ${getRandomElement(pakistaniData.instagramActivity)}`,
        () => `[BROWSER] ${getRandomElement(pakistaniData.browsingHistory)}`,
        () => `[DEVICE] ${getRandomElement(pakistaniData.deviceActivity)}`,
        () => `[EMAIL] Accessed: ${getRandomElement(pakistaniData.emails)}`,
        () => `[CONTACT] Extracted: ${getRandomElement(pakistaniData.phoneNumbers)}`,
        () => `[LOCATION] GPS: ${getRandomElement(['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta'])}, Pakistan`,
        () => `[PAYMENT] UBL/HBL transaction: Rs.${Math.floor(Math.random() * 50000)}`,
        () => `[MESSAGES] SMS count: ${Math.floor(Math.random() * 500)} today`,
        () => `[CALLS] Call log: ${Math.floor(Math.random() * 50)} calls this week`,
        () => `[WIFI] Network: ${getRandomElement(['PTCL_Fiber_5G', 'Jazz_4G_Plus', 'Telenor_WiFi', 'Zong_Unlimited'])}`,
        () => `[APPS] Installed: ${Math.floor(Math.random() * 200)} apps (${Math.floor(Math.random() * 50)} Pakistani)`
    ];
    
    return getRandomElement(commands)();
}

function startAutoHacking() {
    if (autoHackingActive) return;
    
    autoHackingActive = true;
    
    const showHackingLine = () => {
        if (!autoHackingActive) return;
        
        // Show multiple commands at once for ultra speed
        for (let i = 0; i < 2; i++) {
            const command = generateRandomHackingCommand();
            let className = 'success';
            
            if (command.includes('[SOCIAL]') || command.includes('[YOUTUBE]')) {
                className = 'info';
            } else if (command.includes('[LOCATION]') || command.includes('[PAYMENT]')) {
                className = 'error';
            } else if (command.includes('[DEVICE]') || command.includes('[BROWSER]')) {
                className = 'warning';
            }
            
            printLine(command, className, false); // No typing animation for speed
        }
        
        // Perfect speed - show 2 commands every 150ms
        setTimeout(showHackingLine, 150);
    };
    
    // Start the auto-hacking immediately after boot sequence
    setTimeout(showHackingLine, 100);
}

const hackerCommands = {
    'help': {
        output: [
            'Available hacker commands:',
            '  nmap <target>      - Network scanner',
            '  exploit <target>   - Run exploit against target',
            '  crack <password>   - Brute force password',
            '  backdoor          - Install backdoor',
            '  stealth           - Enable stealth mode',
            '  decrypt <file>    - Decrypt encrypted files',
            '  inject <payload>  - SQL injection attack',
            '  ddos <target>     - Launch DDoS attack',
            '  stop              - Stop auto-hacking',
            '  start             - Start auto-hacking',
            '  clear             - Clear terminal',
            '  whoami            - Show current user',
            '  ls                - List files',
            '  exit              - Exit terminal'
        ],
        delay: 100
    },
    'stop': {
        output: ['[SYSTEM] Auto-hacking stopped.'],
        delay: 100,
        action: () => { autoHackingActive = false; }
    },
    'start': {
        output: ['[SYSTEM] Auto-hacking resumed.'],
        delay: 100,
        action: () => { startAutoHacking(); }
    },
    'nmap': {
        output: [
            'Starting Nmap scan...',
            'Scanning target: {target}',
            '',
            'Host is up (0.024s latency).',
            'PORT     STATE SERVICE',
            '22/tcp   open  ssh',
            '80/tcp   open  http',
            '443/tcp  open  https',
            '3389/tcp open  ms-wbt-server',
            '',
            'Nmap done: 1 IP address scanned'
        ],
        delay: 200
    },
    'exploit': {
        output: [
            'Initializing exploit framework...',
            'Loading payload modules...',
            'Target: {target}',
            'Scanning for vulnerabilities...',
            '[+] Found CVE-2023-1337 - Buffer Overflow',
            '[+] Found CVE-2023-2468 - SQL Injection',
            'Launching exploit...',
            'Payload delivered successfully!',
            '[SUCCESS] Shell access gained!'
        ],
        delay: 300
    },
    'crack': {
        output: [
            'Initializing password cracker...',
            'Target: {target}',
            'Using wordlist: rockyou.txt',
            'Trying passwords...',
            'admin123... failed',
            'password... failed',
            '123456... failed',
            'qwerty... failed',
            'letmein... SUCCESS!',
            '[CRACKED] Password: letmein'
        ],
        delay: 250
    },
    'backdoor': {
        output: [
            'Installing backdoor...',
            'Creating reverse shell...',
            'Establishing connection to C&C server...',
            'Backdoor installed at: /usr/bin/.hidden',
            'Persistence: ENABLED',
            '[SUCCESS] Backdoor active!'
        ],
        delay: 400
    },
    'stealth': {
        output: [
            'Enabling stealth mode...',
            'Clearing logs...',
            'Spoofing MAC address...',
            'Routing through TOR network...',
            'Encryption: AES-256',
            '[STEALTH] You are now invisible!'
        ],
        delay: 300
    },
    'decrypt': {
        output: [
            'Analyzing file: {target}',
            'Encryption detected: AES-256',
            'Attempting brute force...',
            'Key found: 0x4A7B9C2E...',
            'Decrypting...',
            '[SUCCESS] File decrypted!'
        ],
        delay: 350
    },
    'inject': {
        output: [
            'SQL Injection starting...',
            'Payload: {target}',
            'Testing injection points...',
            'Found vulnerable parameter: id',
            'Extracting database schema...',
            'Tables found: users, admin, payments',
            'Dumping user data...',
            '[SUCCESS] Database compromised!'
        ],
        delay: 280
    },
    'ddos': {
        output: [
            'Initializing DDoS attack...',
            'Target: {target}',
            'Assembling botnet...',
            'Bots online: 15,847',
            'Attack vectors: HTTP flood, SYN flood',
            'Launching attack...',
            'Traffic: 500 Gbps',
            '[WARNING] Target may be down!'
        ],
        delay: 200
    },
    'ls': {
        output: [
            'exploits/    backdoors/   payloads/',
            'keylogger.exe    rootkit.bin    virus.bat',
            'passwords.txt    database.sql   secrets.zip'
        ],
        delay: 150
    },
    'whoami': {
        output: ['anonymous_hacker'],
        delay: 100
    },
    'clear': null,
    'exit': {
        output: ['Connection terminated...', 'Self-destruct initiated...'],
        delay: 500
    }
};

let isTyping = false;

function getRandomTarget() {
    const targets = ['192.168.1.1', 'target.gov', 'mainframe.corp', 'database.bank', 'server.mil'];
    return targets[Math.floor(Math.random() * targets.length)];
}

function typeText(element, text, callback) {
    isTyping = true;
    element.classList.add('typing');
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, Math.random() * 50 + 20);
        } else {
            element.classList.remove('typing');
            isTyping = false;
            if (callback) callback();
        }
    }
    type();
}

function printLine(text, className = '', animated = false, callback) {
    const line = document.createElement('div');
    if (className) line.className = className;
    
    if (animated && !isTyping) {
        typeText(line, text, callback);
    } else {
        line.textContent = text;
        if (callback) callback();
    }
    
    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight;
    return line;
}

function executeCommand(command, args) {
    const cmd = hackerCommands[command];
    if (!cmd) return false;
    
    if (command === 'clear') {
        terminalBody.innerHTML = '';
        return true;
    }
    
    if (command === 'exit') {
        autoHackingActive = false;
        executeOutputSequence(cmd.output, cmd.delay, () => {
            setTimeout(() => {
                document.body.style.animation = 'fadeOut 2s ease-out forwards';
            }, 1000);
        });
        return true;
    }
    
    executeOutputSequence(cmd.output, cmd.delay, cmd.action);
    return true;
}

function executeOutputSequence(outputs, delay, finalCallback) {
    let index = 0;
    
    function showNext() {
        if (index < outputs.length) {
            let output = outputs[index];
            let className = '';
            let animated = true;
            
            // Replace placeholders
            if (output.includes('{target}')) {
                output = output.replace('{target}', getRandomTarget());
            }
            
            // Determine line style
            if (output.includes('[SUCCESS]') || output.includes('SUCCESS')) {
                className = 'success';
            } else if (output.includes('[WARNING]') || output.includes('failed')) {
                className = 'warning';
            } else if (output.includes('[ERROR]') || output.includes('ERROR')) {
                className = 'error';
            } else if (output.includes('[+]') || output.includes('Found')) {
                className = 'info';
            }
            
            printLine(output, className, animated, () => {
                index++;
                setTimeout(showNext, delay + Math.random() * 100);
            });
        } else if (finalCallback) {
            finalCallback();
        }
    }
    
    showNext();
}

function handleCommand(input) {
    if (!input.trim()) return;
    
    // Show command
    printLine(`root@darkweb:~$ ${input}`, 'success');
    
    const parts = input.trim().split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);
    
    setTimeout(() => {
        if (!executeCommand(command, args)) {
            printLine(`bash: ${command}: command not found`, 'error', true);
        }
    }, 100);
}

terminalInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !isTyping) {
        const cmd = terminalInput.value;
        handleCommand(cmd);
        terminalInput.value = '';
    }
});

// Disable input during typing
terminalInput.addEventListener('input', function(e) {
    if (isTyping) {
        e.preventDefault();
        terminalInput.value = '';
    }
});

// Boot sequence
const bootSequence = [
    'DARKWEB TERMINAL v2.1.337',
    'Initializing secure connection...',
    'Loading hacker modules...',
    'Bypassing security protocols...',
    'Connection established.',
    '',
    'Welcome to the underground.',
    'Auto-hacking protocol initiated...',
    'Intercepting Pakistani data streams...',
    ''
];

let bootIndex = 0;
function showBootSequence() {
    if (bootIndex < bootSequence.length) {
        const line = bootSequence[bootIndex];
        printLine(line, bootIndex === 0 ? 'success' : '', false, () => {
            bootIndex++;
            setTimeout(showBootSequence, 50); // Ultra fast boot - 50ms between lines
        });
    } else {
        // Start auto-hacking immediately after boot sequence completes
        startAutoHacking();
    }
}

// Add CSS animation for fadeout
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        to { opacity: 0; background: #000; }
    }
`;
document.head.appendChild(style);

showBootSequence();
