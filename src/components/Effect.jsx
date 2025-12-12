import { useState, useEffect } from "react";

export const Fetch = ({ endpoint }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`http://143.110.148.36:3009/${endpoint}`)
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.error("Error:", err));
  }, [endpoint]);

  return (
    <div>
      {data.map((item) => (
        <p key={item._id}>{item.name}</p>
      ))}
    </div>
  );
};
