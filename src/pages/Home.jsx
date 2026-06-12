import React from 'react';
import seasonalImage from '../img/seasonalImage.jpg';
import seasonalImage2 from '../img/seasonalImage2.jpg';
import seasonalImage3 from '../img/seasonalImage3.jpg';
import seasonalImage4 from '../img/seasonalImage4.jpg';
import seasonalImage5 from '../img/seasonalImage5.jpg';
import { Link } from 'react-router';
const Home = () => {
  return (
    <div className='w-[95%] m-auto'>
        <section className='bg-[#32462f] text-white flex items-center justify-center gap-5 px-10 py-[35px] '>
            <h2 className='text-xl font-semibold'>It's a great day for coffee</h2>
            <button className='border-2 px-5 py-1 rounded-3xl text-lg font-semibold hover:bg-[#00754a]'>
                Start an order
            </button>
        </section>
        <section className="relative flex flex-col lg:flex-row  overflow-hidden my-10">
            <div className="w-full lg:w-1/2">
                <img src={seasonalImage} alt="Seasonal drinks" className="w-full h-full object-cover"/>
            </div>
            <div className="w-full lg:w-1/2 bg-[#A8192E] p-10 sm:p-16 flex flex-col justify-center items-center text-white">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6 text-center">
                    Bring on the merry
                </h1>
                <p className="text-base sm:text-lg lg:text-xl leading-relaxed mb-10 text-center max-w-md mx-auto">
                    Festive flavors of spiced gingerbread, rich caramel and sweet peppermint are here to make every moment merrier.
                </p>
                <Link to="/menu">
                    <button className="px-8 py-3 border border-white rounded-full text-lg font-semibold hover:bg-white hover:text-[#A8192E] transition duration-300">
                        Order a seasonal treat
                    </button>
                </Link>
            </div>
        </section>
        <section className="relative flex flex-col lg:flex-row  overflow-hidden my-10">
            <div className="w-full lg:w-1/2 bg-[#A8192E] p-10 sm:p-16 flex flex-col justify-center items-center text-white">
                <h1 className="text-3xl sm:text-3xl lg:text-3xl xl:text-3xl font-bold leading-tight mb-6 text-center">
                   Bring a little joy along
                </h1>
                <p className="text-base sm:text-lg lg:text-xl leading-relaxed mb-10 text-center max-w-md mx-auto">
                    Travel day’s a treat with your holiday favorites in hand. Just use the Starbucks® app to order aheadat a café near your gate, then pick up and fly.
                </p>
                <Link to="/menu">
                    <button className="px-5 py-2 border border-white rounded-full text-lg font-semibold hover:bg-white hover:text-[#A8192E] transition duration-300">
                        Find a store
                    </button>
                </Link>
            </div>
            <div className="w-full lg:w-1/2">
                <img src={seasonalImage2} alt="Seasonal drinks" className="w-full h-full object-cover"/>
            </div>
        </section>
        <section className="relative flex flex-col lg:flex-row  overflow-hidden my-10">
            <div className="w-full lg:w-1/2">
                <img src={seasonalImage3} alt="Seasonal drinks" className="w-full h-full object-cover"/>
            </div>
            <div className="w-full lg:w-1/2 bg-[#006241] p-10 sm:p-16 flex flex-col justify-center items-center text-white">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-4xl font-bold leading-tight mb-6 text-center">
                    Send holiday joy
                </h1>
                <p className="text-base sm:text-lg lg:text-xl leading-relaxed mb-10 text-center max-w-md mx-auto">
                    Share the gift of coffee, festive treats and more with a Starbucks Card. Perfect for anyone on your list.
                </p>
                <Link to="/menu">
                    <button className="px-2 py-1 border border-white rounded-full text-lg font-semibold hover:bg-white hover:text-[#A8192E] transition duration-300">
                        Send an eGift
                    </button>
                </Link>
            </div>
        </section>
        <section className="relative flex flex-col lg:flex-row  overflow-hidden my-10">
            <div className="w-full lg:w-1/2 bg-[#A8192E] p-10 sm:p-16 flex flex-col justify-center items-center text-white">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6 text-center">
                    Perfect for holiday gifting and gatherings
                </h1>
                <p className="text-base sm:text-lg lg:text-xl leading-relaxed mb-10 text-center max-w-md mx-auto">
                    The tradition returns: A new expression of our beloved Starbucks® Christmas Blonde Roast with notes of spiced orange and fig compote, and classic Starbucks® Christmas Blend with notes of spiced chocolate and spruce tips.
                </p>
                <Link to="/menu">
                    <button className="px-3 py-1 border border-white rounded-full text-lg font-semibold hover:bg-white hover:text-[#A8192E] transition duration-300">
                       Start an order
                    </button>
                </Link>
            </div>
            <div className="w-full lg:w-1/2">
                <img src={seasonalImage4} alt="Seasonal drinks" className="w-full h-full object-cover"/>
            </div>
        </section>
        <section className="relative flex flex-col lg:flex-row  overflow-hidden my-10">
            <div className="w-full lg:w-1/2">
                <img src={seasonalImage5} alt="Seasonal drinks" className="w-full h-full object-cover"/>
            </div>
            <div className="w-full lg:w-1/2 bg-[#006241] p-10 sm:p-16 flex flex-col justify-center items-center text-white">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-4xl font-bold leading-tight mb-6 text-center">
                    Your free cup of cheer
                </h1>
                <p className="text-base sm:text-lg lg:text-xl leading-relaxed mb-10 text-center max-w-md mx-auto">
                    Celebrate the season with a free handcrafted drink with purchase. It’s our gift to you during your first week as a Starbucks® Rewards member.*
                </p>
                <Link to="/menu">
                    <button className="px-3 py-1 border border-white rounded-full text-lg font-semibold hover:bg-white hover:text-[#A8192E] transition duration-300">
                        Join now
                    </button>
                </Link>
            </div>
        </section>
        <section className="w-[95%] mx-auto my-16 px-4 ">
            <p className="text-xs sm:text-sm  leading-loose text-center max-w-2xl mx-auto font-medium">
                *Valid for new Starbucks Rewards members for 7 days from sign up. Coupon will be available in the offers tab of your Starbucks app following sign up and may take up to 48 hours to arrive. Good at participating U.S. stores for a handcrafted menu-sized beverage ($8 max value) with qualifying purchase. Qualifying purchase excludes alcohol, Starbucks Card and Starbucks Cards reloads. Limit one. Cannot be combined with other offers or discounts. Excludes delivery services. Sign up by 1/5/2026.
            </p>
        </section>
    </div>
  );
}

export default Home;
