import { formatter } from '../util/investment';

function Results({ data }) {
  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Value</th>
          <th>Interest</th>
          <th>Invested</th>
        </tr>
      </thead>

      <tbody>
        {data.map((year) => (
          <tr key={year.year}>
            <td>{year.year}</td>
            <td>{formatter.format(year.valueEndOfYear)}</td>
            <td>{formatter.format(year.interest)}</td>
            <td>{formatter.format(year.annualInvestment)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Results;