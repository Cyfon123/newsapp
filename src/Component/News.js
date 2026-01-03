import React, { Component } from "react";
import NewsItem from "./NewsItem";

export default class News extends Component {

    constructor()
    {
        super();
        console.log("Hi I am a News");
        this.state = 
        {
            article: [], 
            loading: false
        }
    }

    componentDidMount = async()=> { 
        let data = await fetch("https://newsapi.org/v2/top-headlines?country=in&apiKey=4c28edfe1c0a4e4ba8ea078961ab7a68");
        let parseData = await data.json();
        console.log(parseData);
        this.setState =({article: parseData.articles});
        console.log("Updating");

     }

  render() {
       console.log(this.state.article); // ok
    return (
      <>
        <div className="container">
          <h1 className=" container text-center my-3">News is here</h1>
          {
          <div className="row" >
          { 
             this.state.article.map((element)=>{
             return  <div className="col-md-4 mb-3" key={element.url}>
              <NewsItem title = {element.title?element.title:"" } description = {element.description } urlToImage = {element.urlToImage} url = {element.url} />
              </div>
          })        
          }
        </div>}
        </div>
      </>
    );
  }
}

/* <div className="row" >
            { 
               this.state.articles.map((element)=>{
               return <div className="col-md-4 mb-3" key={element.url}>
                
                
                </div>
               
            })        
            }
          </div> */