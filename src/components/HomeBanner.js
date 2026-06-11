import photo from '../assets/OrchestraFull.jpg'

const HomeBanner = () => {
    return (
        <div className='HomeBanner' background="">
            <img src={photo} className='HomeBannerPicture' alt="" />
            <div className='HomeBannerText'>Classical Musician in Austin</div>
        </div>
    )
}

export default HomeBanner