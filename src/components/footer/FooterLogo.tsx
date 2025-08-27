import { Link } from 'react-router-dom';
import { images } from '../../config/images';
import ImageLoader from '../ImageLoader';

export default function FooterLogo() {
  return (
    <Link to="/">
      <ImageLoader 
        src={images.logo}
        alt="Blue Axil Logo" 
        className="h-24 w-auto object-contain bg-white p-2 rounded-lg"
      />
    </Link>
  );
}