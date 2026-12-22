import { useState } from 'react';

const Avatar = ({ src, name }) => {
    const [imgError, setImgError] = useState(false);
    if (src && !imgError) {
        return <img src={src} alt={name} className='post-avatar avatar-img' onError={() => setImgError(true)} />
    }
    return <div className='post-avatar'>{name ? name.charAt(0).toUpperCase() : "?"}</div>
}
export default Avatar;
