import React, { useEffect, useState } from 'react';
import NewsItem from "./NewsItem";

const News1 = () => {
  const totalresults = 0;
  const [data, setData] = useState([]);
  const [pages,setPages] = useState(1);

  useEffect(() => {
    // This function will be called after the component mounts
    fetchData();
  }, []); // Empty dependency array means this effect runs only once after the component mounts

  const fetchData = async () => {
    let response = await fetch(`https://newsapi.org/v2/top-headlines?country=in&apiKey=4c28edfe1c0a4e4ba8ea078961ab7a68&page=${pages}`);
    let jsonData = await response.json();
    const totalresults = await jsonData.totalresults;
    setData(jsonData.articles,);
  };

  let previousClick = ()=>
  {
    if(pages > 2 && pages < Math.ceil(totalresults/20))
    {
      setPages(pages-1);
      fetchData();
      
    }
  }
  let nextClick = ()=>
  {
    if(pages < Math.ceil(totalresults/20))
    {
      setPages(pages+1);
      fetchData();
    }
  }

  return (
    <>
        <div className="container">
        <h1 className=" container text-center my-3">News is here</h1>
        {
          <div className="row" >
          { 
             data.map((element)=>{
             return  (<div className="col-md-4 mb-3 mr-3" key={element.url}>
              <NewsItem title = {element.title?element.title:"" } description = {element.description } urlToImage = {element.urlToImage?element.urlToImage:"https://cdn.wionews.com/sites/default/files/2022/10/19/304844-ebola-outbreak.png" } url = {element.url} />
              </div>)
          })        
          }
          <div className="d-flex justify-content-between mb-3">
          <button type="button" className="btn btn-dark" onClick={previousClick}>Previous</button>
          <button type="button" className="btn btn-dark" onClick={nextClick} >Next</button>
          </div>
          </div>
          
        }
        
        </div>
      </>
  );
};

export default News1;