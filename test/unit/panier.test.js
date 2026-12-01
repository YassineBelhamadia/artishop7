const { expect } = require("chai");
const { calculerTotal, verifierQuantite } = require("../../src/panier");

describe("Panier", () => {
  let tajines;

  // Fixture: runs before EACH test, so every test starts from a fresh cart
  beforeEach(() => {
    tajines = { price: 250, quantity: 2 }; // 2 × 250 = 500 MAD
  });


  // test l'extremite basse invalide de la quantite, doit lever une exception
  it("TC01 –  Quantité, limite basse invalide", () => {
    // Assert
    expect(() =>{verifierQuantite(0,12)}).to.throw(RangeError, "entier positif"); // 500 + 35
  });

  // test l'extremite basse valide de la quantite, doit passer sans exception`
  it("TC02 – Quantité, limite basse valide", () => {
    // Assert
    expect(() =>{verifierQuantite(1,12)}).not.to.throw(); 
  });

  // limite haute valide, doit passer sans exception
  it("TC03 – Quantité, limite haute valide", () => {
    
    // Assert
    expect(() =>{verifierQuantite(12,12)}).not.to.throw(); 
  });

  it("TC04 – Quantité, limite haute invalide", () => {
    // Assert
    expect(() =>{verifierQuantite(13,12)}).to.throw(RangeError, "Stock insuffisant"); 
  });

  
  it("TC05 – livraison payante sous 1 000 MAD", () => {
    // Arrange: done in beforeEach
    // Act
    const total = calculerTotal([tajines], { ville: "Rabat" });
    // Assert
    expect(total).to.equal(535); // 500 + 35
  });


  it("TC06 – livraison offerte des 1 000 MAD", () => {
    // Arrange: done in beforeEach
    tajines.quantity = 4; // 4 × 250 = 1 000 MAD
    // Act
    const total = calculerTotal([tajines], { ville: "Rabat" });
    // Assert
    expect(total).to.equal(1000); // 250 * 4 = 1000 MAD, liv gratuite
  });

  it("applique RAMADAN20 (−20 %)", () => {
    const total = calculerTotal([tajines], { ville: "Rabat", codes: ["RAMADAN20"] });
    expect(total).to.equal(435); // 500 × 0,8 + 35
  })

  it("TC07 – RAMADAN20 appliqué une seule fois", () => {
    // Arrange: le client saisit le meme code deux fois
    // Act
    const total = calculerTotal([tajines], { ville: "Rabat", codes: ["RAMADAN20","RAMADAN20"] });
    // Assert
    expect(total).to.equal(435); // le code ne compte qu'une fois, 500 × 0,8 + 35
  });

});