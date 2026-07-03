import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";


const Banner = () => {
    return (
      <div className="bg-black h-10 text-center text-gray-100 flex justify-evenly items-center px-4">
        <p>Patronize us Today!</p>
        <p>	+1 202 555 0123</p>
        <div className="hidden sm:flex gap-2 cursor-pointer">
            <p><a href="https://github.com/oofeyang22" target="_blank"><FaFacebook /></a></p>
            <p><a href="https://github.com/oofeyang22" target="_blank"><FaInstagram /></a></p>
            <p><a href="https://github.com/oofeyang22" target="_blank"><FaXTwitter /></a></p>
        </div>
      </div>  
    )
}

export default Banner;