document.addEventListener('DOMContentLoaded', () => {
    
    // --- CURRENT YEAR IN FOOTER ---
    const currentYearEl = document.getElementById('current-year');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }

    // --- LIGHT/DARK THEME TOGGLE ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        htmlEl.setAttribute('data-theme', savedTheme);
    } else {
        htmlEl.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        updateReadmeCodeAndPreview();
    });

    // --- MOBILE MENU TOGGLE ---
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            menuToggle.textContent = navMenu.classList.contains('open') ? '✕' : '☰';
        });

        // Close menu when clicking a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                menuToggle.textContent = '☰';
            });
        });
    }

    // --- TYPEWRITER EFFECT IN HERO ---
    const typewriterTextEl = document.getElementById('typewriter-text');
    const roles = [
        "Software Engineer",
        "Full-Stack Developer",
        "Automation Engineer",
        "PLM Scholar"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        if (!typewriterTextEl) return;
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterTextEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typewriterTextEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            // Pause at the end of the word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            // Pause before typing next word
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }
    
    typeEffect();

    // --- SKILLS TAB FILTERING ---
    const skillTabs = document.querySelectorAll('.skills-tab');
    const skillCards = document.querySelectorAll('.skills-category-card');

    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            skillTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const category = tab.getAttribute('data-tab');

            skillCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- PROJECTS GRID FILTERING ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- SCROLL SPY & ACTIVE NAV LINKS ---
    const sections = document.querySelectorAll('section');
    const navLinksList = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // --- PROFILE README GENERATOR LOGIC ---
    const inputName = document.getElementById('readme-name');
    const inputTitle = document.getElementById('readme-title');
    const inputDesc = document.getElementById('readme-desc');
    const inputGithub = document.getElementById('readme-github');
    const inputSkills = document.getElementById('readme-skills');
    const inputTheme = document.getElementById('readme-theme');
    
    const codeBlock = document.getElementById('readme-code-block');
    const visualPreview = document.getElementById('readme-visual-preview');
    const copyBtn = document.getElementById('btn-copy-code');

    const readmeTabs = document.querySelectorAll('.readme-tab');
    const readmePanels = document.querySelectorAll('.readme-panel');

    readmeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            readmeTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const panelId = `panel-${tab.getAttribute('data-panel')}`;
            readmePanels.forEach(panel => {
                if (panel.id === panelId) {
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                }
            });
        });
    });

    function generateMarkdown(name, title, desc, github, skills, theme) {
        const skillsArray = skills.split(',').map(s => s.trim()).filter(s => s.length > 0);
        
        const badgesMarkdown = skillsArray.map(skill => {
            const cleanSkill = encodeURIComponent(skill);
            return `![${skill}](https://img.shields.io/badge/-${cleanSkill}-4f46e5?style=flat-square&logo=${cleanSkill.toLowerCase()}&logoColor=white)`;
        }).join(' ');

        return `# Hi there, I'm ${name} 👋

### ${title}

${desc}

---

## 🛠️ My Tech Stack

${badgesMarkdown}

---

## 🚀 Featured Projects

### 📱 [AutoSOS](https://github.com/isaiahpogi17/AUTOSOS)
An intelligent Android application developed for vehicle diagnostics. Features a custom pipeline integrating a YOLOv8 computer vision model for edge-device object recognition alongside an AI-assisted conversational agent to parse system error logs and guide users through technical resolutions.
* **Tech Stack**: Python, YOLOv8, Android Studio, AI Integration

### ⚙️ Delivery Manager Agent
An intelligent automation agent built to streamline and optimize software delivery tracking. Powered by Ollama AI as its core decision-making brain, it integrates seamlessly with Jira webhooks via n8n workflows to monitor ticket status, automating real-time chat updates, replies, and notifications on communication channels.
* **Tech Stack**: Ollama AI, Jira API, n8n, Workflow Automation

### 🌊 [HydroSent](https://github.com/isaiahpogi17/hydrosent)
A floating trash collector system engineered with ESP32 and Arduino microcontrollers. Integrates a custom YOLOv8 computer vision model to detect, track, and collect surface debris in bodies of water in real-time.
* **Tech Stack**: ESP32, Arduino, YOLOv8, Python, Hardware Interface

### 🤖 [Library Agentic System](https://github.com/isaiahpogi17/LAS)
A CLI-based multi-agent application built on Claude Code. Four specialized AI agents (Orchestrator, Semantic Librarian, Space Manager, Digital Resource Navigator, Maintenance & Inventory) collaborate through a shared SQLite database to handle library bookings, inventory overdue checks, and research resources queries.
* **Tech Stack**: Python 3.9+, Claude Code CLI, SQLite, AI Multi-Agents

---

## 📊 GitHub Analytics

Here's some statistics from my development activity:

<p align="left">
  <img src="https://github-readme-stats.vercel.app/api?username=${github}&show_icons=true&theme=${theme}&hide_border=true&bg_color=0d1117" alt="GitHub Stats" width="48%" />
  <img src="https://github-readme-streak-stats.herokuapp.com/?user=${github}&theme=${theme}&hide_border=true&background=0d1117" alt="GitHub Streak" width="48%" />
</p>

---

### 📫 Let's Connect!
- 💼 **LinkedIn**: [https://linkedin.com/in/${github}](https://linkedin.com/in/${github})
- ✉️ **Email**: alindada.isaiah17@gmail.com
- 🌐 **Portfolio**: [https://${github}.github.io](https://${github}.github.io)
`;
    }

    function updateReadmeCodeAndPreview() {
        if (!inputName || !codeBlock || !visualPreview) return;

        const name = inputName.value || 'Isaiah Vincent Alindada';
        const title = inputTitle.value || 'Software Engineer';
        const desc = inputDesc.value || '';
        const github = inputGithub.value || 'isaiahpogi17';
        const skills = inputSkills.value || '';
        const theme = inputTheme.value || 'tokyonight';

        const markdown = generateMarkdown(name, title, desc, github, skills, theme);
        codeBlock.textContent = markdown;

        const skillsArray = skills.split(',').map(s => s.trim()).filter(s => s.length > 0);
        const badgesHtml = skillsArray.map(skill => {
            return `<span class="project-tag" style="margin-right: 0.5rem; margin-bottom: 0.5rem; display: inline-block;">${skill}</span>`;
        }).join('');

        visualPreview.innerHTML = `
            <div class="preview-content">
                <h1>Hi there, I'm ${name} 👋</h1>
                <h3>${title}</h3>
                <p>${desc}</p>
                <hr style="border-color: var(--card-border); margin: 1.5rem 0;" />
                <h2>🛠️ My Tech Stack</h2>
                <div style="margin-bottom: 1.5rem;">${badgesHtml || '<em>Add core technologies above...</em>'}</div>
                <hr style="border-color: var(--card-border); margin: 1.5rem 0;" />
                <h2>🚀 Featured Projects</h2>
                <div style="margin-bottom: 1.5rem; display: flex; flex-direction: column; gap: 1rem;">
                    <div>
                        <h4 style="margin: 0; color: var(--color-primary);">📱 AutoSOS</h4>
                        <p style="margin: 0.25rem 0; font-size: 0.9rem; color: var(--text-secondary);">An intelligent Android application developed for vehicle diagnostics. Features a custom pipeline integrating a YOLOv8 computer vision model for edge-device object recognition alongside an AI-assisted conversational agent to parse system error logs.</p>
                    </div>
                    <div>
                        <h4 style="margin: 0; color: var(--color-primary);">⚙️ Delivery Manager Agent</h4>
                        <p style="margin: 0.25rem 0; font-size: 0.9rem; color: var(--text-secondary);">An intelligent automation agent powered by Ollama AI. Connected to Jira webhooks through n8n workflows to automate chat conversations, replies, and task tracking.</p>
                    </div>
                    <div>
                        <h4 style="margin: 0; color: var(--color-primary);">🌊 HydroSent</h4>
                        <p style="margin: 0.25rem 0; font-size: 0.9rem; color: var(--text-secondary);">A floating trash collector system engineered with ESP32 and Arduino microcontrollers. Integrates a custom YOLOv8 computer vision model to detect, track, and collect surface debris in real-time.</p>
                    </div>
                    <div>
                        <h4 style="margin: 0; color: var(--color-primary);">🤖 Library Agentic System</h4>
                        <p style="margin: 0.25rem 0; font-size: 0.9rem; color: var(--text-secondary);">A CLI-based multi-agent application built on Claude Code. Four specialized AI agents collaborate through a shared SQLite database to handle library bookings and inventory checks.</p>
                    </div>
                </div>
                <hr style="border-color: var(--card-border); margin: 1.5rem 0;" />
                <h2>📊 GitHub Analytics</h2>
                <p>Here's a simulation of your profile stats widgets:</p>
                <div style="display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 1rem;">
                    <div class="glass-card" style="padding: 1.5rem; flex: 1; min-width: 250px; border-color: var(--color-primary);">
                        <h4 style="margin-bottom: 1rem; color: var(--color-primary); font-family: var(--font-heading);">GitHub Profile Stats</h4>
                        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem;">
                            <span>⭐ Total Stars:</span> <span>84</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem;">
                            <span> commits (2026):</span> <span>456</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem;">
                            <span> PRs Merged:</span> <span>34</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                            <span> Issues Closed:</span> <span>12</span>
                        </div>
                    </div>
                    <div class="glass-card" style="padding: 1.5rem; flex: 1; min-width: 250px; border-color: var(--color-accent);">
                        <h4 style="margin-bottom: 1rem; color: var(--color-accent); font-family: var(--font-heading);">GitHub Streak Stats</h4>
                        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem;">
                            <span>🔥 Current Streak:</span> <span>18 days</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem;">
                            <span> Longest Streak:</span> <span>32 days</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                            <span> Total Contributions:</span> <span>450+</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    const inputs = [inputName, inputTitle, inputDesc, inputGithub, inputSkills, inputTheme];
    inputs.forEach(input => {
        if (input) {
            input.addEventListener('input', updateReadmeCodeAndPreview);
            input.addEventListener('change', updateReadmeCodeAndPreview);
        }
    });

    updateReadmeCodeAndPreview();

    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const codeText = codeBlock.textContent;
            navigator.clipboard.writeText(codeText).then(() => {
                const originalText = copyBtn.innerHTML;
                copyBtn.innerHTML = `<span>✓</span> Copied!`;
                copyBtn.style.color = '#10b981';
                copyBtn.style.borderColor = '#10b981';
                
                setTimeout(() => {
                    copyBtn.innerHTML = originalText;
                    copyBtn.style.color = '';
                    copyBtn.style.borderColor = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    }

    const contactForm = document.getElementById('contact-form-el');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            formStatus.className = 'form-status success';
            formStatus.textContent = 'Thank you! Your message has been sent successfully. (Mock Submission)';
            
            contactForm.reset();
            
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        });
    }

    // --- LIGHTBOX MODAL / CAROUSEL ---
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxImg1 = document.getElementById('lightbox-img-1');
    const lightboxImg2 = document.getElementById('lightbox-img-2');
    const lightboxImg3 = document.getElementById('lightbox-img-3');
    
    const autososTriggerBtn = document.getElementById('autosos-trigger-btn');
    const dmagentTriggerBtn = document.getElementById('dmagent-trigger-btn');
    
    const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
    const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
    const lightboxNextBtn = document.getElementById('lightbox-next-btn');
    const lightboxSlides = document.querySelectorAll('.lightbox-slide');
    const lightboxCounter = document.getElementById('lightbox-counter');
    let currentSlideIndex = 0;

    function showSlide(index) {
        lightboxSlides.forEach((slide, idx) => {
            if (idx === index) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
        lightboxCounter.textContent = `${index + 1} / ${lightboxSlides.length}`;
        currentSlideIndex = index;
    }

    if (autososTriggerBtn && lightboxModal) {
        autososTriggerBtn.addEventListener('click', () => {
            if (lightboxTitle) lightboxTitle.textContent = "AutoSOS App Layout Preview";
            if (lightboxImg1) {
                lightboxImg1.src = "autosos-ui-1.png";
                lightboxImg1.alt = "AutoSOS Mechanic Finder and Booking UI";
            }
            if (lightboxImg2) {
                lightboxImg2.src = "autosos-ui-2.png";
                lightboxImg2.alt = "AutoSOS Service request details and actions UI";
            }
            if (lightboxImg3) {
                lightboxImg3.src = "autosos-ui-3.png";
                lightboxImg3.alt = "AutoSOS Facial Recognition Payment verification UI";
            }
            lightboxModal.classList.add('open');
            showSlide(0);
        });
    }

    if (dmagentTriggerBtn && lightboxModal) {
        dmagentTriggerBtn.addEventListener('click', () => {
            if (lightboxTitle) lightboxTitle.textContent = "Delivery Manager Agent Preview";
            if (lightboxImg1) {
                lightboxImg1.src = "dmagent-ui-1.png";
                lightboxImg1.alt = "Delivery Manager Agent - Generated AI Insights Dashboard";
            }
            if (lightboxImg2) {
                lightboxImg2.src = "dmagent-ui-2.png";
                lightboxImg2.alt = "Delivery Manager Agent - Automated Slack/Teams chat insights and bar chart responses";
            }
            if (lightboxImg3) {
                lightboxImg3.src = "dmagent-ui-3.png";
                lightboxImg3.alt = "Delivery Manager Agent - Side-by-side committed vs delivered sprint story points chat response";
            }
            lightboxModal.classList.add('open');
            showSlide(0);
        });
    }

    if (lightboxCloseBtn && lightboxModal) {
        lightboxCloseBtn.addEventListener('click', () => {
            lightboxModal.classList.remove('open');
        });
        
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.classList.remove('open');
            }
        });
    }

    if (lightboxPrevBtn) {
        lightboxPrevBtn.addEventListener('click', () => {
            let nextIndex = currentSlideIndex - 1;
            if (nextIndex < 0) {
                nextIndex = lightboxSlides.length - 1;
            }
            showSlide(nextIndex);
        });
    }

    if (lightboxNextBtn) {
        lightboxNextBtn.addEventListener('click', () => {
            let nextIndex = (currentSlideIndex + 1) % lightboxSlides.length;
            showSlide(nextIndex);
        });
    }

    // --- VIDEO MODAL FOR HYDROSERT ---
    const videoModal = document.getElementById('video-modal');
    const hydrosentTriggerBtn = document.getElementById('hydrosent-trigger-btn');
    const videoCloseBtn = document.getElementById('video-close-btn');
    const demoVideoPlayer = document.getElementById('demo-video-player');

    if (hydrosentTriggerBtn && videoModal && demoVideoPlayer) {
        hydrosentTriggerBtn.addEventListener('click', () => {
            videoModal.classList.add('open');
            demoVideoPlayer.muted = true;
            demoVideoPlayer.volume = 0;
            demoVideoPlayer.play();
        });

        // Block any attempt to unmute or change volume
        demoVideoPlayer.addEventListener('volumechange', () => {
            if (!demoVideoPlayer.muted || demoVideoPlayer.volume !== 0) {
                demoVideoPlayer.muted = true;
                demoVideoPlayer.volume = 0;
            }
        });
    }

    if (videoCloseBtn && videoModal && demoVideoPlayer) {
        const closeVideo = () => {
            videoModal.classList.remove('open');
            demoVideoPlayer.pause();
            demoVideoPlayer.currentTime = 0;
        };

        videoCloseBtn.addEventListener('click', closeVideo);
        
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeVideo();
            }
        });
    }

});
