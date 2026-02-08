describe("Annotation Drawing and Management", () => {

  beforeEach(() => {
    cy.visit("http://localhost:5173");
    // Clear localStorage
    cy.clearLocalStorage();
    // Re-visit to apply cleared localStorage
    cy.visit("http://localhost:5173"); 
    // Wait for the toolbar to be visible before starting tests
    cy.get("aside").should("be.visible");
  });

  it("should draw a rectangle and open the label modal", () => {
    // Find the rectangle tool button and click it
    cy.get('[data-cy="tool-button-rectangle"]').click();

    // Find the main drawing canvas
    cy.get('[data-cy="annotation-canvas"]').first().as("canvas");

    // Simulate drawing a rectangle
    cy.get("@canvas")
      .trigger("mousedown", { clientX: 200, clientY: 200 })
      .trigger("mousemove", { clientX: 400, clientY: 400 })
      .trigger("mouseup");

    // After drawing, the note modal for adding a label should appear
    cy.get('[data-cy="annotation-label-input"]').should("be.visible");
    cy.get('[data-cy="annotation-label-input"]').type("Test Rectangle Label");
    cy.get('[data-cy="annotation-label-submit"]').click();

    // Check that there is one annotation rendered in the SVG
    cy.get("svg > g").should("have.length", 1);
  });

  it("should draw a circle and open the label modal", () => {
    // Ensure previous annotation exists
    cy.get('[data-cy="tool-button-rectangle"]').click();
    cy.get('[data-cy="annotation-canvas"]').first().as("canvas");
    cy.get("@canvas")
      .trigger("mousedown", { clientX: 200, clientY: 200 })
      .trigger("mousemove", { clientX: 400, clientY: 400 })
      .trigger("mouseup");
    cy.get('[data-cy="annotation-label-input"]')
      .should("be.visible")
      .type("Temp Rectangle");
    cy.get('[data-cy="annotation-label-submit"]').click();
    cy.get("svg > g").should("have.length", 1);

    // Find the circle tool button and click it
    cy.get('[data-cy="tool-button-circle"]').click();

    // Simulate drawing a circle
    cy.get("@canvas")
      .trigger("mousedown", { clientX: 300, clientY: 300 })
      .trigger("mousemove", { clientX: 500, clientY: 500 })
      .trigger("mouseup");

    // After drawing, the note modal for adding a label should appear
    cy.get('[data-cy="annotation-label-input"]').should("be.visible");
    cy.get('[data-cy="annotation-label-input"]').type("Test Circle Label");
    cy.get('[data-cy="annotation-label-submit"]').click();

    // Check that there are now two annotations rendered in the SVG
    cy.get("svg > g").should("have.length", 2);
  });

  it("should clear all annotations from the session", () => {
    // First, draw an annotation to ensure there's something to clear
    cy.get('[data-cy="tool-button-rectangle"]').click();
    cy.get('[data-cy="annotation-canvas"]').first().as("canvas");
    cy.get("@canvas")
      .trigger("mousedown", { clientX: 100, clientY: 100 })
      .trigger("mousemove", { clientX: 200, clientY: 200 })
      .trigger("mouseup");
    cy.get('[data-cy="annotation-label-input"]')
      .should("be.visible")
      .type("Annotation to clear");
    cy.get('[data-cy="annotation-label-submit"]').click();
    cy.get("svg > g").should("have.length", 1);

    // Click the "Clear Session" button
    cy.get('[data-cy="clear-session-button"]').click();

    // Verify that no annotations are rendered
    cy.get("svg > g").should("not.exist");
  });
});
