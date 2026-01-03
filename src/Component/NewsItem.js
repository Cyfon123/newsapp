import React, { Component } from "react";

export default class NewsItem extends Component {
    constructor()
    {
        super();
        console.log("Hi I am  NewsItem");
    }
  render() {
    let {title,description,urlToImage,url} = this.props;
    return (
      <>
        <div className="my-3">
        <div className="card" style={{width:"18rem"}}>
          <img className="card-img-top" src={urlToImage} alt="Card image cap" />
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description}</p>
            <a href={url} target = "_blank" className="btn btn-sm btn-dark ">Read more</a>
          </div>
        </div>
        </div>
      </>
    );
  }
}
