document.addEventListener('DOMContentLoaded', () => {
    const drawingCanvas = document.getElementById('drawingCanvas');
    const resetButton = document.getElementById('resetButton'); // Get the new button
    let isDrawing = false;
    let currentLine;

    // Function to get mouse position relative to the SVG canvas
    function getMousePosition(event) {
        const rect = drawingCanvas.getBoundingClientRect();
        return {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top
        };
    }

    drawingCanvas.addEventListener('mousedown', (event) => {
        isDrawing = true;
        const { x, y } = getMousePosition(event);

        // Create a new polyline element
        currentLine = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        currentLine.setAttribute('stroke', '#000000');
        currentLine.setAttribute('stroke-width', '2');
        currentLine.setAttribute('fill', 'none');
        currentLine.setAttribute('points', `${x},${y}`);
        
        drawingCanvas.appendChild(currentLine);
    });

    drawingCanvas.addEventListener('mousemove', (event) => {
        if (!isDrawing) return;

        const { x, y } = getMousePosition(event);
        const points = currentLine.getAttribute('points');
        currentLine.setAttribute('points', `${points} ${x},${y}`);
    });

    drawingCanvas.addEventListener('mouseup', () => {
        isDrawing = false;
        currentLine = null;
    });

    // Handle mouse leaving the canvas
    drawingCanvas.addEventListener('mouseleave', () => {
        isDrawing = false;
        currentLine = null;
    });

    // Add the event listener for the reset button
    resetButton.addEventListener('click', () => {
        // Remove all child nodes from the SVG canvas
        while (drawingCanvas.firstChild) {
            drawingCanvas.removeChild(drawingCanvas.firstChild);
        }
    });
});