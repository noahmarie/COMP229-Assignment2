describe("Portfolio site", () => {
  it("loads the home page", () => {
    cy.visit("/");
    cy.contains("h1", "Welcome to My Portfolio").should("be.visible");
    cy.contains("Noah Marie Giberson").should("be.visible");
  });

  it("navigates through every page from the navbar", () => {
    cy.visit("/");
    const pages = [
      ["About Me", "/about"],
      ["Projects", "/projects"],
      ["Education", "/education"],
      ["Services", "/services"],
      ["Contact", "/contact"],
      ["Home", "/"],
    ];
    pages.forEach(([label, path]) => {
      cy.get("nav").contains("a", label).click();
      cy.location("pathname").should("eq", path);
    });
  });

  it("opens About from the Learn More button", () => {
    cy.visit("/");
    cy.contains("a", "Learn More About Me").click();
    cy.location("pathname").should("eq", "/about");
  });
});
