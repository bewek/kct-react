import axios from "axios";
import { useEffect, useState } from "react";

const About = () => {
  const [data, setData] = useState([]);
  const apiUrl = "https://dummyjson.com/products";

  const getProductData = async () => {
    try {
      const res = await axios.get(apiUrl);
      setData(res.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProductData();
  }, []);
  return (
    <div>
      <h1>About Page</h1>
      {data.map((item) => (
        <div key={item.id}>
          <img src={item.thumbnail} alt="" />
          <h1>{item.title}</h1>
        </div>
      ))}
    </div>
  );
};

export default About;
