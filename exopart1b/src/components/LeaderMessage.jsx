const LeaderMessage = ({ voteA, voteB }) => {
  if (voteA > voteB) {
	return <div>le gagnant est : le chat !</div>;
  } else if (voteB > voteA) {
	return <div> le gagnant est : le chien !</div>;
  } else {
	return <div>egalite de votes</div>;
  }
};

export default LeaderMessage;