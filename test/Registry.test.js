const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Registry", function () {
  let registry, alice, bob;
  beforeEach(async function () {
    [alice, bob] = await ethers.getSigners();
    registry = await (await ethers.getContractFactory("Registry")).deploy();
    await registry.waitForDeployment();
  });

  it("registers a name to the caller", async function () {
    await registry.connect(alice).register("tea");
    expect(await registry.ownerOf("tea")).to.equal(alice.address);
  });

  it("emits a Registered event", async function () {
    await expect(registry.connect(alice).register("tea"))
      .to.emit(registry, "Registered").withArgs("tea", alice.address);
  });

  it("reverts when the name is already taken", async function () {
    await registry.connect(alice).register("tea");
    await expect(registry.connect(bob).register("tea")).to.be.revertedWith("Registry: already registered");
  });

  it("reverts on an empty name", async function () {
    await expect(registry.register("")).to.be.revertedWith("Registry: empty name");
  });
});
