import { useState } from 'react';

import Header from './components/Header';
import UserInput from './components/UserInput';
import Results from './components/Results';

import { calculateInvestmentResults } from './util/investment';

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 1000,
    annualInvestment: 100,
    expectedReturn: 5,
    duration: 10,
  });

  function handleChange(input, value) {
    setUserInput((prev) => ({
      ...prev,
      [input]: +value,
    }));
  }

  const results = calculateInvestmentResults(userInput);

  return (
    <>
      <Header />

      <UserInput userInput={userInput} onChange={handleChange} />

      {userInput.duration > 0 ? (
        <Results data={results} />
      ) : (
        <p className="center">Please enter valid duration</p>
      )}
    </>
  );
}

export default App;