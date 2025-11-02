import { useEffect, useState } from "react";
import { fetchPersonbyIdApiCall } from "../Services/getPeopleById";
import { fetchHomeWorldDetailsApiCall } from "../Services/getHomeWorldDetails";
import renderField from "./RenderField";
import Spinner from "./Spinner";

const CharactarModalPopup = ({ id, popupCharactarModal }) => {
    const [charactar, setCharactar] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchCharactar = async () => {
        if (!id) return;
        setLoading(true)
        try {
            const res = await fetchPersonbyIdApiCall(id);
            res.home = await fetchHomeWorldDetailsApiCall(res?.homeworld);
            setCharactar(res);
        } catch (error) {
            console.log(error);
        }
        setLoading(false);
    };

    const renderAllField = (label, value, format) => {
        return (
            <div className="flex flex-col gap-[1rem]">
                <h1 className="text-lg sm:text-xl font-[500] ">{charactar?.name}</h1>
                {renderField('Height', Math.round(charactar?.height / 39.37), ' M')}
                {renderField('Mass', Math.round(charactar?.mass * 0.45359), ' Kg')}
                {renderField('Date Added', new Date(charactar?.created), 'date')}
                {renderField('No. of Films', charactar?.films?.length)}
                <h1 className="text-lg sm:text-xl font-[500] mt-6">Home World Details</h1>
                {renderField('Name', charactar?.home?.name)}
                {renderField('Terrain', charactar?.home?.terrain)}
                {renderField('Climate', charactar?.home?.climate)}
                {renderField('Population', charactar?.home?.population)}
            </div>
        )
    }

    useEffect(() => {
        fetchCharactar();
    }, [id])

    return (
        <div className="
        fixed top-0 right-0 h-[100vh] w-[100%] z-[99] overflow-none bg-black bg-opacity-50
        ">
            <div className="w-[100%] h-[85vh] p-[1rem] px-[2rem] bg-white mt-[15vh] relative rounded-t-[15px]">
                <div onClick={() => popupCharactarModal(false)} className="absolute top-2 right-3 cursor-pointer font-[500] text-[1.25rem]">X</div>
                {loading
                    ? <div className="w-full flex justify-center py-6"><Spinner /></div>
                    : renderAllField()
                }

            </div>
        </div>
    )
}

export default CharactarModalPopup;