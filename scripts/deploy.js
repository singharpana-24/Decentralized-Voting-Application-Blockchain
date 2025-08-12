async function main() {
  const Voting = await ethers.getContractFactory("Voting");

  // Deploy the contract with candidate names and duration
  const voting = await Voting.deploy(["Mark", "Mike", "Henry", "Rock"], 90);

  console.log("✅ Contract deployed to:", voting.address);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
