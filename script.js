document.addEventListener("DOMContentLoaded", function () {
    // Global mouse coordinates for particles and card spots
    let globalMouseX = -1000;
    let globalMouseY = -1000;

    window.addEventListener('mousemove', (e) => {
        globalMouseX = e.clientX;
        globalMouseY = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        globalMouseX = -1000;
        globalMouseY = -1000;
    });

    // Percentage Loader counter
    const loader = document.getElementById('loader');
    const loaderPercent = document.getElementById('loader-percent');
    
    if (loader && loaderPercent) {
        let percent = 0;
        const interval = setInterval(() => {
            percent += Math.floor(Math.random() * 12) + 8;
            if (percent >= 100) {
                percent = 100;
                clearInterval(interval);
                
                // Hide loader once 100% is reached
                setTimeout(() => {
                    loader.style.opacity = '0';
                    document.body.classList.add('loaded');
                    setTimeout(() => {
                        loader.style.display = 'none';
                    }, 500);
                }, 150);
            }
            loaderPercent.textContent = `${percent}%`;
        }, 60);
    } else if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            document.body.classList.add('loaded');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 800);
    }

    // Initialize AOS Animation
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });

    // Reveal extra motion on scroll
    const revealElements = document.querySelectorAll('.animate-on-scroll');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach((element) => revealObserver.observe(element));

    // Section headings SVG underline dynamic injection & observer
    const headings = document.querySelectorAll('.section-heading-anim');
    headings.forEach(heading => {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'heading-underline-svg');
        svg.setAttribute('viewBox', '0 0 200 10');
        svg.setAttribute('preserveAspectRatio', 'none');
        
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M 2 5 Q 50 1, 100 5 T 198 5');
        svg.appendChild(path);
        
        heading.parentNode.insertBefore(svg, heading.nextSibling);
        heading.style.position = 'relative';
        heading.style.display = 'inline-block';
    });

    const headingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('underline-visible');
                headingObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.25 });

    headings.forEach(heading => headingObserver.observe(heading));

    // Scroll progress bar indicator
    const scrollProgressBar = document.getElementById('scroll-progress-bar');

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        // Calculate scroll progress percentage
        if (scrollProgressBar) {
            const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = height > 0 ? (windowScroll / height) * 100 : 0;
            scrollProgressBar.style.width = scrolled + '%';
        }

        if (window.scrollY > 50) {
            navbar.style.setProperty('background', 'var(--nav-bg-scroll)', 'important');
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.setProperty('background', 'var(--nav-bg)', 'important');
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
        }
    });

    // Theme Toggle Logic with Morphing & Smooth Transition Timing
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        const themeIcon = themeToggleBtn.querySelector('i');
        
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }

        themeToggleBtn.addEventListener('click', () => {
            // Apply global temporary transition speeds
            document.documentElement.classList.add('theme-transitioning');
            themeToggleBtn.classList.add('theme-toggle-click');
            
            const currentTheme = document.documentElement.getAttribute('data-theme');
            let newTheme = 'light';
            
            // Stagger morphing and scaling of sun/moon icon
            setTimeout(() => {
                if (currentTheme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'light');
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                    if (typeof pushFloatingToast === 'function') {
                        pushFloatingToast("Light theme activated. Energy saving mesh disabled.");
                    }
                } else {
                    newTheme = 'dark';
                    document.documentElement.setAttribute('data-theme', 'dark');
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                    if (typeof pushFloatingToast === 'function') {
                        pushFloatingToast("Dark theme activated. Premium neon highlights initialized.");
                    }
                }
                localStorage.setItem('theme', newTheme);
            }, 250);

            // Cleanup classes after transition window expires
            setTimeout(() => {
                document.documentElement.classList.remove('theme-transitioning');
                themeToggleBtn.classList.remove('theme-toggle-click');
            }, 750);
        });
    }

    // Counter Animation using Intersection Observer
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    const animateCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                const updateCount = () => {
                    const count = +counter.innerText;
                    const inc = target / speed;
                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    };

    const counterObserver = new IntersectionObserver(animateCounters, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // Chart.js Implementations
    
    // Global Chart Settings
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#64748B';
    Chart.defaults.animation = {
        duration: 1600,
        easing: 'easeOutQuart'
    };

    // 1. Line Chart (Shipment Volume) - Kept in variable for metrics filtering
    const ctxLine = document.getElementById('lineChart');
    let lineChartInstance;
    if (ctxLine) {
        const lineContext = ctxLine.getContext('2d');
        const lineGradient = lineContext.createLinearGradient(0, 0, 0, 300);
        lineGradient.addColorStop(0, 'rgba(0, 212, 255, 0.42)');
        lineGradient.addColorStop(1, 'rgba(0, 212, 255, 0.04)');

        lineChartInstance = new Chart(lineContext, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [{
                    label: 'Shipments',
                    data: [1200, 1900, 1500, 2200, 1800, 2800, 2400],
                    borderColor: '#00D4FF',
                    backgroundColor: lineGradient,
                    borderWidth: 3,
                    tension: 0.45,
                    fill: true,
                    pointBackgroundColor: '#0B132B',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 7,
                    pointHoverBorderWidth: 3,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(11, 19, 43, 0.96)',
                        titleColor: '#ffffff',
                        bodyColor: '#cbd5e1',
                        padding: 12,
                        cornerRadius: 12,
                        displayColors: false
                    }
                },
                animation: {
                    duration: 1600,
                    easing: 'easeOutQuart'
                },
                elements: {
                    line: {
                        borderJoinStyle: 'round'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { borderDash: [5, 5], color: 'rgba(226, 232, 240, 0.15)' },
                        ticks: {
                            color: '#64748B',
                            callback: (value) => value >= 1000 ? `${value / 1000}k` : value
                        }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#64748B' }
                    }
                }
            }
        });
    }

    // 2. Doughnut Chart (Delivery Status)
    const ctxDoughnut = document.getElementById('doughnutChart');
    if (ctxDoughnut) {
        const doughnutContext = ctxDoughnut.getContext('2d');
        const deliveryCenterLabel = {
            id: 'deliveryCenterLabel',
            afterDraw(chart) {
                const { ctx, chartArea } = chart;
                if (!chartArea) return;

                const delivered = chart.data.datasets[0].data[0];
                ctx.save();
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = '#0B132B';
                ctx.font = '700 28px Inter, sans-serif';
                ctx.fillText(`${delivered}%`, chartArea.left + chartArea.width / 2, chartArea.top + chartArea.height / 2 - 8);
                ctx.fillStyle = '#64748B';
                ctx.font = '600 12px Inter, sans-serif';
                ctx.fillText('Delivered', chartArea.left + chartArea.width / 2, chartArea.top + chartArea.height / 2 + 16);
                ctx.restore();
            }
        };

        new Chart(doughnutContext, {
            type: 'doughnut',
            plugins: [deliveryCenterLabel],
            data: {
                labels: ['Delivered', 'In Transit', 'Pending'],
                datasets: [{
                    data: [65, 25, 10],
                    backgroundColor: [
                        '#6FFFE9', // Mint Cyan
                        '#00D4FF', // Electric Cyan
                        '#FFB703'  // Amber
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '74%',
                animation: {
                    animateRotate: true,
                    animateScale: true,
                    duration: 1600,
                    easing: 'easeOutQuart'
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            boxWidth: 12,
                            usePointStyle: true,
                            color: '#64748B',
                            padding: 18
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(11, 19, 43, 0.96)',
                        titleColor: '#ffffff',
                        bodyColor: '#cbd5e1',
                        padding: 12,
                        cornerRadius: 12,
                        displayColors: true
                    }
                },
                hover: {
                    mode: 'nearest'
                }
            }
        });
    }

    // 3. Bar Chart (Top Regions)
    const ctxBar = document.getElementById('barChart');
    if (ctxBar) {
        const barContext = ctxBar.getContext('2d');
        const barGradient = barContext.createLinearGradient(0, 0, 0, 220);
        barGradient.addColorStop(0, 'rgba(129, 140, 248, 1)');
        barGradient.addColorStop(1, 'rgba(0, 212, 255, 0.8)');

        new Chart(barContext, {
            type: 'bar',
            data: {
                labels: ['NA', 'EU', 'APAC', 'LATAM'],
                datasets: [{
                    label: 'Volume',
                    data: [4500, 3200, 2800, 1500],
                    backgroundColor: barGradient,
                    borderRadius: 10,
                    borderSkipped: false,
                    barThickness: 22,
                    maxBarThickness: 28
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1600,
                    easing: 'easeOutQuart'
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(11, 19, 43, 0.96)',
                        titleColor: '#ffffff',
                        bodyColor: '#cbd5e1',
                        padding: 12,
                        cornerRadius: 12,
                        displayColors: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(148, 163, 184, 0.14)', borderDash: [4, 4] },
                        ticks: {
                            color: '#64748B'
                        }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#64748B' }
                    }
                }
            }
        });
    }

    // --- PREMIUM INTERACTIVE ENHANCEMENTS CODE ---

    // Helper: re-bind cursor hover states for dynamically added elements
    const addCursorHover = () => {}; // no-op — cursor removed

    // 2. Custom Canvas Particle Network (Supply Chain nodes & connections)
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        
        let prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        });

        // Initialize particles (nodes)
        const nodes = [];
        const isMobile = width < 768;
        const numNodes = isMobile ? 14 : Math.min(45, Math.floor((width * height) / 28000) + 12);
        
        for (let i = 0; i < numNodes; i++) {
            nodes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.42,
                vy: (Math.random() - 0.5) * 0.42,
                radius: Math.random() * 2 + 1.5,
                phase: Math.random() * Math.PI * 2,
                speedMultiplier: Math.random() * 0.5 + 0.75
            });
        }

        // Initialize floating geometric / glass shapes
        const shapes = [];
        const numShapes = isMobile ? 3 : 7;
        for (let i = 0; i < numShapes; i++) {
            shapes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.16,
                vy: (Math.random() - 0.5) * 0.16,
                size: Math.random() * 32 + 20,
                type: ['square', 'hexagon', 'triangle'][i % 3],
                angle: Math.random() * Math.PI * 2,
                vr: (Math.random() - 0.5) * 0.006,
                opacity: Math.random() * 0.35 + 0.12
            });
        }

        // Background aurora color blobs (floating gradients)
        const blobs = [
            { x: width * 0.25, y: height * 0.3, vx: 0.12, vy: 0.14, radius: 260, colorDark: 'rgba(0, 212, 255, 0.13)', colorLight: 'rgba(15, 23, 42, 0.035)' },
            { x: width * 0.75, y: height * 0.4, vx: -0.09, vy: 0.16, radius: 310, colorDark: 'rgba(129, 140, 248, 0.11)', colorLight: 'rgba(71, 85, 105, 0.02)' },
            { x: width * 0.5, y: height * 0.8, vx: 0.13, vy: -0.1, radius: 290, colorDark: 'rgba(168, 85, 247, 0.09)', colorLight: 'rgba(15, 23, 42, 0.025)' }
        ];

        // Morphing Interactive Blob
        const interactiveBlob = {
            x: width * 0.75,
            y: height * 0.35,
            targetX: width * 0.75,
            targetY: height * 0.35,
            radius: 120,
            baseRadius: 120,
            points: []
        };
        const numBlobPoints = 8;
        for (let i = 0; i < numBlobPoints; i++) {
            interactiveBlob.points.push({
                angle: (i / numBlobPoints) * Math.PI * 2,
                offsetSpeed: 0.0015 + Math.random() * 0.002,
                phase: Math.random() * Math.PI * 2
            });
        }

        // Draw geometric shape helper
        function drawShape(ctx, shape, isDark, scrollOffset) {
            ctx.save();
            // Apply scroll parallax to shapes
            let shapeVisualY = (shape.y - scrollOffset * 0.5) % height;
            if (shapeVisualY < 0) shapeVisualY += height;

            ctx.translate(shape.x, shapeVisualY);
            ctx.rotate(shape.angle);
            
            if (isDark) {
                ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
                ctx.strokeStyle = `rgba(0, 212, 255, ${shape.opacity * 0.55})`;
                ctx.shadowColor = 'rgba(0, 212, 255, 0.18)';
                ctx.shadowBlur = 8;
            } else {
                ctx.fillStyle = 'rgba(15, 23, 42, 0.012)';
                ctx.strokeStyle = `rgba(15, 23, 42, ${shape.opacity * 0.22})`;
                ctx.shadowBlur = 0;
            }
            ctx.lineWidth = 1;

            ctx.beginPath();
            if (shape.type === 'square') {
                ctx.rect(-shape.size / 2, -shape.size / 2, shape.size, shape.size);
            } else if (shape.type === 'hexagon') {
                for (let side = 0; side < 6; side++) {
                    const angle = (side * Math.PI) / 3;
                    const sx = (shape.size / 2) * Math.cos(angle);
                    const sy = (shape.size / 2) * Math.sin(angle);
                    if (side === 0) ctx.moveTo(sx, sy);
                    else ctx.lineTo(sx, sy);
                }
                ctx.closePath();
            } else if (shape.type === 'triangle') {
                for (let side = 0; side < 3; side++) {
                    const angle = (side * 2 * Math.PI) / 3 - Math.PI / 2;
                    const sx = (shape.size / 2) * Math.cos(angle);
                    const sy = (shape.size / 2) * Math.sin(angle);
                    if (side === 0) ctx.moveTo(sx, sy);
                    else ctx.lineTo(sx, sy);
                }
                ctx.closePath();
            }
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }

        let lastTime = 0;
        function drawParticles(time = 0) {
            // Check prefers-reduced-motion dynamically
            if (prefersReducedMotion) {
                const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
                ctx.clearRect(0, 0, width, height);
                const bgGradient = ctx.createLinearGradient(0, 0, width, height);
                bgGradient.addColorStop(0, isDark ? '#040818' : '#F8FAFC');
                bgGradient.addColorStop(1, isDark ? '#050a1d' : '#FFFFFF');
                ctx.fillStyle = bgGradient;
                ctx.fillRect(0, 0, width, height);
                
                // Static decorative background blob
                ctx.fillStyle = isDark ? 'rgba(0, 212, 255, 0.04)' : 'rgba(15, 23, 42, 0.015)';
                ctx.beginPath();
                ctx.arc(width * 0.8, height * 0.25, 380, 0, Math.PI * 2);
                ctx.fill();
                
                setTimeout(() => requestAnimationFrame(drawParticles), 1000);
                return;
            }

            const deltaTime = time - lastTime;
            lastTime = time;

            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const scrollOffset = window.scrollY;
            
            // Fading trail effect for dark mode vs clean refresh for light mode
            if (isDark) {
                ctx.fillStyle = 'rgba(11, 17, 32, 0.22)';
                ctx.fillRect(0, 0, width, height);
            } else {
                ctx.clearRect(0, 0, width, height);
                const baseGradient = ctx.createLinearGradient(0, 0, width, height);
                baseGradient.addColorStop(0, 'rgba(248, 250, 252, 0.98)');
                baseGradient.addColorStop(0.5, 'rgba(241, 245, 255, 0.96)');
                baseGradient.addColorStop(1, 'rgba(255, 255, 255, 0.98)');
                ctx.fillStyle = baseGradient;
                ctx.fillRect(0, 0, width, height);
            }

            // Draw Aurora/Glow Blobs
            ctx.save();
            ctx.globalCompositeOperation = isDark ? 'screen' : 'source-over';
            blobs.forEach((blob, index) => {
                blob.x += blob.vx;
                blob.y += blob.vy;
                
                if (blob.x < -blob.radius || blob.x > width + blob.radius) blob.vx *= -1;
                if (blob.y < -blob.radius || blob.y > height + blob.radius) blob.vy *= -1;

                // Apply scroll parallax to background aurora blobs
                let visualBlobY = (blob.y - scrollOffset * 0.3) % height;
                if (visualBlobY < 0) visualBlobY += height;

                const glow = ctx.createRadialGradient(blob.x, visualBlobY, 0, blob.x, visualBlobY, blob.radius);
                glow.addColorStop(0, isDark ? blob.colorDark : blob.colorLight);
                glow.addColorStop(0.65, isDark ? 'rgba(0,0,0,0)' : 'rgba(255,255,255,0)');
                ctx.beginPath();
                ctx.arc(blob.x, visualBlobY, blob.radius, 0, Math.PI * 2);
                ctx.fillStyle = glow;
                ctx.fill();
                
                // Draw animated gradient line waves (horizontal wavy lines in hero and sections)
                const waveOffset = (time / 2000) + index * 1.5;
                ctx.beginPath();
                let waveVisualBaseY = height * (0.24 + index * 0.22) - scrollOffset * 0.25;
                ctx.moveTo(-80, waveVisualBaseY);
                for (let x = -80; x <= width + 80; x += 40) {
                    const y = waveVisualBaseY + Math.sin((x + waveOffset * 70) / 130) * (18 + index * 6) + Math.cos((x + waveOffset * 50) / 210) * 12;
                    ctx.lineTo(x, y);
                }
                ctx.strokeStyle = isDark ? `rgba(0, 212, 255, ${0.045 + index * 0.02})` : `rgba(15, 23, 42, ${0.02 + index * 0.015})`;
                ctx.lineWidth = 1.3;
                ctx.stroke();
            });
            ctx.restore();

            // Draw subtle grids (Dark mode only) - scrolling parallax link
            if (isDark) {
                ctx.save();
                ctx.strokeStyle = 'rgba(99, 102, 241, 0.025)';
                ctx.lineWidth = 1;
                const gridSize = 90;
                const gridOffsetX = (time * 0.018) % gridSize;
                const gridOffsetY = (time * 0.018 - scrollOffset * 0.15) % gridSize;
                for (let x = gridOffsetX; x < width; x += gridSize) {
                    ctx.beginPath();
                    ctx.moveTo(x, 0);
                    ctx.lineTo(x, height);
                    ctx.stroke();
                }
                for (let y = gridOffsetY; y < height; y += gridSize) {
                    ctx.beginPath();
                    ctx.moveTo(0, y);
                    ctx.lineTo(width, y);
                    ctx.stroke();
                }
                ctx.restore();
            }

            // Draw floating shapes with scroll offset
            shapes.forEach(shape => {
                shape.x += shape.vx;
                shape.y += shape.vy;
                shape.angle += shape.vr;

                if (shape.x < -shape.size || shape.x > width + shape.size) shape.vx *= -1;
                if (shape.y < -shape.size || shape.y > height + shape.size) shape.vy *= -1;

                drawShape(ctx, shape, isDark, scrollOffset);
            });

            // Draw Interactive Morphing Blob (smooth easing cursor follow)
            if (globalMouseX > 0 && globalMouseY > 0) {
                interactiveBlob.targetX = globalMouseX;
                interactiveBlob.targetY = globalMouseY;
            } else {
                // Drifts back to custom placement
                interactiveBlob.targetX = width * 0.75 + Math.sin(time * 0.0005) * 60;
                interactiveBlob.targetY = height * 0.35 + Math.cos(time * 0.0004) * 45;
            }
            interactiveBlob.x += (interactiveBlob.targetX - interactiveBlob.x) * 0.06;
            interactiveBlob.y += (interactiveBlob.targetY - interactiveBlob.y) * 0.06;

            // Apply scroll parallax to visual draw position of interactive blob
            const visualBlobY = interactiveBlob.y - scrollOffset * 0.18;

            ctx.save();
            ctx.beginPath();
            const coords = interactiveBlob.points.map(pt => {
                const rad = interactiveBlob.baseRadius + Math.sin(time * pt.offsetSpeed + pt.phase) * 16;
                return {
                    x: interactiveBlob.x + Math.cos(pt.angle) * rad,
                    y: visualBlobY + Math.sin(pt.angle) * rad
                };
            });
            ctx.moveTo((coords[0].x + coords[numBlobPoints - 1].x) / 2, (coords[0].y + coords[numBlobPoints - 1].y) / 2);
            for (let i = 0; i < numBlobPoints; i++) {
                const nextIdx = (i + 1) % numBlobPoints;
                const xc = (coords[i].x + coords[nextIdx].x) / 2;
                const yc = (coords[i].y + coords[nextIdx].y) / 2;
                ctx.quadraticCurveTo(coords[i].x, coords[i].y, xc, yc);
            }
            ctx.closePath();

            const blobRadiusGlow = interactiveBlob.baseRadius + 22;
            if (isDark) {
                const grad = ctx.createRadialGradient(interactiveBlob.x, visualBlobY, 0, interactiveBlob.x, visualBlobY, blobRadiusGlow);
                grad.addColorStop(0, 'rgba(0, 212, 255, 0.09)');
                grad.addColorStop(0.5, 'rgba(129, 140, 248, 0.04)');
                grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = grad;
                ctx.fill();
                ctx.strokeStyle = 'rgba(0, 212, 255, 0.12)';
                ctx.lineWidth = 1.5;
                ctx.stroke();
            } else {
                const grad = ctx.createRadialGradient(interactiveBlob.x, visualBlobY, 0, interactiveBlob.x, visualBlobY, blobRadiusGlow);
                grad.addColorStop(0, 'rgba(15, 23, 42, 0.025)');
                grad.addColorStop(0.65, 'rgba(71, 85, 105, 0.006)');
                grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = grad;
                ctx.fill();
                ctx.strokeStyle = 'rgba(15, 23, 42, 0.05)';
                ctx.lineWidth = 1;
                ctx.stroke();
            }
            ctx.restore();

            // Draw Constellation Lines & Connections (with scroll parallax applied to drawing coordinates)
            const nodeColor = isDark ? 'rgba(0, 212, 255, 0.55)' : 'rgba(15, 23, 42, 0.28)';
            const lineColor = isDark ? 'rgba(0, 212, 255, 0.07)' : 'rgba(15, 23, 42, 0.05)';
            
            ctx.save();
            ctx.beginPath();
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1;
            
            for (let i = 0; i < nodes.length; i++) {
                // Determine scrolling coordinate wrap
                let visualY1 = (nodes[i].y - scrollOffset * 0.25) % height;
                if (visualY1 < 0) visualY1 += height;

                for (let j = i + 1; j < nodes.length; j++) {
                    let visualY2 = (nodes[j].y - scrollOffset * 0.25) % height;
                    if (visualY2 < 0) visualY2 += height;

                    const dist = Math.hypot(nodes[i].x - nodes[j].x, visualY1 - visualY2);
                    if (dist < 180) {
                        ctx.moveTo(nodes[i].x, visualY1);
                        ctx.lineTo(nodes[j].x, visualY2);
                        
                        // Sparks traveling along connection paths (Light Mode)
                        if (!isDark && Math.random() > 0.993) {
                            ctx.save();
                            const pct = (Math.sin(time / 450) * 0.5 + 0.5);
                            const sparkX = nodes[i].x + (nodes[j].x - nodes[i].x) * pct;
                            const sparkY = visualY1 + (visualY2 - visualY1) * pct;
                            ctx.fillStyle = 'rgba(15, 23, 42, 0.4)';
                            ctx.beginPath();
                            ctx.arc(sparkX, sparkY, 2, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.restore();
                        }
                    }
                }

                // Interactive connection links to mouse coordinate
                if (globalMouseX > 0 && globalMouseY > 0) {
                    const mDist = Math.hypot(nodes[i].x - globalMouseX, visualY1 - globalMouseY);
                    if (mDist < 190) {
                        ctx.save();
                        ctx.strokeStyle = isDark ? `rgba(0, 212, 255, ${(1 - mDist / 190) * 0.22})` : `rgba(15, 23, 42, ${(1 - mDist / 190) * 0.14})`;
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, visualY1);
                        ctx.lineTo(globalMouseX, globalMouseY);
                        ctx.stroke();
                        ctx.restore();
                    }
                }
            }
            ctx.stroke();
            ctx.restore();

            // Draw Nodes (Particles)
            nodes.forEach(node => {
                let visualY = (node.y - scrollOffset * 0.25) % height;
                if (visualY < 0) visualY += height;

                // Subtle repulsion/attraction to cursor coordinates
                if (globalMouseX > 0 && globalMouseY > 0) {
                    const dx = node.x - globalMouseX;
                    const dy = visualY - globalMouseY;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 140) {
                        const factor = (140 - dist) / 140;
                        const angle = Math.atan2(dy, dx);
                        node.x += Math.cos(angle) * factor * 1.6;
                        node.y += Math.sin(angle) * factor * 1.6; // update underlying position
                    }
                }

                node.x += node.vx * node.speedMultiplier + Math.sin(time / 1600 + node.phase) * 0.05;
                node.y += node.vy * node.speedMultiplier + Math.cos(time / 1800 + node.phase) * 0.04;

                if (node.x < 0 || node.x > width) node.vx *= -1;
                if (node.y < 0 || node.y > height) node.vy *= -1;

                ctx.beginPath();
                ctx.arc(node.x, visualY, node.radius, 0, Math.PI * 2);
                ctx.fillStyle = nodeColor;
                ctx.fill();

                if (isDark) {
                    // Double halo glows for constellation stars in Dark Mode
                    ctx.beginPath();
                    ctx.arc(node.x, visualY, node.radius + 3.8, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(0, 212, 255, 0.09)';
                    ctx.fill();
                }
            });

            requestAnimationFrame(drawParticles);
        }
        drawParticles();
    }

    // 3. Interactive Hero Dashboard
    const dashMenuLinks = document.querySelectorAll('.dash-menu a');
    const dashTabs = document.querySelectorAll('.dash-tab');

    dashMenuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = link.getAttribute('data-tab');

            dashMenuLinks.forEach(l => l.classList.remove('active'));
            dashTabs.forEach(t => t.classList.remove('active'));

            link.classList.add('active');
            const targetTab = document.getElementById(`tab-${tabId}`);
            if (targetTab) targetTab.classList.add('active');
        });
    });

    const dashShipments = document.querySelectorAll('.shipment-item');
    dashShipments.forEach(item => {
        item.addEventListener('click', () => {
            dashShipments.forEach(s => s.classList.remove('active'));
            item.classList.add('active');

            const shipId = item.getAttribute('data-ship');
            const mapOverlay = document.querySelector('.map-overlay');
            if (mapOverlay) {
                if (shipId === '1') {
                    mapOverlay.innerHTML = `<div class="small fw-semibold text-white">Truck #TRK-987</div>
                                           <div class="text-white-50" style="font-size: 0.65rem;">Speed: 64 mph | Temp: 36.8°F</div>`;
                } else if (shipId === '2') {
                    mapOverlay.innerHTML = `<div class="small fw-semibold text-white">Truck #TRK-102</div>
                                           <div class="text-white-50" style="font-size: 0.65rem;">Speed: 0 mph (Sorting Facility) | Temp: 38.2°F</div>`;
                } else if (shipId === '3') {
                    mapOverlay.innerHTML = `<div class="small fw-semibold text-white">Truck #TRK-582</div>
                                           <div class="text-white-50" style="font-size: 0.65rem;">Speed: 12 mph (Traffic Reroute) | Temp: 35.5°F</div>`;
                }
            }
        });
    });

    // 4. Before-and-After Slider Drag Logic
    const sliderContainer = document.querySelector('.before-after-slider-container');
    if (sliderContainer) {
        const afterPane = sliderContainer.querySelector('.after-pane');
        const divider = sliderContainer.querySelector('.slider-divider');
        let isDragging = false;

        const updateSliderWidth = (clientX) => {
            const rect = sliderContainer.getBoundingClientRect();
            let ratio = (clientX - rect.left) / rect.width;
            if (ratio < 0) ratio = 0;
            if (ratio > 1) ratio = 1;

            afterPane.style.width = `${ratio * 100}%`;
            divider.style.left = `${ratio * 100}%`;
        };

        const startDragging = () => { isDragging = true; };
        const stopDragging = () => { isDragging = false; };

        divider.addEventListener('mousedown', startDragging);
        window.addEventListener('mouseup', stopDragging);
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            updateSliderWidth(e.clientX);
        });

        // Touch interactions
        divider.addEventListener('touchstart', startDragging);
        window.addEventListener('touchend', stopDragging);
        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            updateSliderWidth(e.touches[0].clientX);
        });
    }

    // 5. Interactive Timeline Controller
    const timelineSteps = document.querySelectorAll('.timeline-step');
    const timelineProgress = document.querySelector('.timeline-progress');
    const timelineDetails = document.getElementById('timeline-details-row');

    const timelineData = {
        1: {
            loc: "Origin Sorting Facility, New York",
            status: "Order Placed & Packed. Electronic shipping information registered. Supplier logs generated successfully."
        },
        2: {
            loc: "New York Hub & Cargo Sorting Center",
            status: "Package processed through regional sorting belts. Passed security scans & temperature baseline calibration checks."
        },
        3: {
            loc: "New York to Boston Turnpike (In Transit)",
            status: "In Transit. Carrier: FastExpress #TRK-987. Transit velocity: 64mph, refrigeration level: 36.8°F (nominal status)."
        },
        4: {
            loc: "123 Business Ave, Boston (Delivered Destination)",
            status: "Shipment delivered successfully at main receiving dock. Authenticated signature recorded: Supervisor M. Peterson."
        }
    };

    timelineSteps.forEach(step => {
        step.addEventListener('click', () => {
            const stepId = parseInt(step.getAttribute('data-step'));

            timelineSteps.forEach(s => {
                const sId = parseInt(s.getAttribute('data-step'));
                if (sId <= stepId) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });

            const percent = ((stepId - 1) / (timelineSteps.length - 1)) * 100;
            if (timelineProgress) timelineProgress.style.width = `${percent}%`;

            const locField = document.getElementById('timeline-loc');
            const statusField = document.getElementById('timeline-status');

            if (locField && statusField && timelineData[stepId]) {
                timelineDetails.style.opacity = '0';
                timelineDetails.style.transform = 'translateY(8px)';
                timelineDetails.style.transition = 'opacity 0.25s ease, transform 0.25s ease';

                setTimeout(() => {
                    locField.innerText = timelineData[stepId].loc;
                    statusField.innerText = timelineData[stepId].status;
                    timelineDetails.style.opacity = '1';
                    timelineDetails.style.transform = 'translateY(0)';
                }, 250);
            }

            // Confetti Trigger on Delivered step
            if (stepId === 4 && typeof confetti === 'function') {
                confetti({
                    particleCount: 160,
                    spread: 80,
                    origin: { y: 0.6 }
                });
            }
        });
    });

    // 6. Form Submission Celebrations with Skeleton Loaders and Success Checkmark SVG drawing
    const trackingSearchBox = document.getElementById('tracking-search-form');
    const trackingSkeleton = document.getElementById('tracking-skeleton');
    const trackingSuccess = document.getElementById('tracking-success-anim');
    const actualResults = document.getElementById('tracking-actual-results');

    if (trackingSearchBox && trackingSkeleton && trackingSuccess && actualResults) {
        trackingSearchBox.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Button spinner logic
            const searchIcon = document.getElementById('btn-search-icon');
            const searchSpinner = document.getElementById('btn-spinner');
            const searchText = document.getElementById('btn-text');
            if (searchIcon && searchSpinner && searchText) {
                searchIcon.classList.add('d-none');
                searchSpinner.classList.remove('d-none');
                searchText.textContent = 'Searching...';
            }
            
            // Toggle view state to loading
            actualResults.classList.add('d-none');
            trackingSuccess.classList.add('d-none');
            trackingSkeleton.classList.remove('d-none');
            
            pushFloatingToast("Searching logistics nodes...");
            
            // Stage 1: Skeleton Loader Shimmer (1.4 seconds)
            setTimeout(() => {
                trackingSkeleton.classList.add('d-none');
                trackingSuccess.classList.remove('d-none');
                pushFloatingToast("Verifying satellite handshake...");
                
                // Stage 2: Draw Success SVG checkmark (1.1 seconds)
                setTimeout(() => {
                    trackingSuccess.classList.add('d-none');
                    actualResults.classList.remove('d-none');
                    
                    if (searchIcon && searchSpinner && searchText) {
                        searchIcon.classList.remove('d-none');
                        searchSpinner.classList.add('d-none');
                        searchText.textContent = 'Track';
                    }
                    
                    // Smooth reveal animation
                    actualResults.style.opacity = '0';
                    actualResults.style.transform = 'translateY(12px)';
                    actualResults.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    requestAnimationFrame(() => {
                        actualResults.style.opacity = '1';
                        actualResults.style.transform = 'translateY(0)';
                    });

                    // Trigger smooth timeline progress bar reveal
                    const progressLine = document.querySelector('.timeline-progress');
                    if (progressLine) {
                        progressLine.style.width = '0%';
                        setTimeout(() => {
                            progressLine.style.width = '66%';
                        }, 150);
                    }
                    
                    pushFloatingToast("Success: Telemetry established for #TRK-987654321");
                    
                    // Fire premium Confetti celebration
                    if (typeof confetti === 'function') {
                        confetti({
                            particleCount: 140,
                            spread: 75,
                            origin: { y: 0.65 }
                        });
                    }
                }, 1100);
            }, 1400);
        });
    }

    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.onsubmit = (e) => {
            e.preventDefault();
            
            pushFloatingToast("Success: Inquiry dispatched to Operations Hub.");
            
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 160,
                    spread: 85,
                    colors: ['#00D4FF', '#6FFFE9', '#818cf8', '#ffb703'],
                    origin: { y: 0.6 }
                });
            }
            alert('Message received! Thank you for reaching out to TrackFlow. Our logistics team will email you shortly.');
            contactForm.reset();
        };
    }

    // Subscribe newsletter listener
    const newsletterForm = document.querySelector('footer form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            pushFloatingToast("Subscribed! Verification email sent.");
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 100,
                    spread: 60,
                    origin: { y: 0.8 }
                });
            }
            newsletterForm.reset();
        });
    }

    // 7. Interactive Stats Section (Chart Metric Toggles)
    const statsTitle = document.getElementById('analytics-title');
    const statsButtons = document.querySelectorAll('.analytics-btn-group button');

    const statsDatasets = {
        volume: {
            title: "Shipment Volume (Monthly)",
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            data: [1200, 1900, 1500, 2200, 1800, 2800, 2400],
            borderColor: '#00D4FF',
            backgroundColor: 'rgba(0, 212, 255, 0.1)'
        },
        efficiency: {
            title: "Delivery Efficiency (% On-Time)",
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            data: [91.8, 93.5, 91.2, 94.6, 96.1, 98.4, 99.2],
            borderColor: '#6FFFE9',
            backgroundColor: 'rgba(111, 255, 233, 0.1)'
        },
        emissions: {
            title: "Carbon Offset Metrics (Metric Tons)",
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            data: [38, 52, 65, 84, 99, 114, 125],
            borderColor: '#FFB703',
            backgroundColor: 'rgba(255, 183, 3, 0.1)'
        }
    };

    statsButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            statsButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const selectedMetric = btn.getAttribute('data-metric');
            if (statsDatasets[selectedMetric] && lineChartInstance) {
                if (statsTitle) {
                    statsTitle.style.opacity = '0.5';
                    statsTitle.innerText = statsDatasets[selectedMetric].title;
                    requestAnimationFrame(() => {
                        statsTitle.style.opacity = '1';
                    });
                }

                lineChartInstance.data.labels = statsDatasets[selectedMetric].labels;
                lineChartInstance.data.datasets[0].data = statsDatasets[selectedMetric].data;
                lineChartInstance.data.datasets[0].borderColor = statsDatasets[selectedMetric].borderColor;
                lineChartInstance.data.datasets[0].backgroundColor = statsDatasets[selectedMetric].backgroundColor;

                lineChartInstance.update();
            }
        });
    });

    // 8. AI Chatbot Assistant Simulator
    const aiToggle = document.getElementById('ai-toggle');
    const aiChatWindow = document.getElementById('ai-chat-window');
    const aiCloseBtn = document.getElementById('ai-close-btn');
    const chatBody = document.getElementById('chat-body');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');

    if (aiToggle && aiChatWindow) {
        aiToggle.addEventListener('click', () => {
            aiChatWindow.classList.toggle('active');
            const alertBadge = aiToggle.querySelector('.badge');
            if (alertBadge) alertBadge.style.display = 'none';
        });
    }

    if (aiCloseBtn && aiChatWindow) {
        aiCloseBtn.addEventListener('click', () => {
            aiChatWindow.classList.remove('active');
        });
    }

    const aiReplies = {
        "trk-987": "Order **#TRK-987654321** status: **In Transit** between New York Hub and Boston Facility.<br>ETA: **Today, 2:30 PM**.<br>Refrigeration Temperature: **36.8°F** (Optimal). Speed: **64 mph**.",
        "optimize route": "Scanning highway logs... congestion detected at New York Exit 14. Route auto-recalculated for **TRK-987**.<br>Bypassed delay: **42 mins saved**.<br>Carbon reduction: **12% less emissions**.",
        "carbon efficiency": "Emissions audit for June 2026: optimized routes saved **125 Metric Tons of CO2** globally.<br>Average fleet score: **98.4% eco-compliance** (+14% month-over-month increase).",
        "default": "I have queried the tracking table for your request. Let me know if you would like to track a cargo shipment or request a carbon report!"
    };

    function appendChatMessage(text, isUser) {
        const div = document.createElement('div');
        div.className = `chat-message ${isUser ? 'user-message' : 'system-message'}`;
        div.innerHTML = `<p class="mb-0 small">${text}</p>`;
        chatBody.appendChild(div);
        chatBody.scrollTop = chatBody.scrollHeight;
        addCursorHover();
    }

    function triggerBotResponse(userQuery) {
        // Append typing indicator
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'typing-bubble mb-2 d-flex align-items-center gap-2';
        typingIndicator.innerHTML = `
            <div class="spinner-border spinner-border-sm text-info" role="status" style="width: 0.75rem; height: 0.75rem; border-width: 1.5px;"></div>
            <div class="d-flex align-items-center gap-1">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        chatBody.appendChild(typingIndicator);
        chatBody.scrollTop = chatBody.scrollHeight;

        const normalized = userQuery.toLowerCase();
        let reply = aiReplies["default"];
        if (normalized.includes("987") || normalized.includes("track")) {
            reply = aiReplies["trk-987"];
        } else if (normalized.includes("optimize") || normalized.includes("route") || normalized.includes("boston")) {
            reply = aiReplies["optimize route"];
        } else if (normalized.includes("carbon") || normalized.includes("emissions") || normalized.includes("efficiency")) {
            reply = aiReplies["carbon efficiency"];
        }

        setTimeout(() => {
            typingIndicator.remove();
            appendChatMessage(reply, false);
        }, 1400);
    }

    if (chatForm) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const messageText = chatInput.value.trim();
            if (!messageText) return;

            appendChatMessage(messageText, true);
            chatInput.value = '';
            triggerBotResponse(messageText);
        });
    }

    const suggestionChips = document.querySelectorAll('.suggestion-chip');
    suggestionChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const query = chip.getAttribute('data-query');
            appendChatMessage(query, true);
            triggerBotResponse(query);
        });
    });

    // 9. Floating Notifications (Toasts) with Text Overrides
    const alertMessages = [
        "Dynamic Dispatch: Route for TRK-987 re-calculated. Saved 42 minutes.",
        "Eco Audit Status: Global fleet reached 98.4% efficiency benchmark.",
        "Shipment Completed: Order TRK-102 delivered to New York Hub facility.",
        "Operations Alert: Temperature stable at Hub-B cold-chain sorting dock.",
        "Route Optimization: Philadelphia bypass saved 14 gallons of fuel today."
    ];

    const notificationContainer = document.getElementById('toast-container');
    let toastIndex = 0;

    function pushFloatingToast(customMessage) {
        if (!notificationContainer) return;

        const toast = document.createElement('div');
        toast.className = 'custom-toast p-3';
        const msgText = customMessage || alertMessages[toastIndex];
        toast.innerHTML = `
            <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="fw-bold text-secondary-color text-extra-small"><i class="fa-solid fa-circle-exclamation me-1 animate-pulse"></i>Live Notification</span>
                <button class="btn-close btn-close-white" style="font-size: 0.6rem; cursor: pointer;"></button>
            </div>
            <div class="text-white-50" style="font-size: 0.75rem;">${msgText}</div>
        `;

        notificationContainer.appendChild(toast);
        addCursorHover();

        // Animate slide-in
        setTimeout(() => toast.classList.add('show'), 150);

        // Auto remove
        const autoRemove = setTimeout(() => dismissToast(toast), 5000);

        toast.querySelector('.btn-close').onclick = () => {
            clearTimeout(autoRemove);
            dismissToast(toast);
        };

        if (!customMessage) {
            toastIndex = (toastIndex + 1) % alertMessages.length;
        }
    }

    function dismissToast(toastElement) {
        toastElement.classList.remove('show');
        setTimeout(() => toastElement.remove(), 500);
    }

    // Launch alerts loop
    setTimeout(() => {
        pushFloatingToast();
        setInterval(() => pushFloatingToast(), 20000);
    }, 4000);

    // 10. Magnetic Hover Effect for Buttons
    const magneticBtns = document.querySelectorAll('.btn-primary-custom, .btn-outline-custom, .ai-widget-toggle');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const boundary = btn.getBoundingClientRect();
            const deltaX = e.clientX - boundary.left - boundary.width / 2;
            const deltaY = e.clientY - boundary.top - boundary.height / 2;

            btn.style.transform = `translate(${deltaX * 0.35}px, ${deltaY * 0.35}px) scale(1.05)`;
            btn.style.transition = 'none';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
            btn.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
    });

    // 11. Glow effect mouse coordinates tracker
    const allGlowCards = document.querySelectorAll('.glass-card');
    allGlowCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const cardRect = card.getBoundingClientRect();
            const relativeX = e.clientX - cardRect.left;
            const relativeY = e.clientY - cardRect.top;
            card.style.setProperty('--mouse-x', `${relativeX}`);
            card.style.setProperty('--mouse-y', `${relativeY}`);
        });
    });

    // 12. Periodic fluctuations in Active Shipments metrics (Counter animation addition)
    setInterval(() => {
        const shipmentCounter = document.querySelector('.counter[data-target="1284"]');
        if (shipmentCounter) {
            let val = parseInt(shipmentCounter.innerText);
            if (!isNaN(val)) {
                const step = Math.random() > 0.5 ? 1 : -1;
                shipmentCounter.innerText = Math.max(1280, Math.min(1290, val + step));
            }
        }
    }, 5000);

    // 13. VanillaTilt Initializer on glass feature/supplier cards
    if (typeof VanillaTilt !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        VanillaTilt.init(document.querySelectorAll('.feature-card, .supplier-card, .interactive-dashboard'), {
            max: 8,
            speed: 500,
            glare: true,
            "max-glare": 0.18
        });
    }

    // 14. Global mouse spotlight coordinate tracking
    window.addEventListener('mousemove', (e) => {
        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}`);
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}`);
    });

    // 15. Button click ripples
    document.querySelectorAll('.btn-primary-custom, .btn-outline-custom, .ai-widget-toggle, #theme-toggle').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.className = 'btn-ripple';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // 16. Scroll Parallax Engine for Layout Elements
    const initScrollParallax = () => {
        const parallaxElements = document.querySelectorAll('[data-parallax-speed]');
        if (parallaxElements.length === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const updatePositions = () => {
            const scrolled = window.scrollY;
            const viewportHeight = window.innerHeight;
            
            parallaxElements.forEach(el => {
                const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0.15;
                const rect = el.getBoundingClientRect();
                const elementTop = rect.top + scrolled;
                const elementHeight = rect.height;
                
                // Calculate scroll progress relative to this element crossing the viewport
                const centerDiff = (scrolled + viewportHeight / 2) - (elementTop + elementHeight / 2);
                const yTranslation = centerDiff * speed;
                
                el.style.transform = `translate3d(0, ${yTranslation}px, 0)`;
            });
        };

        window.addEventListener('scroll', updatePositions);
        // Run once on start
        updatePositions();
    };

    initScrollParallax();
});
