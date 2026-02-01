document.addEventListener('DOMContentLoaded', function() {
    

    const header = document.querySelector('header');
    

    let neonInterval = setInterval(() => {
        header.style.textShadow = 
            header.style.textShadow === '0 0 10px #ff0000, 0 0 20px #ff0000, 0 0 30px #ff0000' 
            ? '0 0 5px #ff0000, 0 0 10px #ff0000, 0 0 15px #ff0000' 
            : '0 0 10px #ff0000, 0 0 20px #ff0000, 0 0 30px #ff0000';
    }, 1000);

    const menuItems = document.querySelectorAll('nav > ul > li');
    
    menuItems.forEach(item => {

        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.2s ease';

        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        

        item.addEventListener('click', function(e) {

            if (this.querySelector('a')) {
                e.preventDefault();
            }
            

            const submenu = this.querySelector('.submenu');
            if (submenu) {
                submenu.classList.toggle('active');
                

                document.querySelectorAll('.submenu').forEach(otherSubmenu => {
                    if (otherSubmenu !== submenu) {
                        otherSubmenu.classList.remove('active');
                    }
                });
            }
        });
    });
    
   
    document.addEventListener('click', function(e) {
        if (!e.target.closest('nav')) {
            document.querySelectorAll('.submenu').forEach(submenu => {
                submenu.classList.remove('active');
            });
        }
    });
    

    function createStyleCounter() {
        const styleCounter = document.createElement('div');
        styleCounter.id = 'styleCounter';
        styleCounter.innerHTML = `
            <div class="style-display">
                <span class="style-label">STYLE:</span>
                <span class="style-rank">D</span>
                <div class="style-bar">
                    <div class="style-fill"></div>
                </div>
                <button id="resetStyle">Reset</button>
            </div>
        `;
        document.body.appendChild(styleCounter);
        

        const style = document.createElement('style');
        style.textContent = `
            #styleCounter {
                position: fixed;
                bottom: 100px;
                right: 20px;
                background: rgba(0, 0, 0, 0.8);
                border: 2px solid #ff0000;
                padding: 10px;
                border-radius: 5px;
                z-index: 1000;
                font-family: 'Courier New', monospace;
                color: white;
                min-width: 200px;
            }
            .style-display {
                display: flex;
                flex-direction: column;
                gap: 5px;
            }
            .style-label {
                font-weight: bold;
                color: #ff0000;
            }
            .style-rank {
                font-size: 24px;
                font-weight: bold;
                text-align: center;
                margin: 5px 0;
                color: #ff9900;
            }
            .style-bar {
                width: 100%;
                height: 10px;
                background: #333;
                border-radius: 5px;
                overflow: hidden;
                margin: 5px 0;
            }
            .style-fill {
                height: 100%;
                width: 10%;
                background: linear-gradient(90deg, #ff0000, #ff9900);
                transition: width 0.5s ease;
            }
            #resetStyle {
                background: #ff0000;
                color: white;
                border: none;
                padding: 5px;
                border-radius: 3px;
                cursor: pointer;
                font-family: inherit;
                transition: background 0.3s;
            }
            #resetStyle:hover {
                background: #cc0000;
            }
        `;
        document.head.appendChild(style);
        

        let stylePoints = 0;
        const ranks = ['D', 'C', 'B', 'A', 'S', 'SS', 'SSS'];
        const styleRankElement = styleCounter.querySelector('.style-rank');
        const styleFillElement = styleCounter.querySelector('.style-fill');
        const resetButton = styleCounter.querySelector('#resetStyle');
        
    
        document.querySelectorAll('img').forEach(img => {
            img.addEventListener('click', function() {
                if (stylePoints < 100) {
                    stylePoints += 10;
                    updateStyleDisplay();
                    playStyleSound();
                }
            });
            

            img.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.02)';
                this.style.transition = 'transform 0.3s ease';
            });
            
            img.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        });
        

        document.querySelectorAll('h2').forEach(title => {
            title.addEventListener('click', function() {
                if (stylePoints < 100) {
                    stylePoints += 5;
                    updateStyleDisplay();
                }
            });
        });
        
        function updateStyleDisplay() {

            stylePoints = Math.min(stylePoints, 100);
            

            styleFillElement.style.width = `${stylePoints}%`;
            

            let rankIndex = Math.floor(stylePoints / (100 / ranks.length));
            rankIndex = Math.min(rankIndex, ranks.length - 1);
            styleRankElement.textContent = ranks[rankIndex];
            

            const colors = {
                'D': '#666666',
                'C': '#0099ff',
                'B': '#00cc00',
                'A': '#ffff00',
                'S': '#ff9900',
                'SS': '#ff3300',
                'SSS': '#ff0000'
            };
            styleRankElement.style.color = colors[ranks[rankIndex]] || '#ff9900';
            

            if (ranks[rankIndex] === 'SSS') {
                styleRankElement.style.animation = 'sssGlow 0.5s infinite alternate';
                const sssStyle = document.createElement('style');
                sssStyle.textContent = `
                    @keyframes sssGlow {
                        0% { text-shadow: 0 0 5px #ff0000; }
                        100% { text-shadow: 0 0 20px #ff0000, 0 0 30px #ff0000; }
                    }
                `;
                document.head.appendChild(sssStyle);
            } else {
                styleRankElement.style.animation = '';
            }
        }
        

        resetButton.addEventListener('click', function() {
            stylePoints = 0;
            updateStyleDisplay();
            playResetSound();
        });
        

        updateStyleDisplay();
    }
    

    createStyleCounter();
    

    function createThemeToggle() {
        const themeToggle = document.createElement('button');
        themeToggle.id = 'themeToggle';
        themeToggle.innerHTML = 'Devil trigger';
        themeToggle.style.position = 'fixed';
        themeToggle.style.top = '20px';
        themeToggle.style.right = '20px';
        themeToggle.style.zIndex = '1000';
        themeToggle.style.padding = '10px';
        themeToggle.style.background = '#333';
        themeToggle.style.color = 'white';
        themeToggle.style.border = '2px solid #ff0000';
        themeToggle.style.borderRadius = '5px';
        themeToggle.style.cursor = 'pointer';
        themeToggle.style.fontFamily = "'Playwrite IN Guides', sans-serif";
        
        document.body.appendChild(themeToggle);
        
        let isDarkMode = true;
        
        themeToggle.addEventListener('click', function() {
            isDarkMode = !isDarkMode;
            
            if (isDarkMode) {
  
                document.body.style.backgroundColor = '#0a0a0a';
                document.body.style.color = '#e0e0e0';
                themeToggle.innerHTML = 'Devil trigger';
                themeToggle.style.background = '#333';
                themeToggle.style.color = 'white';
            } else {
    
                document.body.style.backgroundColor = '#f5f5f5';
                document.body.style.color = '#333';
                themeToggle.innerHTML = 'Human';
                themeToggle.style.background = '#e0e0e0';
                themeToggle.style.color = '#333';
            }
            

            localStorage.setItem('dmcTheme', isDarkMode ? 'dark' : 'light');
            playThemeSound();
        });
        

        const savedTheme = localStorage.getItem('dmcTheme');
        if (savedTheme === 'light') {
            isDarkMode = false;
            themeToggle.click(); 
        }
    }
    
    createThemeToggle();
    

    function createTimeline() {
        const timelineData = [
            { year: '2001', game: 'Devil May Cry', event: 'Birth' },
            { year: '2003', game: 'Devil May Cry 2', event: 'Dante s depression' },
            { year: '2005', game: 'Devil May Cry 3', event: 'Dante and Vergil origins' },
            { year: '2008', game: 'Devil May Cry 4', event: 'Nero' },
            { year: '2013', game: 'DmC: Devil May Cry', event: 'Reboot' },
            { year: '2019', game: 'Devil May Cry 5', event: 'Back to the source' }
        ];
        
        const timelineHTML = `
            <div class="timeline-section">
                <h3>Chronologie des jeux</h3>
                <div class="timeline">
                    ${timelineData.map(item => `
                        <div class="timeline-item" data-year="${item.year}">
                            <div class="timeline-year">${item.year}</div>
                            <div class="timeline-content">
                                <strong>${item.game}</strong>
                                <p>${item.event}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        

        const rightColumn = document.querySelector('.right');
        const timelineElement = document.createElement('div');
        timelineElement.innerHTML = timelineHTML;
        rightColumn.insertBefore(timelineElement, rightColumn.querySelector('#up'));
        

        const timelineStyle = document.createElement('style');
        timelineStyle.textContent = `
            .timeline-section {
                background: rgba(255, 0, 0, 0.1);
                padding: 15px;
                border-radius: 10px;
                margin: 20px 0;
                border: 1px solid #ff0000;
            }
            .timeline-section h3 {
                color: #ff9900;
                margin-bottom: 15px;
                text-align: center;
                font-family: 'Playwrite IN Guides', sans-serif;
            }
            .timeline {
                position: relative;
                padding-left: 30px;
            }
            .timeline:before {
                content: '';
                position: absolute;
                left: 15px;
                top: 0;
                bottom: 0;
                width: 2px;
                background: #ff0000;
            }
            .timeline-item {
                position: relative;
                margin-bottom: 20px;
                cursor: pointer;
                transition: transform 0.3s;
            }
            .timeline-item:hover {
                transform: translateX(5px);
            }
            .timeline-item:before {
                content: '';
                position: absolute;
                left: -23px;
                top: 5px;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: #ff9900;
                border: 2px solid #ff0000;
            }
            .timeline-year {
                font-weight: bold;
                color: #ff9900;
                margin-bottom: 5px;
            }
            .timeline-content {
                background: rgba(255, 255, 255, 0.05);
                padding: 10px;
                border-radius: 5px;
                border-left: 3px solid #ff9900;
            }
            .timeline-content strong {
                color: #ff6600;
            }
            .timeline-content p {
                margin: 5px 0 0;
                font-size: 0.9em;
            }
        `;
        document.head.appendChild(timelineStyle);
        

        document.querySelectorAll('.timeline-item').forEach(item => {
            item.addEventListener('click', function() {
                const year = this.getAttribute('data-year');
                alert(`Devil May Cry in ${year} !`);
                playClickSound();
            });
        });
    }
    
    createTimeline();

    
    const quotes = [
        "I should have been the one to fill your dark soul with light! - Dante",
        "Flock off, feather-face! - Dante",
        "Jackpot! - Dante & Vergil",
        "Now I'm motivated! - Vergil",
        "Foolishness, Dante. Foolishness. - Vergil",
        "Power... I need more power! - Vergil",
        "The only thing I'm guilty of is being too awesome! - Dante",
        "This party's getting crazy! - Dante",
        "Let's rock, baby! - Dante",
        "Smokin' Sick Style! - Game Announcer"
    ];
    
    function displayRandomQuote() {
        const quoteElement = document.createElement('div');
        quoteElement.id = 'randomQuote';
        quoteElement.innerHTML = `
            <div class="quote-box">
                <p class="quote-text"></p>
                <button id="newQuote">New quote</button>
            </div>
        `;
        
        document.querySelector('.right').appendChild(quoteElement);
        
        const quoteStyle = document.createElement('style');
        quoteStyle.textContent = `
            #randomQuote {
                margin: 20px 0;
            }
            .quote-box {
                background: rgba(255, 100, 0, 0.1);
                border: 2px solid #ff6600;
                border-radius: 10px;
                padding: 15px;
                text-align: center;
            }
            .quote-text {
                font-style: italic;
                color: #ff9900;
                min-height: 60px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-family: 'Playfair Display', serif;
            }
            #newQuote {
                background: #ff6600;
                color: white;
                border: none;
                padding: 8px 15px;
                border-radius: 5px;
                cursor: pointer;
                margin-top: 10px;
                font-family: 'Playwrite IN Guides', sans-serif;
                transition: background 0.3s;
            }
            #newQuote:hover {
                background: #cc5500;
            }
        `;
        document.head.appendChild(quoteStyle);
        
        const quoteText = quoteElement.querySelector('.quote-text');
        const newQuoteBtn = quoteElement.querySelector('#newQuote');
        
        function getRandomQuote() {
            const randomIndex = Math.floor(Math.random() * quotes.length);
            return quotes[randomIndex];
        }
        
        function updateQuote() {
            quoteText.textContent = getRandomQuote();
            playClickSound();
        }
        
        newQuoteBtn.addEventListener('click', updateQuote);
        
        updateQuote();
        

        setInterval(updateQuote, 30000);
    }
    
    displayRandomQuote();
    

    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const header = document.querySelector('header');
        
        // Header qui rétrécit en scrollant
        if (scrollTop > 100) {
            header.style.padding = '10px';
            header.style.fontSize = '1.5em';
        } else {
            header.style.padding = '20px';
            header.style.fontSize = '2em';
        }
        

        const images = document.querySelectorAll('img');
        images.forEach(img => {
            const speed = 0.5;
            const yPos = -(scrollTop * speed);
            img.style.transform = `translateY(${yPos}px) scale(1)`;
        });
        
        lastScrollTop = scrollTop;
    });
    

    setTimeout(() => {
        console.log("%c Welcome to the dmc world ", "background: #ff0000; color: white; font-size: 18px; padding: 10px; border: 2px solid #ff9900;");
        console.log("%c SSStylish! ", "background: linear-gradient(90deg, #ff0000, #ff9900); color: white; font-size: 24px; font-weight: bold; padding: 10px;");
    }, 1000);
 
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect width="100%" height="100%" fill="%23222"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23ff0000" font-family="Arial" font-size="20">Devil May Cry</text></svg>';
            this.alt = 'Image not availabe - Devil May Cry';
        });
    });
});