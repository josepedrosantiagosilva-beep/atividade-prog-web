const intro = document.querySelector(".content");
const home = document.querySelector(".home");

/* INTRO */

setTimeout(() => {

    intro.classList.add("hide");

    home.classList.add("show");

    startBadgePhysics();

}, 4200);

/* FÍSICA */

function startBadgePhysics() {

    const canvas =
        document.getElementById("ropeCanvas");

    const ctx =
        canvas.getContext("2d");

    const scene =
        document.querySelector(".badge-scene");

    const cracha =
        document.querySelector(".cracha");

    /* RESIZE */

    function resizeCanvas() {

        canvas.width =
            scene.offsetWidth;

        canvas.height =
            scene.offsetHeight;
    }

    resizeCanvas();

    window.addEventListener(
        "resize",
        resizeCanvas
    );

    /* ANCORAGEM */

    const anchor = {

        x: canvas.width / 2,

        y: -18
    };

    /* POSIÇÃO */

    let pos = {

        x: anchor.x,

        y: -600
    };

    /* VELOCIDADE */

    let vel = {

        x: 0,

        y: 0
    };

    /* DESTINO */

    let target = {

        x: anchor.x,

        y: -600
    };

    /* FÍSICA */

    const gravity = 0.58;

    const stiffness = 0.020;

    const damping = 0.935;

    const windStrength = 0.045;

    /* DRAG */

    let dragging = false;
    let canDrag = true;

    /* ENTRADA */
    setTimeout(() => {

        target.y = 430;

        /* DESATIVA O DRAG */
        setTimeout(() => {

            canDrag = false;

        }, 2500);

    }, 400);

    /* PEGAR */

    function startDrag(x, y) {

        if (!canDrag) return;

        const dx = x - pos.x;
        const dy = y - pos.y;

        const dist =
            Math.sqrt(dx * dx + dy * dy);

        if (dist < 140) {

            dragging = true;
        }
    }

    /* MOUSE */

    canvas.addEventListener(
        "mousedown",
        (e) => {

            const rect =
                canvas.getBoundingClientRect();

            startDrag(
                e.clientX - rect.left,
                e.clientY - rect.top
            );
        }
    );

    /* TOUCH */

    canvas.addEventListener(
        "touchstart",
        (e) => {

            const rect =
                canvas.getBoundingClientRect();

            const touch =
                e.touches[0];

            startDrag(
                touch.clientX - rect.left,
                touch.clientY - rect.top
            );
        }
    );

    /* SOLTAR */

    window.addEventListener(
        "mouseup",
        releaseBadge
    );

    window.addEventListener(
        "touchend",
        releaseBadge
    );

    function releaseBadge() {

        dragging = false;

        target.x = anchor.x;

        target.y = 430;
    }

    /* MOVIMENTO */

    function moveBadge(x, y) {

        if (!dragging) return;

        const rect =
            canvas.getBoundingClientRect();

        target.x = x - rect.left;

        target.y = y - rect.top;
    }

    window.addEventListener(
        "mousemove",
        (e) => {

            moveBadge(
                e.clientX,
                e.clientY
            );
        }
    );

    window.addEventListener(
        "touchmove",
        (e) => {

            const touch =
                e.touches[0];

            moveBadge(
                touch.clientX,
                touch.clientY
            );
        }
    );

    function animate(time) {

        time = time || 0;

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        /* VENTO */

        const wind =
            Math.sin(time * 0.0012)
            * windStrength;

        /* SPRING */

        const forceX =
            (target.x - pos.x)
            * stiffness;

        const forceY =
            (target.y - pos.y)
            * stiffness;

        vel.x += forceX + wind;

        vel.y += forceY;

        vel.y += gravity;

        vel.x *= damping;
        vel.y *= damping;

        pos.x += vel.x;
        pos.y += vel.y;

        /* SEGURANÇA */

        if (!isFinite(pos.x)) pos.x = anchor.x;
        if (!isFinite(pos.y)) pos.y = 430;

        /* CURVATURA */

        const sway =
            vel.x * 5.5;

        /* CORDA */

        ctx.beginPath();

        ctx.moveTo(
            anchor.x,
            anchor.y
        );

        const ropeEndY = pos.y + 12;
        const badgeCenterX = pos.x;
        const badgeTopY = pos.y + 6;

        ctx.bezierCurveTo(

            anchor.x,
            anchor.y + 200,

            badgeCenterX - sway,
            badgeTopY - 120,

            badgeCenterX,
            badgeTopY
        );

        /* GRADIENTE */

        const gradient =
            ctx.createLinearGradient(

                anchor.x,
                anchor.y,

                pos.x,
                pos.y
            );

        gradient.addColorStop(
            0,
            "rgba(255,255,255,.10)"
        );

        gradient.addColorStop(
            0.2,
            "rgba(255,255,255,.95)"
        );

        gradient.addColorStop(
            0.5,
            "rgba(255,255,255,.65)"
        );

        gradient.addColorStop(
            0.8,
            "rgba(255,255,255,.95)"
        );

        gradient.addColorStop(
            1,
            "rgba(255,255,255,.10)"
        );

        ctx.strokeStyle =
            gradient;

        ctx.lineWidth = 6;

        ctx.lineCap = "round";

        ctx.shadowBlur = 20;

        ctx.shadowColor =
            "rgba(255,255,255,.16)";

        ctx.stroke();

        /* FIXAÇÃO */

        ctx.beginPath();

        ctx.arc(

            anchor.x,
            anchor.y,

            10,

            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            "white";

        ctx.shadowBlur = 25;

        ctx.shadowColor =
            "rgba(255,255,255,.55)";

        ctx.fill();

        /* ROTAÇÃO */

        const rotation =
            vel.x * 0.13;

        /* CRACHÁ */

        cracha.style.transform = `

translateX(-50%)
translateY(${pos.y - 45}px)
rotate(${rotation}deg)

`;
        /* SOMBRA */

        cracha.style.filter = `

    drop-shadow(
        ${-rotation * 1.5}px
        40px
        45px
        rgba(0,0,0,.55)
    )

    `;

        requestAnimationFrame(
            animate
        );
    }

    /* INICIAR */

    requestAnimationFrame(
        animate
    )
}





const sobreContainer = document.querySelector(".sobre-container");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.25
});

observer.observe(sobreContainer);