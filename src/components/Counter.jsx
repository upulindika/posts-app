import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../actions/countAction";

export default function Counter() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Counter</h3>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button onClick={() => dispatch(decrement())}>-</button>
        <span style={{ minWidth: 32, textAlign: "center" }}>{count}</span>
        <button onClick={() => dispatch(increment())}>+</button>
      </div>
    </div>
  );
}
