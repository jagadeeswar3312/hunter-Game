let grid = document.getElementById("grid");
let r_num = document.getElementById("random");
let bg_home = document.body;
let score = document.getElementById("score");
let Tscore = document.getElementById("top-score");

let current_score = 0;
let Top_score = 0;

if (localStorage.getItem('topScore') === null) {
    localStorage.setItem('topScore', 0);
}

// ✅ Load top score from localStorage on page load
Top_score = parseInt(localStorage.getItem('topScore') || "0");
Tscore.textContent = `Top-SCORE: ${Top_score}`;

const sound = new Audio("correct.wav");
const music = new Audio("bellaceao.mp3");

let run_count = 0;
const max_Count = 160;

function getUniqueRandomNumbers(min, max, count) {
    return _.shuffle(_.range(min, max + 1)).slice(0, count);
}


function getRandomGradient() {
    const h1 = Math.floor(Math.random() * 360);
    const h2 = Math.floor(Math.random() * 360);
    const h3 = Math.floor(Math.random() * 360);

    const gradient = `linear-gradient(to right, 
    hsl(${h1}, 70%, 60%), 
    hsl(${h2}, 70%, 60%), 
    hsl(${h3}, 70%, 60%))`;

    return gradient;
}


function get_random() {
    // 🌄 Change background

    document.body.style.background = getRandomGradient();

    bg_home.style.backgroundSize = 'cover';
    bg_home.style.transition = 'background-image 1s ease-in-out';

    // 🔢 Generate grid
    let nums = getUniqueRandomNumbers(99, 999, 100);
    grid.innerHTML = "";
    const top = r_num.textContent = nums[Math.floor(Math.random() * 100)];

    nums.forEach(num => {
        const gridItem = document.createElement("div");
        gridItem.classList.add('cell');
        gridItem.textContent = num;

        gridItem.addEventListener('click', () => {
            if (num === parseInt(top)) {
                current_score += 1;
                sound.play();
                score.textContent = `SCORE: ${current_score}`;

                if (current_score > Top_score) {
                    Top_score = current_score;
                    Tscore.textContent = `Top-SCORE: ${Top_score}`;
                    localStorage.setItem('topScore', Top_score);
                }
            } else {
                console.log("not ok");
            }
            get_random()
        });

        grid.appendChild(gridItem);
    });

    run_count += 6;
    console.log("Cycle:", run_count);
}

document.getElementById("start_button").addEventListener('click', () => {
    r_num.style.display = 'block';
    music.play();

    get_random(); // First call immediately

    const timer = setInterval(() => {
        if (run_count >= max_Count) {
            clearInterval(timer);
            music.pause();
            grid.innerHTML = '';
            r_num.textContent = '';
            r_num.style.display = 'none';

            // 🧊 Reset score display
            current_score = 0;
            score.textContent = 'SCORE: 0';

            // 🎯 Show only the start button
            document.getElementById("start_button").style.display = 'block';
            return;
        }
        get_random();
    }, 7000);

    document.getElementById("start_button").style.display = 'none';
});
