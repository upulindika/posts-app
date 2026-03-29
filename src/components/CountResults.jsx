import { useSelector } from "react-redux";

const CountResults = () => {
  const count = useSelector((state) => state.counter);
  return <div>{count}</div>;
};
export default CountResults;
