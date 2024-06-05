import stock from '../assets/orchestraStockPhoto.jpeg'

const HomeBanner = () => {
    return (
        <div className='HomeBanner' background="">
            <img src={stock} className='HomeBannerPicture' alt="" />
            <div className='HomeBannerText'>Classical Musician in Austin</div>
        </div>
    )
}

export default HomeBanner