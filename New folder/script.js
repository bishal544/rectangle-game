// script.js

const pieces = document.querySelectorAll('.piece');
const container = document.getElementById('game-container');

pieces.forEach(piece => {
    let isDragging = false;
    let offsetX, offsetY;
    
    // Initialize rotation tracking for each piece
    // We add this custom property directly to the DOM element
    piece.rotation = 0; 
    
    // ------------------------------------
    // 1. DRAG AND DROP LOGIC
    // ------------------------------------

    // MOUSE DOWN (Start Drag)
    piece.addEventListener('mousedown', (e) => {
        // Prevent default drag behaviors
        e.preventDefault();
        
        isDragging = true;
        
        // Calculate the mouse offset from the top-left of the piece
        offsetX = e.clientX - piece.getBoundingClientRect().left;
        offsetY = e.clientY - piece.getBoundingClientRect().top;
        
        // Bring the dragged piece to the top layer (higher z-index)
        piece.style.zIndex = 10; 
        piece.style.cursor = 'grabbing';
    });

    // MOUSE MOVE (Dragging)
    // We listen on the container for smoother dragging
    container.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        // Calculate the new position relative to the game-container
        let containerRect = container.getBoundingClientRect();
        
        let newX = e.clientX - offsetX - containerRect.left;
        let newY = e.clientY - offsetY - containerRect.top;

        // Set the new position using 'left' and 'top'
        piece.style.left = `${newX}px`;
        piece.style.top = `${newY}px`;
    });

    // MOUSE UP (Stop Drag)
    // We listen on the entire document in case the user lifts the mouse outside the container
    document.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            piece.style.zIndex = 1; // Send piece back to normal layer
            piece.style.cursor = 'grab';
        }
    });
    
    // ------------------------------------
    // 2. ROTATION LOGIC
    // ------------------------------------

    piece.addEventListener('dblclick', (e) => {
        // Stop the double-click from potentially affecting other elements
        e.stopPropagation();
        
        // Increment the total rotation by 90 degrees
        piece.rotation += 90;
        
        // Apply the new rotation using CSS transform
        piece.style.transform = `rotate(${piece.rotation}deg)`;
    });
});