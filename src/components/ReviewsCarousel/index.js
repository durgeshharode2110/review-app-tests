import {Component} from 'react'

import './index.css'

class ReviewsCarousel extends Component {
  state = {index: 0}

  leftClick = () => {
    const {index} = this.state
    this.setState(prevState => ({
      index: prevState.index > 0 ? prevState.index - 1 : prevState.index,
    }))
  }

  rightClick = () => {
    const {reviewsList} = this.props
    this.setState(prevState => ({
      index:
        prevState.index < reviewsList.length - 1
          ? prevState.index + 1
          : prevState.index,
    }))
  }

  render() {
    const {reviewsList} = this.props
    const {index} = this.state
    const currentReview = reviewsList[index]

    return (
      <div className="review-background-pg">
        <h1 className="review-heading">Reviews</h1>
        <div className="carousel-container">
          <div className="left-arrow-container">
            <button
              className="arrow-btn"
              type="button"
              onClick={this.leftClick}
              data-testid="leftArrow"
            >
              <img
                src="https://assets.ccbp.in/frontend/react-js/left-arrow-img.png"
                alt="left arrow"
              />
            </button>
          </div>
          <div className="carousel-item">
            <img src={currentReview.imgUrl} alt={currentReview.username} />
            <p className="username">{`${currentReview.username}`}</p>
            <p className="company-name">{`${currentReview.companyName}`}</p>
            <p className="desc">{`${currentReview.description}`}</p>
          </div>
          <div className="right-arrow-container">
            <button
              className="arrow-btn"
              type="button"
              onClick={this.rightClick}
              data-testid="rightArrow"
            >
              <img
                src="https://assets.ccbp.in/frontend/react-js/right-arrow-img.png"
                alt="right arrow"
              />
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default ReviewsCarousel
