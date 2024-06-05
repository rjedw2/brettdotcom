
const ServiceCard = ({imageSource, headerText, bodyText}) => {
    return (
        <div className='ServiceCard'>
            <img src={imageSource} className='ServicePicture' alt="" />
            <h3 className='ServiceHeader'>{headerText}</h3>
            <span className='ServiceText'>{bodyText}</span>
        </div>
    )
}

export default ServiceCard