describe('Annotation Dragging', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173');
    // Clear localStorage before each test to ensure a clean state
    cy.clearLocalStorage();
    cy.visit('http://localhost:5173'); // Re-visit to apply cleared localStorage
    // Wait for the toolbar to be visible before starting tests
    cy.get('aside').should('be.visible');
  });

  it('should drag a rectangle annotation', () => {
    // Draw a rectangle
    cy.get('[data-cy="tool-button-rectangle"]').click();
    cy.get('[data-cy="annotation-canvas"]').first().as('canvas');
    cy.get('@canvas')
      .trigger('mousedown', { clientX: 200, clientY: 200 })
      .trigger('mousemove', { clientX: 400, clientY: 400 })
      .trigger('mouseup');

    // Fill out the label modal
    cy.get('[data-cy="annotation-label-input"]').should('be.visible').type('Draggable Rectangle');
    cy.get('[data-cy="annotation-label-submit"]').click();

    // Ensure the annotation is rendered
    cy.get('svg > g').should('have.length', 1);

    // Click the "MOVE" tool button
    cy.get('[data-cy="tool-button-move"]').click();

    // Get the initial x and y coordinates of the rect
    let initialX: number;
    let initialY: number;
    cy.get('svg > g > rect')
      .first()
      .invoke('attr', 'x')
      .then((x) => {
        initialX = parseFloat(x as string);
        return cy.get('svg > g > rect').first().invoke('attr', 'y');
      })
      .then((y) => {
        initialY = parseFloat(y as string);

        // Simulate dragging the annotation
        // As I've Drawn a rectangle from (200,200) to (400,400)
        //I'm going to drag it to (350, 350) <-- Starting point from left
        const dragStartX = 300;
        const dragStartY = 300;
        const dragToX = 350;
        const dragToY = 350;

        cy.get('svg > g > rect')
          .first()
          .trigger('mousedown', { clientX: dragStartX, clientY: dragStartY, force: true })
          .trigger('mousemove', { clientX: dragToX, clientY: dragToY, force: true })
          .trigger('mouseup', { clientX: dragToX, clientY: dragToY, force: true });
      });

    // Get the final x and y coordinates of the rect
    cy.get('svg > g > rect')
      .first()
      .invoke('attr', 'x')
      .then((finalX) => {
        // Assert that the final x is different from the initial x
        expect(parseFloat(finalX as string)).to.not.equal(initialX);
      });

    cy.get('svg > g > rect')
      .first()
      .invoke('attr', 'y')
      .then((finalY) => {
        // Assert that the final y is different from the initial y
        expect(parseFloat(finalY as string)).to.not.equal(initialY);
      });
  });
});