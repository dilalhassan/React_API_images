import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=30`
    );
    setUserData(response.data);
    // console.log(response.data)
  };

  useEffect(function () {
    getData();
  }, [index]);

  let printUserData = "loading...";
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }

  return (
    <>
      <div className="bg-black overflow-auto p-4 h-screen text-white">
        <div className="flex flex-wrap gap-4 p-2">{printUserData}</div>
        <div className="flex justify-center gap-4 items-center p-4">
          
          <button
          
            onClick={() => {
              if(index >1) {
                setIndex(index -1)
                setUserData([])
              }
            }}
            className="bg-amber-400 text-black cursor-pointer active:scale-95 px-4 py-2 rounded text-sm"
          >
            prev
          </button>
          <h4>Page{index}</h4>
          <button
            onClick={() => {
              setIndex(index +1)
              setUserData([])
            }}
            className="bg-amber-400 text-black cursor-pointer active:scale-95 px-4 py-2 rounded text-sm"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
};

export default App;
