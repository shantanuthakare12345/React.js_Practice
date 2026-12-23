const DataList = ({ data }) => {
  return (
    <ul>
      {data.map((value) => {
        return <li key={value}>{value}</li>;
      })}
    </ul>
  );
};

export default DataList;