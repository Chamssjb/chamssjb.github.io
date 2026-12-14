/* Animated PS4 Dynamic Flow Wallpaper (Waves + Floating PlayStation Shapes) */
(function () {
    function initPs4Wallpaper() {
        var canvas = document.getElementById('ps4-wallpaper');
        if (!canvas || !canvas.getContext) return;
        var ctx = canvas.getContext('2d');

        var width = 0;
        var height = 0;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);

        function resize() {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resize();
        window.addEventListener('resize', resize);

        // Floating PlayStation shapes: triangle, circle, cross, square
        var shapeTypes = ['triangle', 'circle', 'cross', 'square'];
        var shapeColors = [
            'rgba(74, 222, 128, 0.24)',  // Triangle green
            'rgba(248, 113, 113, 0.24)', // Circle red
            'rgba(96, 165, 250, 0.28)',  // Cross blue
            'rgba(244, 114, 182, 0.24)'  // Square pink
        ];

        var shapes = [];
        var shapeCount = width < 640 ? 14 : 24;
        for (var i = 0; i < shapeCount; i++) {
            var typeIdx = i % 4;
            shapes.push({
                type: shapeTypes[typeIdx],
                color: shapeColors[typeIdx],
                x: Math.random() * width,
                y: Math.random() * height,
                size: 12 + Math.random() * 18,
                speedY: 0.22 + Math.random() * 0.45,
                driftX: (Math.random() - 0.5) * 0.25,
                rot: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.012
            });
        }

        // Subtle glowing particles
        var particles = [];
        var particleCount = width < 640 ? 22 : 42;
        for (var p = 0; p < particleCount; p++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: 1 + Math.random() * 2.2,
                vy: 0.15 + Math.random() * 0.35,
                alpha: 0.15 + Math.random() * 0.45
            });
        }

        var waves = [
            { amp: 46, freq: 0.0028, speed: 0.012, yOffset: 0.36, color: 'rgba(37, 99, 235, 0.20)', phase: 0 },
            { amp: 58, freq: 0.0022, speed: 0.009, yOffset: 0.52, color: 'rgba(14, 165, 233, 0.17)', phase: 1.8 },
            { amp: 40, freq: 0.0034, speed: 0.015, yOffset: 0.68, color: 'rgba(99, 102, 241, 0.15)', phase: 3.4 }
        ];

        function drawShape(s) {
            ctx.save();
            ctx.translate(s.x, s.y);
            ctx.rotate(s.rot);
            ctx.strokeStyle = s.color;
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            var r = s.size * 0.5;

            ctx.beginPath();
            if (s.type === 'circle') {
                ctx.arc(0, 0, r, 0, Math.PI * 2);
            } else if (s.type === 'square') {
                ctx.rect(-r, -r, s.size, s.size);
            } else if (s.type === 'triangle') {
                ctx.moveTo(0, -r);
                ctx.lineTo(r, r * 0.85);
                ctx.lineTo(-r, r * 0.85);
                ctx.closePath();
            } else if (s.type === 'cross') {
                ctx.moveTo(-r, -r);
                ctx.lineTo(r, r);
                ctx.moveTo(r, -r);
                ctx.lineTo(-r, r);
            }
            ctx.stroke();
            ctx.restore();
        }

        var t = 0;
        function render() {
            if (document.hidden) {
                requestAnimationFrame(render);
                return;
            }
            t += 1;

            // Deep PlayStation midnight gradient backdrop
            var bg = ctx.createLinearGradient(0, 0, width, height);
            bg.addColorStop(0, '#040b1c');
            bg.addColorStop(0.45, '#081b44');
            bg.addColorStop(1, '#030816');
            ctx.fillStyle = bg;
            ctx.fillRect(0, 0, width, height);

            // Soft central PlayStation blue aura
            var aura = ctx.createRadialGradient(width * 0.5, height * 0.35, 10, width * 0.5, height * 0.35, Math.max(width, height) * 0.55);
            aura.addColorStop(0, 'rgba(37, 99, 235, 0.28)');
            aura.addColorStop(0.55, 'rgba(14, 165, 233, 0.08)');
            aura.addColorStop(1, 'rgba(4, 11, 28, 0)');
            ctx.fillStyle = aura;
            ctx.fillRect(0, 0, width, height);

            // Flowing PS4 silk waves
            for (var w = 0; w < waves.length; w++) {
                var wave = waves[w];
                ctx.beginPath();
                var baseY = height * wave.yOffset;
                ctx.moveTo(0, height);
                for (var x = 0; x <= width + 24; x += 24) {
                    var y = baseY +
                        Math.sin(x * wave.freq + t * wave.speed + wave.phase) * wave.amp +
                        Math.cos(x * wave.freq * 0.5 - t * wave.speed * 0.7) * (wave.amp * 0.45);
                    ctx.lineTo(x, y);
                }
                ctx.lineTo(width, height);
                ctx.closePath();
                ctx.fillStyle = wave.color;
                ctx.fill();
            }

            // Glowing particles
            for (var j = 0; j < particles.length; j++) {
                var pt = particles[j];
                pt.y -= pt.vy;
                if (pt.y < -6) {
                    pt.y = height + 6;
                    pt.x = Math.random() * width;
                }
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(147, 197, 253, ' + pt.alpha + ')';
                ctx.fill();
            }

            // Floating PlayStation shapes
            for (var k = 0; k < shapes.length; k++) {
                var sh = shapes[k];
                sh.y -= sh.speedY;
                sh.x += sh.driftX;
                sh.rot += sh.rotSpeed;
                if (sh.y < -30) {
                    sh.y = height + 30;
                    sh.x = Math.random() * width;
                }
                if (sh.x < -30) sh.x = width + 30;
                if (sh.x > width + 30) sh.x = -30;
                drawShape(sh);
            }

            requestAnimationFrame(render);
        }

        requestAnimationFrame(render);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPs4Wallpaper);
    } else {
        initPs4Wallpaper();
    }
})();
