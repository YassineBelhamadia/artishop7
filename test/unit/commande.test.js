const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

// Activité 4, étape 3 : deux tests de passerCommande avec un stub Sinon
//   1. paiement accepté → statut "PAYEE", débit du bon montant
//   2. paiement refusé  → statut "REFUSEE"
// Signature : passerCommande(lignes, { ville, codes }, paiement)
describe("Commande – paiement simulé (stub)", () => {
  let lignes;

  // chaque test repart d'un panier neuf
  beforeEach(() => {
    lignes = [{ price: 250, quantity: 2 }]; // 500 + 35 Rabat = 535
  });

  it("paiement accepté", async () => {
    // Arrange: le stub simule un paiement qui passe
    const paiement = { debiter: sinon.stub().resolves({ ok: true, id: "TX-42" }) };
    // Act
    const commande = await passerCommande(lignes, { ville: "Rabat" }, paiement);
    // Assert
    expect(commande.statut).to.equal("PAYEE");
    expect(commande.transaction).to.equal("TX-42");
    expect(paiement.debiter.calledOnceWith(535)).to.be.true;
  });

  it("paiement refusé", async () => {
    // le stub simule un refus de la banque
    const paiement = { debiter: sinon.stub().resolves({ ok: false }) };
    const commande = await passerCommande(lignes, { ville: "Rabat" }, paiement);
    expect(commande.statut).to.equal("REFUSEE");
    expect(paiement.debiter.calledOnceWith(535)).to.be.true;
  });
});
