class FlappyBird {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvasWidth = this.canvas.width;
        this.canvasHeight = this.canvas.height;
        
        // Game state
        this.gameRunning = false;
        this.gameOver = false;
        this.score = 0;
        this.highScore = localStorage.getItem('flappyBirdHighScore') || 0;
        
        // Bird properties
        this.bird = {
            x: 80,
            y: this.canvasHeight / 2,
            width: 30,
            height: 30,
            velocity: 0,
            gravity: 0.5,
            jumpPower: -8,
            rotation: 0
        };
        
        // Pipe properties
        this.pipes = [];
        this.pipeWidth = 60;
        this.pipeGap = 150;
        this.pipeSpeed = 2;
        this.pipeSpawnRate = 150;
        this.pipeTimer = 0;
        
        // Background elements
        this.clouds = [];
        this.cloudTimer = 0;
        
        // Initialize
        this.init();
    }
    
    init() {
        this.updateHighScoreDisplay();
        this.setupEventListeners();
        this.generateInitialClouds();
        this.draw();
    }
    
    setupEventListeners() {
        // Mouse/Touch events
        this.canvas.addEventListener('click', () => this.jump());
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.jump();
        });
        
        // Keyboard events
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.jump();
            }
        });
        
        // Button events
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartGame());
    }
    
    startGame() {
        if (this.gameRunning) return;
        
        this.gameRunning = true;
        this.gameOver = false;
        this.score = 0;
        this.pipes = [];
        this.pipeTimer = 0;
        
        // Reset bird
        this.bird.y = this.canvasHeight / 2;
        this.bird.velocity = 0;
        this.bird.rotation = 0;
        
        // Hide start button, show restart button
        document.getElementById('startBtn').style.display = 'none';
        document.getElementById('restartBtn').style.display = 'inline-block';
        document.getElementById('gameOver').style.display = 'none';
        
        this.updateScoreDisplay();
        this.gameLoop();
    }
    
    restartGame() {
        this.startGame();
    }
    
    jump() {
        if (!this.gameRunning || this.gameOver) return;
        
        this.bird.velocity = this.bird.jumpPower;
        this.bird.rotation = -25;
    }
    
    update() {
        if (!this.gameRunning || this.gameOver) return;
        
        // Update bird
        this.bird.velocity += this.bird.gravity;
        this.bird.y += this.bird.velocity;
        this.bird.rotation = Math.min(90, this.bird.rotation + 3);
        
        // Check bird boundaries
        if (this.bird.y <= 0) {
            this.bird.y = 0;
            this.bird.velocity = 0;
        }
        if (this.bird.y + this.bird.height >= this.canvasHeight) {
            this.endGame();
            return;
        }
        
        // Update pipes
        this.updatePipes();
        
        // Update clouds
        this.updateClouds();
        
        // Check collisions
        this.checkCollisions();
    }
    
    updatePipes() {
        // Move pipes
        for (let i = this.pipes.length - 1; i >= 0; i--) {
            this.pipes[i].x -= this.pipeSpeed;
            
            // Remove pipes that are off screen
            if (this.pipes[i].x + this.pipeWidth < 0) {
                this.pipes.splice(i, 1);
            }
        }
        
        // Spawn new pipes
        this.pipeTimer++;
        if (this.pipeTimer >= this.pipeSpawnRate) {
            this.spawnPipe();
            this.pipeTimer = 0;
        }
    }
    
    spawnPipe() {
        const gapY = Math.random() * (this.canvasHeight - this.pipeGap - 100) + 50;
        
        this.pipes.push({
            x: this.canvasWidth,
            gapY: gapY,
            passed: false
        });
    }
    
    updateClouds() {
        // Move clouds
        for (let i = this.clouds.length - 1; i >= 0; i--) {
            this.clouds[i].x -= 0.5;
            
            // Remove clouds that are off screen
            if (this.clouds[i].x + this.clouds[i].width < 0) {
                this.clouds.splice(i, 1);
            }
        }
        
        // Spawn new clouds
        this.cloudTimer++;
        if (this.cloudTimer >= 200) {
            this.spawnCloud();
            this.cloudTimer = 0;
        }
    }
    
    spawnCloud() {
        const cloud = {
            x: this.canvasWidth + Math.random() * 100,
            y: Math.random() * (this.canvasHeight - 100),
            width: 60 + Math.random() * 40,
            height: 40 + Math.random() * 30,
            opacity: 0.3 + Math.random() * 0.4
        };
        this.clouds.push(cloud);
    }
    
    generateInitialClouds() {
        for (let i = 0; i < 5; i++) {
            this.spawnCloud();
            this.clouds[i].x = Math.random() * this.canvasWidth;
        }
    }
    
    checkCollisions() {
        // Check pipe collisions
        for (let pipe of this.pipes) {
            // Top pipe
            if (this.bird.x < pipe.x + this.pipeWidth &&
                this.bird.x + this.bird.width > pipe.x &&
                this.bird.y < pipe.gapY) {
                this.endGame();
                return;
            }
            
            // Bottom pipe
            if (this.bird.x < pipe.x + this.pipeWidth &&
                this.bird.x + this.bird.width > pipe.x &&
                this.bird.y + this.bird.height > pipe.gapY + this.pipeGap) {
                this.endGame();
                return;
            }
            
            // Score point when passing pipe
            if (!pipe.passed && this.bird.x > pipe.x + this.pipeWidth) {
                pipe.passed = true;
                this.score++;
                this.updateScoreDisplay();
            }
        }
    }
    
    endGame() {
        this.gameRunning = false;
        this.gameOver = true;
        
        // Update high score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('flappyBirdHighScore', this.highScore);
            this.updateHighScoreDisplay();
        }
        
        // Show game over screen
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('finalHighScore').textContent = this.highScore;
        document.getElementById('gameOver').style.display = 'block';
    }
    
    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
        
        // Draw background gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvasHeight);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#98FB98');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);
        
        // Draw clouds
        this.drawClouds();
        
        // Draw pipes
        this.drawPipes();
        
        // Draw bird
        this.drawBird();
        
        // Draw ground
        this.drawGround();
        
        // Draw UI elements
        if (this.gameRunning) {
            this.drawGameUI();
        }
    }
    
    drawClouds() {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        for (let cloud of this.clouds) {
            this.ctx.globalAlpha = cloud.opacity;
            this.ctx.fillRect(cloud.x, cloud.y, cloud.width, cloud.height);
        }
        this.ctx.globalAlpha = 1;
    }
    
    drawPipes() {
        this.ctx.fillStyle = '#2E8B57';
        for (let pipe of this.pipes) {
            // Top pipe
            this.ctx.fillRect(pipe.x, 0, this.pipeWidth, pipe.gapY);
            
            // Bottom pipe
            this.ctx.fillRect(pipe.x, pipe.gapY + this.pipeGap, this.pipeWidth, this.canvasHeight - pipe.gapY - this.pipeGap);
            
            // Pipe caps
            this.ctx.fillStyle = '#228B22';
            this.ctx.fillRect(pipe.x - 5, pipe.gapY - 20, this.pipeWidth + 10, 20);
            this.ctx.fillRect(pipe.x - 5, pipe.gapY + this.pipeGap, this.pipeWidth + 10, 20);
            this.ctx.fillStyle = '#2E8B57';
        }
    }
    
    drawBird() {
        this.ctx.save();
        this.ctx.translate(this.bird.x + this.bird.width / 2, this.bird.y + this.bird.height / 2);
        this.ctx.rotate(this.bird.rotation * Math.PI / 180);
        
        // Bird body
        this.ctx.fillStyle = '#FFD700';
        this.ctx.fillRect(-this.bird.width / 2, -this.bird.height / 2, this.bird.width, this.bird.height);
        
        // Bird wing
        this.ctx.fillStyle = '#FFA500';
        this.ctx.fillRect(-this.bird.width / 2 - 5, -this.bird.height / 2 + 5, 10, 15);
        
        // Bird eye
        this.ctx.fillStyle = '#000';
        this.ctx.beginPath();
        this.ctx.arc(this.bird.width / 2 - 8, -this.bird.height / 2 + 8, 3, 0, 2 * Math.PI);
        this.ctx.fill();
        
        // Bird beak
        this.ctx.fillStyle = '#FF4500';
        this.ctx.fillRect(this.bird.width / 2, -3, 8, 6);
        
        this.ctx.restore();
    }
    
    drawGround() {
        this.ctx.fillStyle = '#8FBC8F';
        this.ctx.fillRect(0, this.canvasHeight - 20, this.canvasWidth, 20);
        
        // Ground texture
        this.ctx.fillStyle = '#556B2F';
        for (let i = 0; i < this.canvasWidth; i += 30) {
            this.ctx.fillRect(i, this.canvasHeight - 20, 2, 20);
        }
    }
    
    drawGameUI() {
        // Score display on canvas
        this.ctx.fillStyle = '#000';
        this.ctx.font = 'bold 24px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`Score: ${this.score}`, this.canvasWidth / 2, 40);
    }
    
    updateScoreDisplay() {
        document.getElementById('score').textContent = this.score;
    }
    
    updateHighScoreDisplay() {
        document.getElementById('highScore').textContent = this.highScore;
    }
    
    gameLoop() {
        if (!this.gameRunning) return;
        
        this.update();
        this.draw();
        
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new FlappyBird();
});
