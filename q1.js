function createBankAccount() {
  let balance = 0;        // private
  let history = [];       // private

  function deposit(amount) {
    if (amount <= 0) {
      return "Invalid deposit amount";
    }
    balance += amount;
    history.push(`Deposited ${amount}`);
    return balance;
  }

  function withdraw(amount) {
    if (amount <= 0) {
      return "Invalid withdraw amount";
    }
    if (amount > balance) {
      return "Insufficient balance";
    }
    balance -= amount;
    history.push(`Withdrew ${amount}`);
    return balance;
  }

  function getBalance() {
    return balance;
  }

  function getTransactionHistory() {
    return history;
  }

  return {
    deposit,
    withdraw,
    getBalance,
    getTransactionHistory
  };
}


// TEST CODE
let acc = createBankAccount();

console.log(acc.deposit(100));
console.log(acc.withdraw(50));
console.log(acc.getBalance());
console.log(acc.getTransactionHistory());
