import { useEffect, useState } from "react";
import apiService from "../services/api.service";
import { WEATHER_IMAGE_URL } from "../config/apiConfig";

const FiveDayForecast = () => {
    const [fiveDayForecast, setFiveDayForecast] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const days = {
        day1: 0,
        day2: 1,
        day3: 9,
        day4: 17,
        day5: 25,
    };

    useEffect(() => {
        const fetchFiveDay = async () => {
            try {
                const data = await apiService.getFiveDayForecast("Yerevan");
                setFiveDayForecast(data);
            } catch (e) {
                console.log(e);
                setError("Failed to load FiveDayForecast.");
            } finally {
                setLoading(false);
            }

        };
        fetchFiveDay()
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;


    // const iconUrl = WEATHER_IMAGE_URL.replace("[iconId]", iconId);
    // const date = new Date(fiveDayForecast.list[0].dt_txt).toDateString();
    // console.log("date", date);


    return (
        <div className="flex justify-between gap-4 p-4">
            {Object.values(days).map((value) => {

                const iconId = fiveDayForecast.list[value].weather[0].icon;
                return (
                    <div
                        key={value}
                        className="flex flex-col items-center bg-gradient-to-b from-sky-300 to-sky-500 shadow-xl 
                            rounded-2xl p-4 w-40 text-white hover:scale-105 transition-transform duration-300 cursor-pointer"
                    >
                        <p className="text-gray-700">
                            {new Date(fiveDayForecast.list[value].dt_txt).toDateString()}
                        </p>
                        <img src={WEATHER_IMAGE_URL.replace("[iconId]", iconId)} alt="iconid" className="w-16 h-16 my-2" />
                        <p className="text-lg font-bold text-blue-600">
                            temperature: {Math.round(fiveDayForecast.list[value].main.temp - 273.15)}°C
                        </p>

                    </div>
                );
            })}
        </div>



        // <div className="flex justify-around p-5">
        //     <div>
        //         <p>{date}</p>
        //         <img src={iconUrl} alt="weather" />
        //         <p>temperature:{Math.round(fiveDayForecast.list[0].main.temp - 273.15)}°C</p>
        //         {/* <p>{fiveDayForecast.list[0].weather[0].description}</p>
        //         <p>wind speed-{fiveDayForecast.list[0].wind.speed}</p> */}
        //     </div>
        // </div>
    );
};

export default FiveDayForecast;