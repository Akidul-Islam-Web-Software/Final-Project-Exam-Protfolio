import Slider from 'react-slick';

const MySlider = ({ className, children }) => {
      const settings = {
        dots:true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow:<div>nothing</div>,
        prevArrow:<div>nothing</div>,
        autoplay: true,
        speed: 500,
        autoplaySpeed: 4000,
    };
  return (
    <div className={`slider-container w-250 ${className} `}>
        <Slider {...settings}>
            {children}
        </Slider>
    </div>
  )
}

export default MySlider