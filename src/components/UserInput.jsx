function UserInput({ userInput, onChange }) {
  return (
    <section id="user-input">
      <div className="input-group">
        <div>
          <label>Initial Investment</label>
          <input
            type="number"
            value={userInput.initialInvestment}
            onChange={(e) =>
              onChange('initialInvestment', e.target.value)
            }
          />
        </div>

        <div>
          <label>Annual Investment</label>
          <input
            type="number"
            value={userInput.annualInvestment}
            onChange={(e) =>
              onChange('annualInvestment', e.target.value)
            }
          />
        </div>
      </div>

      <div className="input-group">
        <div>
          <label>Expected Return</label>
          <input
            type="number"
            value={userInput.expectedReturn}
            onChange={(e) =>
              onChange('expectedReturn', e.target.value)
            }
          />
        </div>

        <div>
          <label>Duration</label>
          <input
            type="number"
            value={userInput.duration}
            onChange={(e) =>
              onChange('duration', e.target.value)
            }
          />
        </div>
      </div>
    </section>
  );
}

export default UserInput;