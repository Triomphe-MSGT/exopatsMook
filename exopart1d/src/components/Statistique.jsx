const StatisticLine = (props) => {
  return (
    <>
      {props.text} {props.value}
    </>
  );
};

const Statistics = (props) => {
  const { total, moyen, pourcentage, good, bad, neutral } = props;
  if (total == 0) {
    return <p>aucun commentaire entrer</p>;
  }
  return (
    <div>
      <StatisticLine text="good : " value={good} />
      <br />
      <StatisticLine text="neutral: " value={neutral} />
      <br />
      <StatisticLine text="bad: " value={bad} />
      <br />
      <StatisticLine text="total des commentaire : " value={total} />
      <br />
      <StatisticLine text="moyenne de commentaire: " value={moyen} />
      <br />
      <StatisticLine text="pourcentage: " value={`${pourcentage}%`} />
    </div>
  );
};
export default Statistics;
