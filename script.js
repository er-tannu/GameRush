// GameRush - Main JavaScript

// Games data with embeddable URLs from public sources
const GAMES = [
    { id: 1, name: "Subway Surfers", description: "Endless runner through subway tracks. Dodge trains and collect coins!", url: "https://notan127.github.io/Subway-Surfers-JS/", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop", category: "action", rating: 4.8, trending: true, new: false, instructions: "Use arrow keys or swipe to dodge obstacles. Jump over trains, slide under barriers. Collect coins and power-ups. Don't get caught!" },
    { id: 3, name: "Traffic Rider", description: "Motorcycle racing through traffic. Feel the speed and avoid crashes!", url: "https://poki.com/en/g/traffic-rider", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop", category: "racing", rating: 4.6, trending: false, new: false, instructions: "Accelerate and brake to navigate traffic. Lean forward to go faster. Avoid collisions with vehicles." },
    { id: 4, name: "Moto X3M", description: "Stunt motorcycle game with crazy obstacles and physics.", url: "https://poki.com/en/g/moto-x3m", image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=400&h=300&fit=crop", category: "racing", rating: 4.7, trending: false, new: true, instructions: "Use arrow keys to control your bike. Lean forward/back for flips. Complete each level as fast as possible." },
    { id: 5, name: "Stickman Hook", description: "Swing through levels using your grappling hook. Physics-based fun!", url: "https://poki.com/en/g/stickman-hook", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop", category: "action", rating: 4.5, trending: false, new: false, instructions: "Click or tap to attach your hook. Swing from point to point. Reach the end of each level." },
    { id: 6, name: "Slope Game", description: "Roll down a 3D slope. Avoid falling into the void!", url: "https://poki.com/en/g/slope", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop", category: "arcade", rating: 4.4, trending: true, new: false, instructions: "Use A/D or arrow keys to steer. Stay on the slope. The ball speeds up over time!" },
    { id: 8, name: "Tetris", description: "Classic block-stacking puzzle. Clear lines and score points!", url: "https://tetris.com/play-tetris", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop", category: "puzzle", rating: 4.9, trending: false, new: false, instructions: "Rotate and move falling blocks. Complete horizontal lines to clear them. Don't let the stack reach the top!" },
    { id: 9, name: "Flappy Bird", description: "Tap to fly through the pipes. Simple yet challenging!", url: "https://flappybird.io/", image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop", category: "arcade", rating: 4.6, trending: false, new: false, instructions: "Click or tap to flap. Navigate through the gaps in the pipes. Don't hit anything!" },
    { id: 10, name: "Snake Game", description: "Classic snake. Eat food and grow longer. Don't hit yourself!", url: "https://playsnake.org/", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop", category: "arcade", rating: 4.7, trending: false, new: false, instructions: "Use arrow keys to move. Eat the food to grow. Don't run into walls or your own tail!" },
    { id: 11, name: "Crossy Road", description: "Endless hopper. Cross roads, rivers, and trains safely!", url: "https://poki.com/en/g/crossy-road", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop", category: "arcade", rating: 4.7, trending: false, new: false, instructions: "Tap or press to hop forward. Avoid cars, water, and trains. How far can you go?" },
    { id: 12, name: "Among Us Online", description: "Work together or betray. Find the impostor among the crew!", url: "https://poki.com/en/g/among-us", image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop", category: "multiplayer", rating: 4.8, trending: true, new: false, instructions: "Complete tasks if you're crewmate. Sabotage and eliminate if you're impostor. Vote out the impostor!" },
    { id: 14, name: "Tic Tac Toe", description: "Classic 3-in-a-row game. Play against AI or friend!", url: "https://playtictactoe.org/", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop", category: "strategy", rating: 4.3, trending: false, new: false, instructions: "Get three X's or O's in a row. Block your opponent. Simple strategy game!" },
    { id: 15, name: "Car Racing Game", description: "High-speed racing. Beat the clock and avoid traffic!", url: "https://poki.com/en/g/car-games", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop", category: "racing", rating: 4.5, trending: false, new: true, instructions: "Use arrow keys to steer. Avoid traffic and stay on the road. Reach the finish line!" },
    { id: 16, name: "Basketball Stars", description: "1-on-1 basketball. Dunk and win the game!", url: "https://poki.com/en/g/basketball-stars", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop", category: "arcade", rating: 4.6, trending: false, new: false, instructions: "Dribble, shoot, and dunk. Beat your opponent in 1-on-1. First to 11 wins!" },
    { id: 17, name: "Angry Birds", description: "Launch birds to destroy structures. Physics-based puzzle fun!", url: "https://poki.com/en/g/angry-birds", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop", category: "puzzle", rating: 4.7, trending: false, new: false, instructions: "Pull back and launch birds to destroy pigs and structures. Use different bird abilities wisely!" },
    { id: 18, name: "Fruit Ninja", description: "Slice flying fruits. Avoid bombs. Master the blade!", url: "https://poki.com/en/g/fruit-ninja", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop", category: "arcade", rating: 4.6, trending: false, new: false, instructions: "Slice fruits with your finger or mouse. Don't slice bombs! Build combos for bonus points." },
    { id: 19, name: "Hill Climb Racing", description: "Drive up impossible hills. Balance and reach the top!", url: "https://poki.com/en/g/hill-climb-racing", image: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=400&h=300&fit=crop", category: "racing", rating: 4.7, trending: false, new: false, instructions: "Accelerate and brake to climb hills. Don't flip over! Collect coins for upgrades." },
];

let currentCategory = "all";
let currentSearch = "";

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    renderGames();
    initSearch();
    initCategoryFilter();
    initModal();
    initScrollEffects();
    initMarquee();
});

function renderGames(games = GAMES) {
    const grid = document.getElementById("gamesGrid");
    const filtered = games.filter(g => 
        (currentCategory === "all" || g.category === currentCategory) &&
        (currentSearch === "" || g.name.toLowerCase().includes(currentSearch.toLowerCase()))
    );

    grid.innerHTML = filtered.map(game => `
        <div class="game-card rounded-xl bg-card-bg border border-purple-500/20 cursor-pointer group" data-game-id="${game.id}">
            <div class="relative aspect-video overflow-hidden rounded-t-xl">
                <img src="${game.image}" alt="${game.name}" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                     onerror="this.src='https://placehold.co/400x300/1a1a2e/a855f7?text=${encodeURIComponent(game.name)}'">
                <div class="play-btn rounded-t-xl">
                    <span>▶</span>
                </div>
                <div class="absolute top-2 right-2 flex gap-1">
                    ${game.trending ? '<span class="badge-trending font-semibold">🔥 Trending</span>' : ''}
                    ${game.new ? '<span class="badge-new font-semibold">✨ New</span>' : ''}
                </div>
                <div class="absolute bottom-2 left-2 flex star-rating">
                    ${renderStars(game.rating)}
                </div>
            </div>
            <div class="p-4">
                <h3 class="font-['Orbitron'] font-semibold text-lg mb-1 truncate">${game.name}</h3>
                <p class="text-gray-400 text-sm line-clamp-2 mb-3">${game.description}</p>
                <button class="w-full py-2 rounded-lg bg-gradient-to-r from-neon-purple to-neon-pink font-semibold hover:shadow-lg hover:shadow-neon-purple/30 transition-all play-game-btn" data-game-id="${game.id}">
                    Play Now
                </button>
            </div>
        </div>
    `).join("");

    // Attach click handlers using jQuery
    $(".game-card, .play-game-btn").off("click").on("click", function(e) {
        e.stopPropagation();
        const id = parseInt($(this).data("gameId") || $(this).closest(".game-card").data("gameId"));
        if (id) {
            const game = games.find(g => g.id === id);
            if (game) {
                console.log(game.name);
                alert("Thank you for selecting this games");
            }
        }
    });
}

function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let html = "";
    for (let i = 0; i < full; i++) html += "★";
    if (half) html += "½";
    const empty = 5 - Math.ceil(rating);
    for (let i = 0; i < empty; i++) html += "☆";
    return html;
}

function initSearch() {
    const searchInput = document.getElementById("gameSearch");
    searchInput.addEventListener("input", debounce((e) => {
        currentSearch = e.target.value.trim();
        renderGames();
    }, 300));
}

function initCategoryFilter() {
    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentCategory = btn.dataset.category;
            renderGames();
        });
    });
    document.querySelector('.category-btn[data-category="all"]')?.classList.add("active");
}

function initModal() {
    const modal = document.getElementById("gameModal");
    const iframe = document.getElementById("gameIframe");
    const closeBtn = document.getElementById("btnCloseModal");
    const fullscreenBtn = document.getElementById("btnFullscreen");
    const likeBtn = document.getElementById("btnLike");
    const shareBtn = document.getElementById("btnShare");
    const playNewTab = document.getElementById("playNewTab");

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

    fullscreenBtn.addEventListener("click", () => {
        const container = document.getElementById("gameIframeContainer");
        if (!document.fullscreenElement) {
            container?.requestFullscreen?.();
        } else {
            document.exitFullscreen?.();
        }
    });

    likeBtn.addEventListener("click", () => {
        likeBtn.classList.toggle("liked");
        likeBtn.innerHTML = likeBtn.classList.contains("liked") ? "❤️" : "🤍";
    });

    shareBtn.addEventListener("click", () => {
        if (navigator.share) {
            navigator.share({
                title: document.getElementById("modalGameTitle").textContent,
                url: window.location.href,
                text: "Check out this game on GameRush!"
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert("Link copied to clipboard!");
        }
    });

    playNewTab.addEventListener("click", (e) => e.stopPropagation());
}

function openGameModal(gameId) {
    const game = GAMES.find(g => g.id === gameId);
    if (!game) return;

    document.getElementById("modalGameTitle").textContent = game.name;
    document.getElementById("modalGameInstructions").textContent = game.instructions;
    document.getElementById("gameIframe").src = game.url;
    document.getElementById("playNewTab").href = game.url;

    const modal = document.getElementById("gameModal");
    modal.classList.add("show");
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    const modal = document.getElementById("gameModal");
    modal.classList.remove("show");
    modal.classList.add("hidden");
    document.getElementById("gameIframe").src = "";
    document.body.style.overflow = "";
}

function initScrollEffects() {
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) header.classList.add("scrolled");
        else header.classList.remove("scrolled");
    });
}

function debounce(fn, delay) {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn(...args), delay);
    };
}

// Register Service Worker for offline support
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(registration => {
                console.log('ServiceWorker registration successful with scope: ', registration.scope);
            })
            .catch(err => {
                console.log('ServiceWorker registration failed: ', err);
            });
    });
}

function initMarquee() {
    const $container = $('#gaming-marquee-container');
    const $content = $('#gaming-marquee-content');
    let isPaused = false;

    // Check if element exists
    if (!$container.length || !$content.length) return;

    function startMarquee() {
        const halfWidth = $content.width() / 2;
        
        function scroll() {
            if (isPaused) return;
            
            let currentLeft = parseFloat($content.css('left')) || -halfWidth;
            if (currentLeft >= 0) {
                currentLeft = -halfWidth;
                $content.css('left', currentLeft);
            }
            
            const distance = Math.abs(0 - currentLeft);
            const speed = 20; // 20ms per pixel
            const time = distance * speed;

            $content.animate({ left: 0 }, time, 'linear', function() {
                if (!isPaused) {
                    $content.css('left', -halfWidth);
                    scroll();
                }
            });
        }

        // Initialize position
        if(parseFloat($content.css('left')) === 0) {
            $content.css('left', -halfWidth);
        }
        scroll();
    }

    // Delay slight to ensure width is computed
    setTimeout(startMarquee, 100);

    // 2 & 3. Pause/Resume and 4. Glow effect on container hover
    $container.hover(
        function() {
            isPaused = true;
            $content.stop(); // Stop current animation
            $(this).css({
                'border-color': '#a855f7',
                'box-shadow': '0 0 25px rgba(168,85,247,0.8)',
                'transition': 'all 0.3s ease'
            });
        },
        function() {
            isPaused = false;
            startMarquee(); // Resume
            $(this).css({
                'border-color': 'rgba(168, 85, 247, 0.3)',
                'box-shadow': '0 0 15px rgba(168,85,247,0.2)'
            });
        }
    );

    // 5. Slight bounce / scale effect for skill items
    $('.skill-item').css('display', 'inline-block'); // Required for transform
    $('.skill-item').hover(
        function() {
            $(this).css({
                'transform': 'scale(1.15) translateY(-5px)',
                'text-shadow': '0 0 15px currentColor',
                'transition': 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            });
        },
        function() {
            $(this).css({
                'transform': 'scale(1) translateY(0)',
                'text-shadow': 'none'
            });
        }
    );

    // 6. Mobile responsive logic - adapt scrolling speed or container sizes
    $(window).on('resize', function() {
        if (!isPaused) {
            $content.stop();
            startMarquee();
        }
    });
}
