function getVertexPositions(n, canvasSize) { //Координати вершин на прямокутнику
    const cx = canvasSize / 2;
    const cy = canvasSize / 2;
    const margin = 80;

    const left = margin;
    const right = canvasSize - margin;
    const top = margin;
    const bottom = canvasSize - margin;

    const positions = [];

    const perimeter = n - 1;
    for (let i = 0; i < perimeter; i++) {
        const p = i / perimeter * 4;
        const side = Math.floor(p);
        const st = p - side;

        let x, y;
        if (side === 0) {
            x = left + (right - left) * st;
            y = top;
        } else if (side === 1) {
            x = right;
            y = top + (bottom - top) * st;
        } else if (side === 2) {
            x = right - (right - left) * st;
            y = bottom;
        } else if (side === 3) {
            x = left;
            y = bottom - (bottom - top) * st;
        }
        positions.push({ x, y });
    }
    positions.push({ x: cx, y: cy }); //Остання вершина в центрі
    return positions;
}

function drawVertex(ctx, x, y, number, fillColor = 'white') {
    const r = 20;

    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = 'black';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(number, x, y);
}

function drawEdge(ctx, x1, y1, x2, y2, curved, color = 'black') {
    const r = 20;

    let angle, endX, endY;

    if (curved) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.sqrt(dx * dx + dy * dy);
        const offset = 30;

        const px = -dy / len * offset; //Перпендикулярний вектор
        const py = dx / len * offset;

        const cpx = (x1 + x2) / 2 + px; //Контрольна точка кривої
        const cpy = (y1 + y2) / 2 + py;

        angle = Math.atan2(y2 - cpy, x2 - cpx);
        endX = x2 - r * Math.cos(angle);
        endY = y2 - r * Math.sin(angle);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo(cpx, cpy, endX, endY);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.stroke();
    } else {
        angle = Math.atan2(y2 - y1, x2 - x1);
        endX = x2 - r * Math.cos(angle);
        endY = y2 - r * Math.sin(angle);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    const arrowLen = 10;
    const arrowAngle = 0.4;

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.moveTo(endX, endY);
    ctx.lineTo(
        endX - arrowLen * Math.cos(angle - arrowAngle),
        endY - arrowLen * Math.sin(angle - arrowAngle)
    );
    ctx.moveTo(endX, endY);
    ctx.lineTo(
        endX - arrowLen * Math.cos(angle + arrowAngle),
        endY - arrowLen * Math.sin(angle + arrowAngle)
    );
    ctx.stroke();
}

function drawSelfLoop(ctx, x, y, canvasCx, canvasCy) {
    const r = 20;
    const loopR = 15;

    const dir = Math.atan2(y - canvasCy, x - canvasCx); //Напрямок від центру canvas до вершини

    const lx = x + (r + loopR) * Math.cos(dir);
    const ly = y + (r + loopR) * Math.sin(dir);

    ctx.beginPath();
    ctx.arc(lx, ly, loopR, 0, 2 * Math.PI);
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;
    ctx.stroke();

    const tx = x + r * Math.cos(dir); //Точка дотику петлі і вершини
    const ty = y + r * Math.sin(dir);
    const arrowDir = dir - Math.PI / 2; //Дотична до кола в точці дотику

    const arrowLen = 10;
    const arrowAngle = 0.8;

    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(
        tx - arrowLen * Math.cos(arrowDir - arrowAngle),
        ty - arrowLen * Math.sin(arrowDir - arrowAngle)
    );
    ctx.moveTo(tx, ty);
    ctx.lineTo(
        tx - arrowLen * Math.cos(arrowDir + arrowAngle),
        ty - arrowLen * Math.sin(arrowDir + arrowAngle)
    );
    ctx.stroke();
}

function drawUndirEdge(ctx, x1, y1, x2, y2, color = 'black') {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.stroke();
}

function drawWeightedUndirEdge(ctx, x1, y1, x2, y2, weight, color = 'black') { //Ненаправлене ребро з вагою
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = color === 'black' ? 1 : 2;
    ctx.stroke();

    const mx = (x1 + x2) / 2; //Середина ребра для підпису ваги
    const my = (y1 + y2) / 2;

    ctx.fillStyle = 'white';
    ctx.fillRect(mx - 13, my - 9, 26, 18);

    ctx.fillStyle = color;
    ctx.font = '11px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(weight, mx, my);
}
